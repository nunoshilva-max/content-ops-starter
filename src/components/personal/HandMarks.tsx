// Hand-drawn marks used across the site, traced into SVG (public/assets/hand/). Each one is a
// CSS mask filled with the current colour, so the same stroke can be red on paper or on the
// dark hero. They are decorative: hidden from screen readers, with the words kept as text.
import type { Lang } from './profile';
import styles from './ink.module.css';

function Mark({ name, className }: { name: string; className: string }) {
    return <span className={`${styles.handMark} ${className}`} style={{ ['--mark' as string]: `url(/assets/hand/${name}.svg)` }} aria-hidden="true" />;
}

// A quick pen underline, slightly rising, with a hook at the end.
export function HandUnderline({ className }: { className?: string }) {
    return <Mark name="underline-1" className={`${styles.handUnderline} ${className || ''}`} />;
}

// A loose ring drawn around a word, not quite closed.
export function HandCircle({ className }: { className?: string }) {
    return <Mark name="circle" className={`${styles.handCircle} ${className || ''}`} />;
}

// A small arrow curving down, as next to a margin note.
export function HandArrow({ className }: { className?: string }) {
    return <Mark name="arrow" className={`${styles.handArrow} ${className || ''}`} />;
}

// The margin note written over the machine's draft. Screen readers get the words.
export function HandNote({ lang, text }: { lang: Lang; text: string }) {
    return (
        <>
            <span className={styles.srOnly}>{text}</span>
            <Mark name={`note-${lang}`} className={`${styles.handNote} ${lang === 'pt' ? styles.handNotePt : ''}`} />
        </>
    );
}

// PLACEHOLDER: assinatura do Nuno. Set in Caveat until a real signature is scanned.
export function Signature() {
    return (
        <p className={styles.signature} aria-hidden="true">
            Nuno
        </p>
    );
}
