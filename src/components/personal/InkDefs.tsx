// SVG filters shared by the whole site. `#rough` gives drawings, frames and rules an imperfect,
// hand-inked edge: a little noise displaces every line by one or two pixels. `#goo` melts the
// ink where the prologue's drop lands. The motion that uses them lives in public/ink.js.
export default function InkDefs() {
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
