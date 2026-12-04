// PLACEHOLDER: caligrafia do Nuno.
// Hand-drawn marks used across the site. Until Nuno's own pen strokes are scanned and vectorised
// (see public/assets/hand/README.md), these are drawn paths roughened by #rough, and the written
// words are set in Caveat. Each mark is decorative, so it is hidden from screen readers.
import styles from './ink.module.css';

// A quick pen underline, slightly rising, with a hook at the end.
export function HandUnderline({ className }: { className?: string }) {
    return (
        <svg className={`${styles.handUnderline} ${className || ''}`} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M4 15 C60 11 130 10 200 9 S270 8 292 6 M250 14 C268 12 282 11 296 10" pathLength={1} filter="url(#rough-line)" />
        </svg>
    );
}

// A loose ring drawn around a word, not quite closed.
export function HandCircle({ className }: { className?: string }) {
    return (
        <svg className={`${styles.handCircle} ${className || ''}`} viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M120 8 C60 2 10 14 8 40 C6 66 70 76 120 72 C170 68 196 54 192 34 C188 14 150 6 96 10" pathLength={1} filter="url(#rough)" />
        </svg>
    );
}

// A small arrow curving down, as next to a margin note.
export function HandArrow({ className }: { className?: string }) {
    return (
        <svg className={`${styles.handArrow} ${className || ''}`} viewBox="0 0 40 56" aria-hidden="true" focusable="false">
            <path d="M14 4 C24 16 26 32 20 48 M10 38 C14 42 18 46 20 49 C24 44 28 40 32 37" pathLength={1} filter="url(#rough)" />
        </svg>
    );
}

// The signature, set in Caveat until the real one is scanned.
export function Signature() {
    return (
        <p className={styles.signature} aria-hidden="true">
            Nuno
        </p>
    );
}
