import * as React from 'react';

// SVG filters shared by the whole site. `#rough` gives drawings, frames and rules an imperfect,
// hand-inked edge: a little noise displaces every line by one or two pixels.
//
// It also runs the site's one bit of motion bookkeeping. When motion is allowed (the inline
// script in _document.tsx adds .motion to <html>), elements marked data-reveal (the prologue
// engravings, painted in with a brush) and data-draw (rules and pen marks, drawn as they come
// into view) get .is-in once, the first time they are on screen. Without JavaScript or with
// reduced motion there is no .motion class and everything is simply there.
export default function InkDefs() {
    React.useEffect(() => {
        const root = document.documentElement;
        (window as unknown as { __inkMotion?: boolean }).__inkMotion = true;
        if (!root.classList.contains('motion')) return;
        // Pen marks start fully clipped, and a clipped element never counts as visible, so those
        // are watched through their parent instead.
        const targets = new Map<Element, Element[]>();
        document.querySelectorAll('[data-reveal], [data-draw]').forEach((item) => {
            const watched = item.tagName === 'svg' || item.hasAttribute('data-reveal') ? item : item.parentElement || item;
            targets.set(watched, [...(targets.get(watched) || []), item]);
        });
        const io = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    targets.get(entry.target)?.forEach((item) => item.classList.add('is-in'));
                    io.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        targets.forEach((_, watched) => io.observe(watched));
        return () => io.disconnect();
    }, []);
    return (
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
            <defs>
                <filter id="rough" x="-2%" y="-2%" width="104%" height="104%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                {/* Gentler, longer wobble for thin rules, so a 1px line bends without breaking. */}
                <filter id="rough-line" x="0" y="-200%" width="100%" height="500%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.3" numOctaves="2" seed="3" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                {/* Duotone, ink on paper: any photo becomes shades between --ink and --paper. */}
                <filter id="duotone" colorInterpolationFilters="sRGB">
                    <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
                    <feComponentTransfer>
                        <feFuncR type="table" tableValues="0.106 0.953" />
                        <feFuncG type="table" tableValues="0.102 0.933" />
                        <feFuncB type="table" tableValues="0.09 0.894" />
                    </feComponentTransfer>
                </filter>
                {/* Gooey ink: blurred shapes merge, then the alpha is sharpened back into one edge. */}
                <filter id="goo" x="-20%" y="-50%" width="140%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
                    <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
                </filter>
            </defs>
        </svg>
    );
}
