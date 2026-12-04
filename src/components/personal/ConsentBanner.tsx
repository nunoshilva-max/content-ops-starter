import type { Lang } from './profile';
import { ui } from './ui';
import styles from './ink.module.css';

// Asks for consent before Google Analytics may use cookies. The Google tag is loaded in
// _document with analytics_storage denied by default; public/ink.js shows this banner when no
// choice is stored, records the choice and updates the tag. "Cookie settings" reopens it.
// Without JavaScript the tag never loads, so the banner stays hidden.
export default function ConsentBanner({ lang }: { lang: Lang }) {
    const t = ui[lang].consent;
    return (
        <div className={styles.consent} role="dialog" aria-live="polite" aria-label={t.manage} data-consent="" hidden>
            <p>
                {t.text} <a href={ui[lang].privacyPath}>{t.more}</a>
            </p>
            <div className={styles.consentActions}>
                <button type="button" className={styles.consentAccept} data-consent-choice="granted">
                    {t.accept}
                </button>
                <button type="button" className={styles.consentDecline} data-consent-choice="denied">
                    {t.decline}
                </button>
            </div>
        </div>
    );
}
