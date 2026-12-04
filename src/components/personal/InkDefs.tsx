// SVG filters shared by the whole site. `#rough` gives drawings, frames and rules an imperfect,
// hand-inked edge: a little noise displaces every line by one or two pixels.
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
            </defs>
        </svg>
    );
}
