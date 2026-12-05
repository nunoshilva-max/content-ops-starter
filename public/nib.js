/* nuno-silva.com: the nib. Loaded by ink.js once the page has loaded, when motion is welcome;
   nothing on the page depends on it.

   With a mouse:
   - The pointer is a pen nib. Moving it scratches a faint line across the sheet that dries away.
   - Rest it in one place for a second and the nib starts to bleed: the ink soaks into the
     cotton, runs along its fibres and leaves a brown tide where the water got ahead of the dye.
     It stops when the nib moves on or runs dry.
   - Pass through a stain while it is still wet and the nib picks the ink up: for a while it
     writes for real, until it is dry again.
   On a touch screen, a tap (not a swipe) lets a drop of ink fall where the finger touched.
   Stains and written lines fade away ten seconds after they were made: the sheet clears itself. */
(function () {
    'use strict';
    var doc = document, root = doc.documentElement;
    var page = doc.querySelector('[data-paper]');
    if (!page || !window.requestAnimationFrame || !window.Float32Array) return;

    var DWELL = 1000, STILL = 5; // ms at rest before the ink comes; px of tremor allowed
    var CELL = 2, G = 200; // a stain is simulated on a 200 x 200 grid of 2px cells
    var MAX_STAINS = 14, LIFE = 1400; // stains at once; ms a scratch takes to dry away
    var HOLD = 10000, FADE = 3000; // ms a stain or a written line stays, then takes to fade
    var INK = [27, 26, 23], TIDE = [112, 84, 60];
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var AVOID = '[data-dark], form, [data-consent], iframe, button, input, textarea, select';
    // On dense screens a 2px cell spans several pixels; a touch of blur keeps the edge ink, not mosaic.
    var SOFT = (window.devicePixelRatio || 1) > 1.5 ? ';filter:blur(0.8px)' : '';
    var mouse = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    var FEED_REST = 4000, FEED_TAP = 260; // steps of ink: a resting nib, a tapped drop

    /* The ink sits on the page in a layer as tall as the page, with its origin on the centre
       line, so it stays on the words it fell on when the window is resized. */
    var layer = doc.createElement('div');
    var sheet = doc.createElement('div');
    var trail = doc.createElement('canvas');
    layer.setAttribute('aria-hidden', 'true');
    trail.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:absolute;left:0;top:0;width:100%;overflow:hidden;pointer-events:none;z-index:40';
    sheet.style.cssText = 'position:absolute;left:50%;top:0';
    trail.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:41';
    layer.appendChild(sheet);
    doc.body.appendChild(layer);
    if (mouse) doc.body.appendChild(trail);
    var tctx = trail.getContext('2d');
    var mid = 0;
    var size = function () {
        var w = root.clientWidth, h = innerHeight;
        mid = w / 2;
        layer.style.height = page.offsetTop + page.offsetHeight + 'px';
        if (!mouse) return;
        trail.width = w * dpr;
        trail.height = h * dpr;
        trail.style.width = w + 'px';
        trail.style.height = h + 'px';
    };
    size();
    addEventListener('resize', size);
    if (window.ResizeObserver) new ResizeObserver(size).observe(page);
    if (mouse) root.classList.add('nib');

    /* Lines written with real ink go onto 512px tiles, made as the pen reaches them. */
    var TILE = 512, tiles = {};
    var tile = function (tx, ty) {
        var key = tx + ',' + ty;
        if (!tiles[key]) {
            var c = doc.createElement('canvas');
            c.width = c.height = TILE * dpr;
            c.style.cssText = 'position:absolute;width:' + TILE + 'px;height:' + TILE + 'px;left:' + tx * TILE + 'px;top:' + ty * TILE + 'px';
            sheet.appendChild(c);
            tiles[key] = c.getContext('2d');
        }
        return tiles[key];
    };
    var lines = [], wiped = false;
    var write = function (a, b, width, alpha) {
        var line = { a: a, b: b, width: width, alpha: alpha, t: performance.now() };
        lines.push(line);
        ink(line, 1);
    };
    var ink = function (line, fade) {
        var a = line.a, b = line.b, width = line.width, alpha = line.alpha * fade, r = width + 3;
        for (var tx = Math.floor((Math.min(a.x, b.x) - r) / TILE); tx <= Math.floor((Math.max(a.x, b.x) + r) / TILE); tx++) {
            for (var ty = Math.floor((Math.min(a.y, b.y) - r) / TILE); ty <= Math.floor((Math.max(a.y, b.y) + r) / TILE); ty++) {
                if (ty < 0) continue;
                var g = tile(tx, ty);
                g.setTransform(dpr, 0, 0, dpr, -tx * TILE * dpr, -ty * TILE * dpr);
                g.lineCap = 'round';
                g.beginPath();
                g.moveTo(a.x, a.y);
                g.lineTo(b.x, b.y);
                g.strokeStyle = 'rgba(27,26,23,' + alpha * 0.14 + ')';
                g.lineWidth = width + 2.2; // the line feathers a little into the cotton
                g.stroke();
                g.strokeStyle = 'rgba(27,26,23,' + alpha + ')';
                g.lineWidth = width;
                g.stroke();
            }
        }
    };

    /* The sheet under a stain: permeability from 0.2 to 1, cloudy where the pulp settled
       unevenly, with fibres that carry the ink further than the paper around them. */
    var fibres = function () {
        var c = doc.createElement('canvas'), g;
        c.width = c.height = G;
        g = c.getContext('2d');
        g.fillStyle = '#707070';
        g.fillRect(0, 0, G, G);
        for (var i = 0; i < 46; i++) {
            var x = Math.random() * G, y = Math.random() * G, r = 6 + Math.random() * 34;
            var grad = g.createRadialGradient(x, y, 0, x, y, r);
            grad.addColorStop(0, Math.random() < 0.5 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.22)');
            grad.addColorStop(1, 'rgba(128,128,128,0)');
            g.fillStyle = grad;
            g.fillRect(x - r, y - r, r * 2, r * 2);
        }
        g.lineCap = 'round';
        for (i = 0; i < (G * G) / 45; i++) {
            var fx = Math.random() * G, fy = Math.random() * G, a = Math.random() * 6.3, steps = 4 + Math.random() * 14;
            g.beginPath();
            g.moveTo(fx, fy);
            for (var s = 0; s < steps; s++) {
                a += (Math.random() - 0.5) * 0.55;
                fx += Math.cos(a) * 2;
                fy += Math.sin(a) * 2;
                g.lineTo(fx, fy);
            }
            g.strokeStyle = 'rgba(255,255,255,' + (0.3 + Math.random() * 0.6) + ')';
            g.lineWidth = Math.random() < 0.8 ? 0.8 : 1.5;
            g.stroke();
        }
        var d = g.getImageData(0, 0, G, G).data, k = new Float32Array(G * G);
        // Cell by cell the sheet is uneven too, which frays the edge.
        for (i = 0; i < G * G; i++) k[i] = Math.min(1, (0.25 + 0.75 * Math.pow(d[i * 4] / 255, 1.4)) * (0.75 + Math.random() * 0.45));
        return k;
    };

    /* A stain: water and dye on the grid. Wet cells pass water to drier neighbours in
       proportion to the paper's permeability; a dry cell only drinks from a well-soaked one,
       which is what makes the edge run out in fingers along the fibres. The dye travels with
       the water but lags behind it. The sheet takes a little water from every wet cell, so the
       spreading slows and stops by itself. */
    var D = 0.16, DRY = 0.003, GATE = 0.05, LAG = 0.9, EVAP = 0.00013, FEED = 0.16, BIND = 0.006, STEPS = 5;
    var stains = [], live = [];
    var Stain = function (x, y, feed) {
        var n = G * G, half = (G * CELL) / 2, c = doc.createElement('canvas');
        this.x = x;
        this.y = y;
        this.w = new Float32Array(n);
        this.p = new Float32Array(n);
        this.q = new Float32Array(n);
        this.dw = new Float32Array(n);
        this.dp = new Float32Array(n);
        this.seen = new Uint8Array(n);
        this.k = this.k0 = fibres();
        this.box = [G / 2 - 2, G / 2 - 2, G / 2 + 2, G / 2 + 2];
        this.feeding = true;
        this.feed = feed;
        this.t = 0;
        c.width = c.height = G;
        c.style.cssText = 'position:absolute;left:' + (x - half) + 'px;top:' + (y - half) + 'px;width:' + G * CELL + 'px;height:' + G * CELL + 'px' + SOFT;
        sheet.appendChild(c);
        this.ctx = c.getContext('2d');
        this.img = this.ctx.createImageData(G, G);
        // Ten seconds on, the stain lets go of the sheet and fades.
        var st = this;
        setTimeout(function () {
            st.feeding = false;
            c.style.transition = 'opacity ' + FADE + 'ms ease-in';
            c.style.opacity = '0';
            setTimeout(function () {
                c.remove();
                stains.splice(stains.indexOf(st), 1);
                if (live.indexOf(st) !== -1) live.splice(live.indexOf(st), 1);
                if (rest === st) rest = null;
            }, FADE);
        }, HOLD);
    };
    Stain.prototype.step = function () {
        var w = this.w, p = this.p, q = this.q, dw = this.dw, dp = this.dp, k = this.k, b = this.box;
        var x0 = Math.max(1, b[0] - 1), y0 = Math.max(1, b[1] - 1), x1 = Math.min(G - 2, b[2] + 1), y1 = Math.min(G - 2, b[3] + 1);
        var x, y, i, c = (G / 2) * G + G / 2;
        if (this.feeding) {
            // The nib lets go of a drop at first, then a steady thread of ink.
            var f = FEED * (0.45 + 1.6 * Math.exp(-this.t / 150));
            for (y = -1; y <= 1; y++) for (x = -1; x <= 1; x++) { w[c + y * G + x] += f; p[c + y * G + x] += f; }
            if (++this.t > this.feed) this.feeding = false;
        }
        var flow = function (i, j, r) {
            var a = w[i], o = w[j], s = i, d = j, t;
            if (a === o) return;
            if (o > a) { s = j; d = i; t = a; a = o; o = t; }
            if (o < DRY && a < GATE / k[d]) return;
            var f = r * D * (k[s] + k[d]) * 0.5 * (a - o), m = (f * LAG * p[s]) / a;
            dw[s] -= f; dw[d] += f;
            dp[s] -= m; dp[d] += m;
        };
        for (y = y0; y <= y1; y++) {
            for (x = x0, i = y * G + x0; x <= x1; x++, i++) {
                // Eight neighbours, the diagonals weaker, so the stain does not grow square.
                if (w[i] > 0 || w[i + 1] > 0) flow(i, i + 1, 1);
                if (w[i] > 0 || w[i + G] > 0) flow(i, i + G, 1);
                if (w[i] > 0 || w[i + G + 1] > 0) flow(i, i + G + 1, 0.5);
                if (w[i] > 0 || w[i + G - 1] > 0) flow(i, i + G - 1, 0.5);
            }
        }
        var nx0 = G, ny0 = G, nx1 = 0, ny1 = 0, wet = false;
        for (y = y0; y <= y1; y++) {
            for (x = x0, i = y * G + x0; x <= x1; x++, i++) {
                if (dw[i] !== 0) { w[i] += dw[i]; p[i] += dp[i]; dw[i] = dp[i] = 0; }
                if (w[i] > 0) {
                    // The fibres hold on to some of the dye that passes through them.
                    var held = p[i] * BIND * k[i];
                    q[i] += held;
                    p[i] -= held;
                    w[i] = w[i] > EVAP ? w[i] - EVAP : 0;
                    this.seen[i] = 1;
                    wet = true;
                    if (x < nx0) nx0 = x;
                    if (x > nx1) nx1 = x;
                    if (y < ny0) ny0 = y;
                    if (y > ny1) ny1 = y;
                }
            }
        }
        if (wet) {
            b[0] = Math.min(b[0], nx0); b[1] = Math.min(b[1], ny0);
            b[2] = Math.max(b[2], nx1); b[3] = Math.max(b[3], ny1);
        }
        return wet || this.feeding;
    };
    Stain.prototype.draw = function () {
        var w = this.w, p = this.p, q = this.q, seen = this.seen, data = this.img.data, b = this.box;
        var x0 = Math.max(1, b[0] - 1), y0 = Math.max(1, b[1] - 1), x1 = Math.min(G - 2, b[2] + 1), y1 = Math.min(G - 2, b[3] + 1);
        for (var y = y0; y <= y1; y++) {
            for (var x = x0, i = y * G + x0; x <= x1; x++, i++) {
                if (!seen[i]) continue;
                var v = p[i] + q[i], m = v * 6 > 1 ? 1 : v * 6, o = i * 4;
                var a = (0.05 + 0.9 * (1 - Math.exp(-v * 28))) * (0.86 + 0.14 * this.k0[i]);
                if (!seen[i - 1] || !seen[i + 1] || !seen[i - G] || !seen[i + G]) a += 0.03; // the tide line
                if (w[i] > DRY) a = a * 1.08 + 0.03; // wet ink is darker than dry
                data[o] = TIDE[0] + (INK[0] - TIDE[0]) * m;
                data[o + 1] = TIDE[1] + (INK[1] - TIDE[1]) * m;
                data[o + 2] = TIDE[2] + (INK[2] - TIDE[2]) * m;
                data[o + 3] = (a > 0.94 ? 0.94 : a) * 255;
            }
        }
        this.ctx.putImageData(this.img, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    };
    // How wet the sheet is under a point, for the nib to pick ink up.
    Stain.prototype.wetAt = function (x, y) {
        var cx = Math.floor((x - this.x) / CELL + G / 2), cy = Math.floor((y - this.y) / CELL + G / 2);
        if (cx < 0 || cy < 0 || cx >= G || cy >= G) return 0;
        var i = cy * G + cx;
        return this.w[i] > DRY ? this.p[i] : 0;
    };

    /* The pen. Points are kept in sheet coordinates: x from the centre line, y from the top. */
    var points = [], last = null, anchor = null, load = 0, raf = 0, timer = 0, rest = null, broken = true;
    var clientX = 0, clientY = 0, inside = false;

    var frame = function (now) {
        raf = 0;
        var busy = false;
        for (var n = live.length - 1; n >= 0; n--) {
            var st = live[n], going = true;
            for (var s = 0; s < STEPS && going; s++) going = st.step();
            st.draw();
            if (going) busy = true;
            else { live.splice(n, 1); st.w = st.p = st.q = st.dw = st.dp = st.k = null; }
        }
        // Written lines fade after HOLD: the tiles are redrawn from the lines still there.
        if (lines.length || wiped) {
            while (lines.length && now - lines[0].t > HOLD + FADE) { lines.shift(); wiped = true; }
            if (lines.length) busy = true;
            if (wiped || (lines.length && now - lines[0].t > HOLD)) {
                for (var key in tiles) {
                    tiles[key].setTransform(1, 0, 0, 1, 0, 0);
                    tiles[key].clearRect(0, 0, TILE * dpr, TILE * dpr);
                }
                for (var l = 0; l < lines.length; l++) ink(lines[l], Math.min(1, 1 - (now - lines[l].t - HOLD) / FADE));
                wiped = false;
            }
        }
        while (points.length && now - points[0].t > LIFE) points.shift();
        tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        tctx.clearRect(0, 0, trail.width, trail.height);
        if (points.length) {
            busy = true;
            tctx.setTransform(dpr, 0, 0, dpr, mid * dpr, -scrollY * dpr);
            tctx.lineCap = 'round';
            for (var i = 1; i < points.length; i++) {
                var a = points[i - 1], b = points[i];
                if (b.brk) continue;
                var age = (now - b.t) / LIFE, alpha = 0.3 * Math.pow(1 - age, 1.6);
                tctx.beginPath();
                tctx.moveTo(a.x, a.y);
                tctx.lineTo(b.x, b.y);
                tctx.strokeStyle = 'rgba(27,26,23,' + alpha + ')';
                tctx.lineWidth = b.w;
                tctx.stroke();
            }
        }
        if (busy) raf = requestAnimationFrame(frame);
    };
    var wake = function () { if (!raf) raf = requestAnimationFrame(frame); };

    var bleed = function () {
        timer = 0;
        if (!inside || doc.hidden || stains.length >= MAX_STAINS) return;
        var selection = window.getSelection && getSelection();
        if (selection && !selection.isCollapsed) return;
        var under = doc.elementFromPoint(clientX, clientY);
        if (!under || under.closest(AVOID)) return;
        rest = drop(clientX, clientY, FEED_REST);
    };
    var drop = function (x, y, feed) {
        var st = new Stain(x - mid, y + scrollY, feed);
        stains.push(st);
        live.push(st);
        wake();
        return st;
    };

    /* A tap: the finger comes down and up in the same place, quickly. A swipe, a long press or
       a tap on a link or a button is left alone. */
    var touch = null;
    addEventListener('pointerdown', function (e) {
        touch = e.pointerType === 'mouse' || !e.isPrimary ? null : { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
    }, { passive: true });
    addEventListener('pointercancel', function () { touch = null; }, { passive: true });
    addEventListener('pointerup', function (e) {
        var t = touch;
        touch = null;
        if (!t || t.id !== e.pointerId || performance.now() - t.t > 450) return;
        if (Math.abs(e.clientX - t.x) + Math.abs(e.clientY - t.y) > 12) return;
        if (doc.hidden || stains.length >= MAX_STAINS) return;
        var under = doc.elementFromPoint(e.clientX, e.clientY);
        if (!under || under.closest(AVOID + ', a, label, summary, [role=button]')) return;
        drop(e.clientX, e.clientY, FEED_TAP);
    }, { passive: true });

    if (!mouse) return;
    var wait = function () {
        if (timer) clearTimeout(timer);
        timer = setTimeout(bleed, DWELL);
    };
    var lift = function () {
        broken = true;
        anchor = null;
        if (rest) rest.feeding = false;
        rest = null;
        if (timer) clearTimeout(timer);
        timer = 0;
    };

    addEventListener('mousemove', function (e) {
        var now = performance.now(), pt = { x: e.clientX - mid, y: e.clientY + scrollY, t: now, w: 1.4, brk: broken };
        inside = true;
        clientX = e.clientX;
        clientY = e.clientY;
        if (last && !broken) {
            var dx = pt.x - last.x, dy = pt.y - last.y, dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 1) return;
            if (dist > 160) pt.brk = true; // a jump, not a stroke
            var speed = dist / Math.max(8, now - last.t);
            pt.w = Math.max(0.5, Math.min(1.6, 1.7 - speed * 0.45));
            if (rest && Math.abs(pt.x - rest.x) + Math.abs(pt.y - rest.y) > STILL * 2) { rest.feeding = false; rest = null; }
            // Through a wet stain the nib fills up again.
            for (var n = 0; n < live.length; n++) if (live[n].wetAt(pt.x, pt.y) > 0.05) load = 1;
            if (load > 0 && !pt.brk) {
                // A full nib writes a firm line; a drying one thins and starts to skip.
                if (load > 0.3 || Math.random() < load * 3) write(last, pt, (0.7 + 1.5 * load) * (pt.w / 1.6 + 0.4), 0.55 + 0.35 * load);
                load = Math.max(0, load - dist / 1100);
            }
        }
        broken = false;
        points.push(pt);
        last = pt;
        // The second starts again whenever the nib really moves, not at every tremor.
        if (!anchor || pt.brk || Math.abs(pt.x - anchor.x) + Math.abs(pt.y - anchor.y) > STILL) { anchor = pt; wait(); }
        wake();
    }, { passive: true });
    addEventListener('scroll', lift, { passive: true });
    addEventListener('keydown', lift);
    addEventListener('mousedown', lift);
    doc.addEventListener('mouseleave', function () { inside = false; lift(); });
    doc.addEventListener('visibilitychange', lift);
})();
