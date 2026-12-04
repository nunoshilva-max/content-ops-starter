import * as React from 'react';
import { editions, Edition, profile, Lang } from './profile';
import { homeText } from './homeText';
import { ui } from './ui';
import styles from './ink.module.css';

// Pieces shared by the ink-and-paper pages: navigation, the latest-edition strip, hand-drawn
// rules, the newspaper index of MPGA editions and the footer.

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'pt' : 'en');

// "2026-10-27" → "27 Oct 2026". Formatted by hand so server and browser render the same text.
export function formatDate(iso: string, lang: Lang) {
    const [year, month, day] = iso.split('-').map(Number);
    return `${day} ${ui[lang].months[month - 1]} ${year}`;
}

// Slightly different wobbles, so neighbouring rules never look copied.
const RULES = [
    'M2 5.2C140 4.1 290 6.1 450 5 S760 4.2 930 5.4 1110 5.9 1198 5',
    'M2 4.6C170 5.8 330 4.2 520 5.1 S820 6 1000 4.7 1150 4.4 1198 5.3',
    'M2 5.4C120 4.5 260 4.8 400 5.6 S700 4.1 880 4.9 1080 5.8 1198 4.8'
];

// A separator drawn by hand: a wavy SVG path roughened by #rough-line (see InkDefs), never a border.
export function Rule({ variant = 0, className }: { variant?: number; className?: string }) {
    return (
        <svg className={`${styles.rule} ${className || ''}`} viewBox="0 0 1200 10" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-draw="">
            <path d={RULES[variant % RULES.length]} pathLength={1} filter="url(#rough-line)" />
        </svg>
    );
}

export function InkNav({ lang, switchHref }: { lang: Lang; switchHref: string }) {
    const t = homeText[lang];
    const other = otherLang(lang);
    // With JS the bar follows the reader: it steps aside while they scroll down and comes back,
    // with a way to the top, as soon as they scroll up (ink.js sets data-state).
    return (
        <div className={styles.navBar} data-navbar="">
            <header className={styles.nav}>
                <a href={ui[lang].home} className={styles.logo} aria-label={t.nav.home}>
                    Nuno Silva
                </a>
                <nav className={styles.navLinks} aria-label={lang === 'pt' ? 'Principal' : 'Main'}>
                    <a href={t.writingPath}>{t.nav.writing}</a>
                    <a href={t.aboutPath}>{t.nav.about}</a>
                    <a href={`${t.aboutPath}#contact`}>{t.nav.talk}</a>
                    <a href={switchHref} hrefLang={other} lang={other} title={ui[lang].switchTitle} className={styles.langSwitch}>
                        {ui[lang].switchLabel}
                    </a>
                    <a href="#top" className={styles.toTop} title={ui[lang].toTop}>
                        <span aria-hidden="true">↑</span>
                        <span className={styles.srOnly}>{ui[lang].toTop}</span>
                    </a>
                </nav>
            </header>
        </div>
    );
}

// Thin strip under the navigation: the latest edition, always one click away.
export function LatestStrip({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    const latest = editions[0];
    if (!latest) return null;
    return (
        <div className={styles.strip}>
            <p>
                <span className={styles.smallCaps}>{t.latest}</span>
                <span aria-hidden="true"> · </span>
                <time dateTime={latest.date}>{formatDate(latest.date, lang)}</time>
                <span aria-hidden="true"> · </span>
                <a href={latest.url} target="_blank" rel="noreferrer">
                    <cite lang="pt">{latest.title}</cite>
                    <span className={styles.stripRead}>
                        {' '}
                        {t.read} <span aria-hidden="true">↗</span>
                    </span>
                </a>
            </p>
            <Rule variant={1} />
        </div>
    );
}

// Newspaper-style index of editions: date, title and subtitle, separated by hand-drawn rules.
export function EditionIndex({ items, lang }: { items: Edition[]; lang: Lang }) {
    return (
        <ol className={styles.index}>
            {items.map((item, i) => (
                <li key={item.url}>
                    <a href={item.url} target="_blank" rel="noreferrer">
                        <time dateTime={item.date} className={styles.date}>
                            {formatDate(item.date, lang)}
                        </time>
                        <span className={styles.indexText}>
                            <span className={styles.indexTitle} lang="pt">
                                {item.title}
                            </span>
                            {item.subtitle && (
                                <span className={styles.indexSub} lang="pt">
                                    {item.subtitle}
                                </span>
                            )}
                        </span>
                        <span className={styles.indexArrow} aria-hidden="true">
                            ↗
                        </span>
                    </a>
                    <Rule variant={i} />
                </li>
            ))}
        </ol>
    );
}

export function InkFooter({ lang }: { lang: Lang }) {
    const t = ui[lang];
    return (
        <footer className={styles.footer}>
            <Rule variant={2} />
            <div className={styles.footerRow}>
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <a href={t.privacyPath}>{t.footerPrivacy}</a>
                <button type="button" className={`${styles.linkButton} ${styles.needsJs}`} data-open-consent="">
                    {t.consent.manage}
                </button>
                <span className={styles.footerNote}>
                    © {new Date().getFullYear()} {profile.name} · {lang === 'pt' ? profile.location.pt : profile.location.en}
                </span>
            </div>
        </footer>
    );
}
