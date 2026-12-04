/* nuno-silva.com: the site's only script. The pages are plain HTML and work without it; this
   adds the motion and the few interactive parts. Loaded with defer from _document.tsx.

   - Motion (only when <html> has .motion, set by the inline script in _document.tsx):
     [data-reveal] engravings are brushed in and [data-draw] lines and pen marks drawn, once,
     the first time they are on screen; the prologue's last drop falls into the hero.
   - The menu bar that comes back when the reader scrolls up.
   - The pen nib and its ink (nib.js, loaded from here with a mouse).
   - The machine's draft toggle, the consent banner, the contact form, the YouTube films,
     and old one-page anchors (/#work) sent on to the CV page. */
(function () {
    'use strict';
    var root = document.documentElement;
    window.__inkMotion = true;
    var motion = root.classList.contains('motion');
    var $ = function (sel, el) { return (el || document).querySelector(sel); };
    var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

    /* Old anchors of the one-page site now live on the CV page. */
    var page = $('[data-moved]');
    if (page) {
        var moved = { about: 'about', work: 'work', speaking: 'speaking', bring: 'about', path: 'path', recognition: 'recognition', testimonials: 'testimonials', contact: 'contact' };
        var target = moved[location.hash.slice(1)];
        if (target) location.replace(page.getAttribute('data-moved') + '#' + target);
    }

    /* Drawn into view. Pen marks start fully clipped, and a clipped element never counts as
       visible, so those are watched through their parent. */
    if (motion) {
        var watched = new Map();
        $$('[data-reveal], [data-draw]').forEach(function (item) {
            var el = item.tagName.toLowerCase() === 'svg' || item.hasAttribute('data-reveal') ? item : item.parentElement || item;
            watched.set(el, (watched.get(el) || []).concat(item));
        });
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                watched.get(entry.target).forEach(function (item) { item.classList.add('is-in'); });
                io.unobserve(entry.target);
            });
        }, { threshold: 0.15 });
        watched.forEach(function (_, el) { io.observe(el); });
    }

    /* The last drop leaves the nib when the dark hero comes into view, falls to its edge and
       spreads into it, once. */
    var drop = $('#ink-drop'), cover = $('#ink-drop-cover'), hero = $('#hero'), splash = $('#ink-splash');
    if (motion && drop && cover && hero && splash && drop.animate) {
        var done = false;
        var spread = function (x) {
            var circles = $$('circle', splash);
            $('g', splash).setAttribute('transform', 'translate(' + x + ' 0)');
            circles[0].animate([{ transform: 'scale(0)' }, { transform: 'scale(1.5, 1.15)', offset: 0.22 }, { transform: 'scale(3.2, 0.45)', offset: 0.6 }, { transform: 'scale(8, 0)' }], { duration: 1000, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
            circles.slice(1).forEach(function (c, n) {
                var i = n + 1, dx = (i % 2 ? 1 : -1) * (30 + i * 18), up = 60 + ((i * 29) % 50);
                c.animate([{ transform: 'translate(0, 0) scale(0)' }, { transform: 'translate(' + dx / 2 + 'px, ' + -up + 'px) scale(1)', offset: 0.4 }, { transform: 'translate(' + dx + 'px, 0) scale(.3)' }], { duration: 820, delay: 40, easing: 'cubic-bezier(.3,.6,.6,1)', fill: 'forwards' });
            });
        };
        var fall = function () {
            var d = drop.getBoundingClientRect(), h = hero.getBoundingClientRect();
            var distance = Math.max(0, h.top - d.bottom + 6);
            cover.style.opacity = '1';
            drop.style.opacity = '1';
            var anim = drop.animate([{ transform: 'translateY(0) scaleY(1)' }, { transform: 'translateY(' + distance + 'px) scaleY(1.3)' }], {
                duration: Math.min(900, Math.max(600, 200 * Math.sqrt(distance / 40))),
                easing: 'cubic-bezier(.55,0,1,.45)',
                fill: 'forwards'
            });
            anim.onfinish = function () {
                drop.style.opacity = '0';
                spread(d.left + d.width / 2 - h.left);
            };
        };
        var check = function () {
            if (done) return;
            var d = drop.getBoundingClientRect(), h = hero.getBoundingClientRect();
            if (h.top < 0) done = true; // already scrolled past: leave the drawing as it is
            else if (d.top > 0 && h.top < innerHeight - 24) { done = true; fall(); }
            if (done) removeEventListener('scroll', check);
        };
        addEventListener('scroll', check, { passive: true });
        check();
    }

    /* The menu bar: in place at the top, out of the way while the reader scrolls down, back
       (with a way to the top) as soon as they scroll up. */
    var bar = $('[data-navbar]');
    if (bar) {
        var lastY = scrollY, queued = false;
        var place = function () {
            queued = false;
            var y = scrollY, state = bar.getAttribute('data-state');
            if (y <= bar.offsetHeight) state = 'top';
            else if (y > lastY + 6) state = 'down';
            else if (y < lastY - 6) state = 'up';
            else if (state === 'top' || !state) state = 'down';
            if (Math.abs(y - lastY) > 6 || state === 'top') lastY = y;
            bar.setAttribute('data-state', state);
        };
        place();
        addEventListener('scroll', function () {
            if (!queued) { queued = true; requestAnimationFrame(place); }
        }, { passive: true });
        $$('a[href="#top"]', bar).forEach(function (link) {
            link.addEventListener('click', function (event) {
                event.preventDefault();
                scrollTo({ top: 0, behavior: motion ? 'smooth' : 'auto' });
                link.blur();
            });
        });
    }

    /* The pen nib (nib.js): only with a mouse, only when motion is welcome, after the page. */
    if (motion && window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
        var nib = function () {
            var s = document.createElement('script');
            s.src = '/nib.js';
            s.async = true;
            document.head.appendChild(s);
        };
        if (document.readyState === 'complete') nib();
        else addEventListener('load', nib);
    }

    /* Show / hide the machine's draft. */
    $$('[data-draft-toggle]').forEach(function (button) {
        var draft = document.getElementById(button.getAttribute('aria-controls'));
        button.addEventListener('click', function () {
            var open = button.getAttribute('aria-expanded') !== 'true';
            draft.hidden = !open;
            button.setAttribute('aria-expanded', String(open));
            button.textContent = button.getAttribute(open ? 'data-hide' : 'data-show');
        });
    });

    /* Consent for Google Analytics: the tag starts with analytics_storage denied (_document);
       the banner records the choice. "Cookie settings" reopens it. */
    var KEY = 'analytics-consent';
    var banner = $('[data-consent]');
    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) {}
    if (banner) {
        if (stored !== 'granted' && stored !== 'denied') banner.hidden = false;
        $$('[data-consent-choice]', banner).forEach(function (button) {
            button.addEventListener('click', function () {
                var choice = button.getAttribute('data-consent-choice');
                try { localStorage.setItem(KEY, choice); } catch (e) {}
                if (window.gtag) window.gtag('consent', 'update', { analytics_storage: choice });
                banner.hidden = true;
            });
        });
        $$('[data-open-consent]').forEach(function (button) {
            button.addEventListener('click', function () { banner.hidden = false; $('button', banner).focus(); });
        });
    }

    /* Contact form: sent in the background, so the page stays put. Without this script the
       form posts normally and /api/contact sends the browser back to #sent or #send-error. */
    $$('form[data-contact]').forEach(function (form) {
        var when = $('[data-when]', form), message = $('textarea', form);
        var submit = $('button[type=submit]', form), label = $('[data-label]', submit);
        var done = document.getElementById('sent'), error = document.getElementById('send-error');
        var topic = function () {
            var checked = $('input[name=topic]:checked', form);
            if (!checked) return;
            if (when) when.hidden = checked.getAttribute('data-event') !== 'true';
            message.placeholder = checked.getAttribute('data-prompt') || '';
        };
        form.addEventListener('change', topic);
        topic();
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var data = {};
            new FormData(form).forEach(function (value, key) { data[key] = value; });
            submit.disabled = true;
            label.textContent = submit.getAttribute('data-sending');
            error.hidden = true;
            fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
                .then(function (response) {
                    if (!response.ok) throw new Error(String(response.status));
                    form.reset();
                    topic();
                    form.hidden = true;
                    done.hidden = false;
                    done.focus();
                })
                .catch(function () { error.hidden = false; })
                .then(function () { submit.disabled = false; label.textContent = submit.getAttribute('data-send'); });
        });
        if (done) {
            var again = $('[data-again]', done);
            if (again) again.addEventListener('click', function () { done.hidden = true; form.hidden = false; history.replaceState(null, '', location.pathname + '#contact'); });
        }
    });

    /* YouTube thumbnails: try the smaller size once; YouTube answers a missing maxresdefault
       with a 120 x 90 grey placeholder, so tiny images count as failures. */
    $$('img[data-fallback]').forEach(function (img) {
        var fail = function () {
            var fallback = img.getAttribute('data-fallback');
            if (fallback && img.src.indexOf(fallback) === -1) {
                img.src = fallback;
                if (fallback.indexOf('/hqdefault') !== -1) img.classList.add(img.getAttribute('data-letterbox'));
            } else img.remove();
        };
        var check = function () { if (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) fail(); };
        img.addEventListener('error', fail);
        img.addEventListener('load', check);
        check();
    });

    /* Films load only when asked for. */
    $$('button[data-youtube]').forEach(function (button) {
        button.addEventListener('click', function () {
            var frame = document.createElement('iframe');
            frame.src = 'https://www.youtube-nocookie.com/embed/' + button.getAttribute('data-youtube') + '?autoplay=1&rel=0&playsinline=1';
            frame.title = button.getAttribute('data-title');
            frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            frame.allowFullscreen = true;
            var holder = document.createElement('div');
            holder.className = button.className + ' ' + button.getAttribute('data-playing');
            holder.appendChild(frame);
            button.replaceWith(holder);
        });
    });
})();
