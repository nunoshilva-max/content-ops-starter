import { profile, tr, Lang } from './profile';
import { ui } from './ui';
import defaultStyles from './ink.module.css';

// Posts to /api/contact, which emails the message through Resend; the chosen topic sets the
// email subject. With JavaScript (public/ink.js) it is sent in the background and the page stays
// put. Without it the browser posts the form and is sent back to #sent or #send-error, which CSS
// shows with :target.

// `styles` lets each design supply its own class names.
export default function ContactForm({ lang, styles = defaultStyles }: { lang: Lang; styles?: Record<string, string> }) {
    const t = ui[lang].form;
    const topics = profile.contactTopics;
    return (
        <>
            <form name="contact" method="POST" action="/api/contact" className={styles.form} data-contact="">
                <input type="hidden" name="lang" value={lang} />
                <p className={styles.honeypot}>
                    <label>
                        {t.honeypot} <input name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                </p>

                <fieldset className={styles.topics}>
                    <legend>{t.topic}</legend>
                    {topics.map((item, i) => (
                        <label key={item.value} className={styles.topic}>
                            <input
                                type="radio"
                                name="topic"
                                value={item.value}
                                defaultChecked={i === 0}
                                data-event={item.event ? 'true' : 'false'}
                                data-prompt={tr(item.prompt, lang)}
                            />
                            <span>{tr(item.label, lang)}</span>
                        </label>
                    ))}
                </fieldset>

                <div className={styles.fields}>
                    <label className={styles.field}>
                        <span>{t.name}</span>
                        <input name="name" required autoComplete="name" />
                    </label>
                    <label className={styles.field}>
                        <span>{t.email}</span>
                        <input name="email" type="email" required autoComplete="email" />
                    </label>
                    <label className={styles.field}>
                        <span>{t.company}</span>
                        <input name="company" autoComplete="organization" />
                    </label>
                    {/* Only for talks and lectures; the script hides it for other topics. */}
                    <label className={styles.field} data-when="">
                        <span>{t.when}</span>
                        <input name="when" placeholder={t.whenPlaceholder} />
                    </label>
                    <label className={`${styles.field} ${styles.fieldWide}`}>
                        <span>{t.message}</span>
                        <textarea name="message" required rows={4} placeholder={tr(topics[0].prompt, lang)} />
                    </label>
                </div>

                <div className={styles.formFoot}>
                    <button type="submit" className={styles.submit} data-send={t.send} data-sending={t.sending}>
                        <span data-label="">{t.send}</span>
                        <span aria-hidden="true">→</span>
                    </button>
                </div>
                <p className={styles.formPrivacy}>
                    {t.privacy} <a href={ui[lang].privacyPath}>{t.privacyLink}</a>
                </p>
            </form>

            <p id="send-error" className={`${styles.formError} ${styles.targetShow}`} role="alert" hidden>
                {t.error}{' '}
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                </a>
                .
            </p>

            <div id="sent" className={`${styles.formDone} ${styles.targetShow}`} role="status" tabIndex={-1} hidden>
                {/* Two drops (the sender and me) run into each other and become one. The blur and
                    contrast filter is what makes overlapping circles melt like liquid. */}
                <svg className={styles.mergeDrops} viewBox="0 0 160 64" aria-hidden="true">
                    <g filter="url(#goo)">
                        <circle className={styles.mergeLeft} cx="80" cy="32" r="16" />
                        <circle className={styles.mergeRight} cx="80" cy="32" r="16" />
                    </g>
                </svg>
                <p className={styles.formDoneTitle}>
                    {t.doneTitle[0]}
                    <em>{t.doneTitle[1]}</em>
                </p>
                <a href="#contact" className={styles.formLink} data-again="">
                    {t.again}
                </a>
            </div>
        </>
    );
}
