import * as React from 'react';
import ConsentBanner from './ConsentBanner';
import InkDefs from './InkDefs';
import SiteHead from './SiteHead';
import { EditionIndex, formatDate, InkFooter, InkNav, LatestStrip, Rule } from './InkParts';
import { HandArrow, HandCircle, HandNote, HandUnderline, Signature } from './HandMarks';
import { prologueArt } from './PrologueArt';
import { editions, profile, tr, Lang } from './profile';
import { homeText } from './homeText';
import { ui } from './ui';
import styles from './ink.module.css';

// Home page of nuno-silva.com (ink and paper): a four-frame prologue, the thesis, the MPGA
// newsletter as a newspaper front page, a quote, a short "who I am" and a way to get in touch.

function Prologue({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    return (
        <section className={styles.prologue} aria-label={lang === 'pt' ? 'Prólogo' : 'Prologue'}>
            {t.prologue.map((frame, i) => {
                const Art = prologueArt[i];
                const last = i === t.prologue.length - 1;
                return (
                    <figure key={i} className={`${styles.frame} ${styles[`frame${i + 1}`]}`}>
                        <div className={styles.frameArt} data-reveal="">
                            <Art label={frame.alt} />
                            {last && (
                                <>
                                    <span id="ink-drop-cover" className={styles.dropCover} aria-hidden="true" />
                                    <svg id="ink-drop" className={styles.dropFall} viewBox="0 0 20 30" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                                        <path d="M10 0 C10 0 1 14 1 20 a9 9 0 0 0 18 0 C19 14 10 0 10 0 Z" />
                                    </svg>
                                </>
                            )}
                        </div>
                        <figcaption className={styles.frameCaption}>
                            {frame.year && <span className={styles.year}>{frame.year}</span>}
                            {frame.lines.map((line, j) => (
                                <span key={j} className={j > 0 ? styles.captionSoft : undefined}>
                                    {line.map((part, k) => (typeof part === 'string' ? part : <em key={k}>{part.em}</em>))}
                                </span>
                            ))}
                            {last && <span className={styles.question}>{t.question}</span>}
                        </figcaption>
                    </figure>
                );
            })}
            <a href="#writing" className={styles.skip}>
                {t.skip} <span aria-hidden="true">↓</span>
            </a>
        </section>
    );
}

// The thesis, with the machine's corporate draft that a hand strikes out on request.
function Hero({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    const [draft, setDraft] = React.useState(false);
    const tagline = tr(profile.tagline, lang);
    const [lead, ...rest] = tagline.split(', ');
    return (
        <section id="hero" className={styles.hero} aria-labelledby="thesis">
            <svg id="ink-splash" className={styles.splash} aria-hidden="true" focusable="false">
                <g filter="url(#goo)">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <circle key={i} cx="0" cy="140" r={i === 0 ? 34 : 6 + (i % 3) * 2.5} style={{ transform: 'scale(0)' }} />
                    ))}
                </g>
            </svg>
            <div className={styles.heroInner}>
                <div className={styles.draft} id="machine-draft" hidden={!draft}>
                    <p className={styles.draftText}>
                        <span className={styles.strike}>{t.draft.text}</span>
                    </p>
                    <p className={styles.draftNote}>
                        <HandNote lang={lang} text={t.draft.note} /> <HandArrow />
                    </p>
                </div>
                <h1 id="thesis" className={styles.thesis}>
                    {lead}, <em>{rest.join(', ')}</em>
                </h1>
                <p className={styles.heroLine}>{tr(profile.heroLine, lang)}</p>
                <div className={styles.heroActions}>
                    {editions[0] && (
                        <a href={editions[0].url} target="_blank" rel="noreferrer" className={styles.primary}>
                            {t.readLatest} <span aria-hidden="true">↗</span>
                        </a>
                    )}
                    <button type="button" className={styles.ghost} aria-expanded={draft} aria-controls="machine-draft" onClick={() => setDraft(!draft)}>
                        {draft ? t.draft.hide : t.draft.show}
                    </button>
                </div>
            </div>
        </section>
    );
}

// MPGA as a newspaper front page: the latest edition leads, the four before it form the index.
function FrontPage({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    const [latest, ...earlier] = editions;
    if (!latest) return null;
    return (
        <section id="writing" className={styles.front} aria-labelledby="mpga-title">
            <header className={styles.masthead}>
                <Rule variant={0} />
                <p className={styles.smallCaps}>{t.mpgaKicker}</p>
                <h2 id="mpga-title" className={styles.mastTitle}>
                    MPGA <span>Make People Great Again</span>
                </h2>
                <p className={styles.mastLine}>
                    {tr(profile.newsletter.text, lang)} <span className={styles.soft}>{tr(profile.newsletter.proof, lang)}</span>
                </p>
                <Rule variant={1} />
            </header>
            <div className={styles.frontGrid}>
                <article className={styles.lead}>
                    <p className={styles.smallCaps}>
                        <span className={styles.circled}>
                            {t.latestEdition}
                            <HandCircle />
                        </span>{' '}
                        · <time dateTime={latest.date}>{formatDate(latest.date, lang)}</time>
                        {latest.minutes ? ` · ${t.minutes(latest.minutes)}` : ''}
                    </p>
                    <h3 className={styles.leadTitle} lang="pt">
                        <a href={latest.url} target="_blank" rel="noreferrer">
                            {latest.title}
                        </a>
                    </h3>
                    <p className={styles.leadTeaser} lang="pt">
                        {latest.teaser || latest.subtitle}
                    </p>
                    <a href={latest.url} target="_blank" rel="noreferrer" className={styles.textLink}>
                        {t.readOn} <span aria-hidden="true">↗</span>
                    </a>
                </article>
                <div className={styles.earlier}>
                    <h3 className={styles.smallCaps}>{t.earlier}</h3>
                    <EditionIndex items={earlier.slice(0, 4)} lang={lang} />
                </div>
            </div>
            <div className={styles.frontFoot}>
                <a href={profile.newsletter.url} target="_blank" rel="noreferrer" className={styles.primaryInk}>
                    {t.subscribe} <span aria-hidden="true">↗</span>
                </a>
                <a href={t.writingPath} className={styles.textLink}>
                    {t.allEditions} <span aria-hidden="true">→</span>
                </a>
            </div>
        </section>
    );
}

function Quote({ lang }: { lang: Lang }) {
    return (
        <figure className={styles.quote}>
            <blockquote>
                <p>“{tr(profile.quote, lang)}”</p>
            </blockquote>
            <svg className={styles.wave} viewBox="0 0 600 30" aria-hidden="true" focusable="false" data-draw="">
                <path d="M4 16 C40 4 70 4 104 15 S170 28 204 16 270 3 304 15 370 28 404 16 470 4 504 15 570 27 596 16" pathLength={1} filter="url(#rough)" />
            </svg>
        </figure>
    );
}

function Who({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    // Two or three sentences of the About text: the bridge, and thirty years of building digital.
    const about = tr(profile.about[1], lang).split('. ').slice(0, 2).join('. ') + '.';
    return (
        <section className={styles.who} aria-labelledby="who-title">
            <figure className={styles.portrait}>
                <img
                    src="/images/nuno-silva-300.jpg"
                    srcSet="/images/nuno-silva-300.jpg 300w, /images/nuno-silva-480.jpg 480w"
                    sizes="(min-width: 720px) 240px, 160px"
                    width={300}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    alt={lang === 'pt' ? 'Retrato de Nuno Silva' : 'Portrait of Nuno Silva'}
                />
                <span className={styles.halftone} aria-hidden="true" />
                </figure>
            <div className={styles.whoText}>
                <h2 id="who-title" className={styles.smallCaps}>
                    {t.whoTitle}
                </h2>
                <p>
                    {tr(profile.about[0], lang)} {about}
                </p>
                <Signature />
                <a href={t.aboutPath} className={styles.textLink}>
                    {t.fullStory} <span aria-hidden="true">→</span>
                </a>
            </div>
        </section>
    );
}

function Contact({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    return (
        <section className={styles.contact} aria-labelledby="talk-title">
            <h2 id="talk-title" className={styles.contactTitle}>
                {t.contactTitle[0]}
                <em className={styles.underlined}>
                    {t.contactTitle[1]}
                    <HandUnderline />
                </em>
            </h2>
            <p>{t.contactText}</p>
            <a href={`${t.aboutPath}#contact`} className={styles.primaryInk}>
                {t.contactLink} <span aria-hidden="true">→</span>
            </a>
        </section>
    );
}

// The prologue's last drop of ink (motion only): when the dark hero comes into view below it,
// the drop leaves the nib, falls to the hero's edge and spreads into it, once.
function useInkDrop() {
    React.useEffect(() => {
        if (!document.documentElement.classList.contains('motion')) return;
        const drop = document.getElementById('ink-drop');
        const cover = document.getElementById('ink-drop-cover');
        const hero = document.getElementById('hero');
        const splash = document.getElementById('ink-splash');
        if (!drop || !cover || !hero || !splash || !drop.animate) return;
        let done = false;
        const spread = (x: number) => {
            const [main, ...drops] = Array.from(splash.querySelectorAll('circle'));
            splash.querySelector('g')?.setAttribute('transform', `translate(${x} 0)`);
            const ease = 'cubic-bezier(.2,.7,.3,1)';
            main.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.5, 1.15)', offset: 0.22 }, { transform: 'scale(3.2, 0.45)', offset: 0.6 }, { transform: 'scale(8, 0)' }], { duration: 1000, easing: ease, fill: 'forwards' });
            drops.forEach((d, i) => {
                const dx = (i % 2 ? 1 : -1) * (30 + i * 18);
                const up = 60 + ((i * 29) % 50);
                d.animate(
                    [{ transform: 'translate(0, 0) scale(0)' }, { transform: `translate(${dx / 2}px, ${-up}px) scale(1)`, offset: 0.4 }, { transform: `translate(${dx}px, 0) scale(.3)` }],
                    { duration: 820, delay: 40, easing: 'cubic-bezier(.3,.6,.6,1)', fill: 'forwards' }
                );
            });
        };
        const fall = () => {
            const d = drop.getBoundingClientRect();
            const h = hero.getBoundingClientRect();
            const distance = Math.max(0, h.top - d.bottom + 6);
            cover.style.opacity = '1';
            drop.style.opacity = '1';
            const anim = drop.animate([{ transform: 'translateY(0) scaleY(1)' }, { transform: `translateY(${distance}px) scaleY(1.3)` }], {
                duration: Math.min(900, Math.max(600, 200 * Math.sqrt(distance / 40))),
                easing: 'cubic-bezier(.55,0,1,.45)',
                fill: 'forwards'
            });
            anim.onfinish = () => {
                drop.style.opacity = '0';
                spread(d.left + d.width / 2 - h.left);
            };
        };
        const check = () => {
            if (done) return;
            const d = drop.getBoundingClientRect();
            const h = hero.getBoundingClientRect();
            if (h.top < 0) done = true; // already scrolled past: leave the drawing as it is
            else if (d.top > 0 && h.top < window.innerHeight - 24) {
                done = true;
                fall();
            }
            if (done) window.removeEventListener('scroll', check);
        };
        window.addEventListener('scroll', check, { passive: true });
        check();
        return () => window.removeEventListener('scroll', check);
    }, []);
}

// Sections that used to live on the one-page home now live on the CV page; old links such as
// /#work or /pt/#contact are sent there (anchors never reach the server, so this runs here).
const MOVED: Record<string, string> = { about: 'about', work: 'work', speaking: 'speaking', bring: 'about', path: 'path', recognition: 'recognition', testimonials: 'testimonials', contact: 'contact' };

export default function InkHome({ lang }: { lang: Lang }) {
    const other = lang === 'en' ? 'pt' : 'en';
    useInkDrop();
    React.useEffect(() => {
        const target = MOVED[window.location.hash.slice(1)];
        if (target) window.location.replace(`${homeText[lang].aboutPath}#${target}`);
    }, [lang]);
    return (
        <div className={styles.page}>
            <InkDefs />
            <SiteHead
                lang={lang}
                title={`${profile.name} · ${tr(profile.tagline, lang)}`}
                description={`${profile.name} · ${tr(profile.eyebrow, lang)}. ${tr(profile.heroLine, lang)}`}
                path=""
            />
            <InkNav lang={lang} switchHref={ui[other].home} />
            <LatestStrip lang={lang} />
            <main>
                <Prologue lang={lang} />
                <Hero lang={lang} />
                <FrontPage lang={lang} />
                <Quote lang={lang} />
                <Who lang={lang} />
                <Contact lang={lang} />
            </main>
            <InkFooter lang={lang} />
            <ConsentBanner lang={lang} />
        </div>
    );
}
