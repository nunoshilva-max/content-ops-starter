import ConsentBanner from './ConsentBanner';
import InkDefs from './InkDefs';
import SiteHead from './SiteHead';
import { EditionIndex, InkFooter, InkNav, Rule } from './InkParts';
import { editions, profile, tr, Lang } from './profile';
import { homeText } from './homeText';
import styles from './ink.module.css';

// /writing and /pt/escrita: every MPGA edition, newest first, from content/mpga.json.
export default function WritingPage({ lang }: { lang: Lang }) {
    const t = homeText[lang];
    const other = lang === 'en' ? 'pt' : 'en';
    const title = lang === 'pt' ? 'Escrita' : 'Writing';
    return (
        <div className={styles.page} data-paper="">
            <InkDefs />
            <SiteHead
                lang={lang}
                title={`MPGA · ${title} · ${profile.name}`}
                description={`${profile.newsletter.name}. ${tr(profile.newsletter.text, lang)}`}
                path={{ en: 'writing/', pt: 'escrita/' }}
            />
            <InkNav lang={lang} switchHref={homeText[other].writingPath} />
            <main className={styles.front}>
                <header className={styles.masthead}>
                    <Rule variant={0} />
                    <p className={styles.smallCaps}>{title}</p>
                    <h1 className={styles.mastTitle}>
                        MPGA <span>Make People Great Again</span>
                    </h1>
                    <p className={styles.mastLine}>
                        {tr(profile.newsletter.text, lang)} <span className={styles.soft}>{tr(profile.newsletter.proof, lang)}</span>
                    </p>
                    <Rule variant={1} />
                </header>
                <div className={styles.archive}>
                    <EditionIndex items={editions} lang={lang} />
                </div>
                <div className={styles.frontFoot}>
                    <a href={profile.newsletter.url} target="_blank" rel="noreferrer" className={styles.primaryInk}>
                        {t.subscribe} <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </main>
            <div className={styles.spacer} />
            <InkFooter lang={lang} />
            <ConsentBanner lang={lang} />
        </div>
    );
}
