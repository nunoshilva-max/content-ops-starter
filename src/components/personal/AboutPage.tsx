import * as React from 'react';
import ConsentBanner from './ConsentBanner';
import ContactForm from './ContactForm';
import InkDefs from './InkDefs';
import SiteHead from './SiteHead';
import { HandUnderline, Signature } from './HandMarks';
import { EditionIndex, InkFooter, InkNav, LatestStrip, Rule } from './InkParts';
import { editions, profile, tr, Lang, Experience, Work } from './profile';
import { homeText } from './homeText';
import { ui } from './ui';
import styles from './ink.module.css';

// /about and /pt/sobre: the full story and CV, in ink and paper.

// YouTube thumbnail in duotone with a halftone screen. Tries the fallback size once; YouTube
// answers a missing maxresdefault with a 120×90 grey placeholder, so tiny images count as failures.
function WorkImage({ src, fallback }: { src: string; fallback?: string }) {
    const [current, setCurrent] = React.useState(src);
    const [failed, setFailed] = React.useState(false);
    const ref = React.useRef<HTMLImageElement>(null);
    const fail = React.useCallback(() => {
        if (fallback && current !== fallback) setCurrent(fallback);
        else setFailed(true);
    }, [current, fallback]);
    const check = React.useCallback(() => {
        const img = ref.current;
        if (img?.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) fail();
    }, [fail]);
    React.useEffect(check, [check]);
    if (failed) return null;
    return (
        <img
            ref={ref}
            src={current}
            alt=""
            loading="lazy"
            decoding="async"
            className={current.includes('/hqdefault') ? `${styles.workImage} ${styles.workImageLetterbox}` : styles.workImage}
            onLoad={check}
            onError={fail}
        />
    );
}

// The film only loads when asked for; until then, the treated thumbnail and a drawn play mark.
function WorkFilm({ work, lang }: { work: Work; lang: Lang }) {
    const [playing, setPlaying] = React.useState(false);
    if (playing && work.youtube) {
        return (
            <div className={`${styles.workArt} ${styles.workPlaying}`}>
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${work.youtube}?autoplay=1&rel=0&playsinline=1`}
                    title={`${work.client}: ${work.title}`}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                />
            </div>
        );
    }
    const inner = (
        <>
            {work.image && <WorkImage src={work.image} fallback={work.imageFallback} />}
            <span className={styles.halftone} aria-hidden="true" />
            <svg className={styles.play} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
                <g filter="url(#rough)">
                    <circle cx="32" cy="32" r="28" />
                    <path d="M26 21 L45 32 L26 43 Z" />
                </g>
            </svg>
        </>
    );
    if (!work.youtube) return <div className={styles.workArt}>{inner}</div>;
    return (
        <button type="button" className={styles.workArt} onClick={() => setPlaying(true)}>
            <span className={styles.srOnly}>
                {ui[lang].play}: {work.title}
            </span>
            {inner}
        </button>
    );
}

function Section({ id, title, children, className }: { id: string; title: string; children: React.ReactNode; className?: string }) {
    return (
        <section id={id} className={`${styles.cvSection} ${className || ''}`} aria-labelledby={`${id}-title`}>
            <Rule variant={id.length} />
            <h2 id={`${id}-title`} className={styles.cvTitle}>
                {title}
            </h2>
            {children}
        </section>
    );
}

function Role({ item, lang }: { item: Experience; lang: Lang }) {
    return (
        <li className={styles.role}>
            <p className={styles.rolePeriod}>{tr(item.period, lang)}</p>
            <div>
                <h3 className={styles.roleCompany}>
                    {item.url ? (
                        <a href={item.url} target="_blank" rel="noreferrer">
                            {item.company}
                        </a>
                    ) : (
                        item.company
                    )}
                </h3>
                <p className={styles.roleTitle}>
                    {tr(item.role, lang)} · {item.place}
                </p>
            </div>
            <p className={styles.roleText}>{tr(item.description, lang)}</p>
        </li>
    );
}

export default function AboutPage({ lang }: { lang: Lang }) {
    const t = ui[lang];
    const h = homeText[lang];
    const a = h.about;
    const other = lang === 'en' ? 'pt' : 'en';
    const main = profile.experience.filter((item) => !item.more);
    const earlier = profile.experience.filter((item) => item.more);
    return (
        <div className={styles.page}>
            <InkDefs />
            <SiteHead lang={lang} title={`${a.title} · ${profile.name}`} description={a.description} path={{ en: 'about/', pt: 'sobre/' }} />
            <InkNav lang={lang} switchHref={homeText[other].aboutPath} />
            <LatestStrip lang={lang} />

            <main>
                <header className={styles.opening}>
                    <h1 className={styles.statement}>
                        {t.statement[0]}
                        <em>{t.statement[1]}</em>
                        {t.statement[2]}
                        <em>{t.statement[3]}</em>
                    </h1>
                    <p className={styles.scene}>{tr(profile.scene, lang)}</p>
                </header>

                <Section id="about" title={t.sections.about}>
                    <div className={styles.aboutGrid}>
                        <figure className={styles.portrait}>
                            <img
                                src="/images/nuno-silva-300.jpg"
                                srcSet="/images/nuno-silva-300.jpg 300w, /images/nuno-silva-480.jpg 480w"
                                sizes="(min-width: 720px) 240px, 160px"
                                width={300}
                                height={300}
                                decoding="async"
                                alt={a.portrait}
                            />
                            <span className={styles.halftone} aria-hidden="true" />
                </figure>
                        <div className={styles.prose}>
                            {profile.about.map((paragraph) => (
                                <p key={paragraph.en.slice(0, 24)}>{tr(paragraph, lang)}</p>
                            ))}
                            <p>{a.numbers}</p>
                            <p>{a.bring}</p>
                            <Signature />
                        </div>
                    </div>
                </Section>

                <Section id="work" title={t.sections.work}>
                    <ol className={styles.works}>
                        {profile.work.map((work) => (
                            <li key={work.title} className={styles.work}>
                                <WorkFilm work={work} lang={lang} />
                                <div className={styles.workText}>
                                    <p className={styles.smallCaps}>
                                        {work.client} · {work.year}
                                    </p>
                                    <h3 className={styles.workTitle}>{work.title}</h3>
                                    <ul className={styles.facts}>
                                        {work.stats.map((stat) => (
                                            <li key={stat.en}>{tr(stat, lang)}</li>
                                        ))}
                                    </ul>
                                    {work.award && (
                                        <p className={styles.award}>
                                            {a.award}: {tr(work.award, lang)}
                                        </p>
                                    )}
                                    {work.url && (
                                        <a href={work.url} target="_blank" rel="noreferrer" className={styles.textLink}>
                                            {work.url.includes('youtu') ? t.watch : t.visit} <span aria-hidden="true">↗</span>
                                        </a>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                </Section>

                <Section id="speaking" title={t.sections.speaking}>
                    <div className={styles.speakingHead}>
                        <p className={styles.lede}>{tr(profile.speaking.intro, lang)}</p>
                        <a href="#contact" className={styles.primaryInk}>
                            {t.invite} <span aria-hidden="true">→</span>
                        </a>
                    </div>
                    <div className={styles.twoCols}>
                        <div>
                            <h3 className={styles.smallCaps}>{t.speakingTopics}</h3>
                            <dl className={styles.topicsList}>
                                {profile.speaking.topics.map((topic) => (
                                    <div key={topic.title.en}>
                                        <dt>{tr(topic.title, lang)}</dt>
                                        <dd>{tr(topic.text, lang)}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div>
                            <h3 className={styles.smallCaps}>{t.speakingStages}</h3>
                            <ul className={styles.ledger}>
                                {profile.speaking.stages.map((stage) => (
                                    <li key={stage.year + stage.title.en}>
                                        <span className={styles.ledgerYear}>{stage.year}</span>
                                        <span>
                                            {tr(stage.title, lang)}
                                            <span className={styles.ledgerBy}>{tr(stage.by, lang)}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Section>

                <Section id="path" title={t.sections.path}>
                    <ol className={styles.roles}>
                        {main.map((item) => (
                            <Role key={item.company} item={item} lang={lang} />
                        ))}
                    </ol>
                    {earlier.length > 0 && (
                        <details className={styles.fullPath}>
                            <summary>{t.fullPath}</summary>
                            <ol className={styles.roles}>
                                {earlier.map((item) => (
                                    <Role key={item.company} item={item} lang={lang} />
                                ))}
                            </ol>
                        </details>
                    )}
                </Section>

                <Section id="recognition" title={a.recognitionEducation}>
                    <div className={styles.twoCols}>
                        <div>
                            <h3 className={styles.smallCaps}>{a.recognition}</h3>
                            <ul className={styles.ledger}>
                                {profile.recognition.map((item) => (
                                    <li key={item.year + item.title.en}>
                                        <span className={styles.ledgerYear}>{item.year}</span>
                                        <span>
                                            {tr(item.title, lang)}
                                            <span className={styles.ledgerBy}>{item.by}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className={styles.smallCaps}>{t.education}</h3>
                            <ul className={styles.plainList}>
                                {profile.education.map((item) => (
                                    <li key={item.school + item.degree.en}>
                                        {tr(item.degree, lang)}
                                        <span className={styles.ledgerBy}>{item.school}</span>
                                    </li>
                                ))}
                            </ul>
                            <h3 className={styles.smallCaps}>{t.languages}</h3>
                            <p>{tr(profile.languages, lang)}</p>
                        </div>
                    </div>
                </Section>

                <Section id="clients" title={t.clients}>
                    <p className={styles.clients}>
                        {profile.clients.map((client, i) => (
                            <React.Fragment key={client}>
                                {i > 0 && <span aria-hidden="true"> · </span>}
                                <span className={styles.client}>{client}</span>
                            </React.Fragment>
                        ))}
                    </p>
                </Section>

                {profile.testimonials.length > 0 && (
                    <Section id="testimonials" title={t.sections.testimonials}>
                        <div className={styles.quotes}>
                            {profile.testimonials.map((item) => (
                                <figure key={item.name} className={styles.testimonial}>
                                    <blockquote lang="en">
                                        <p>“{item.quote}”</p>
                                    </blockquote>
                                    <figcaption>
                                        <span className={styles.quoteName}>{item.name}</span>
                                        <span className={styles.ledgerBy}>
                                            {item.role} · {tr(item.relation, lang)} · {item.year}
                                        </span>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                        <a href={profile.recommendationsUrl} target="_blank" rel="noreferrer" className={styles.textLink}>
                            {t.allRecommendations} <span aria-hidden="true">↗</span>
                        </a>
                    </Section>
                )}

                <Section id="latest" title={a.latestFrom}>
                    <EditionIndex items={editions.slice(0, 3)} lang={lang} />
                    <a href={h.writingPath} className={styles.textLink}>
                        {h.allEditions} <span aria-hidden="true">→</span>
                    </a>
                </Section>

                <section id="contact" className={styles.cvContact} aria-labelledby="contact-title">
                    <Rule variant={1} />
                    <h2 id="contact-title" className={styles.contactTitle}>
                        {h.contactTitle[0]}
                        <em className={styles.underlined}>
                            {h.contactTitle[1]}
                            <HandUnderline />
                        </em>
                    </h2>
                    <ContactForm lang={lang} styles={styles} />
                </section>
            </main>
            <InkFooter lang={lang} />
            <ConsentBanner lang={lang} />
        </div>
    );
}
