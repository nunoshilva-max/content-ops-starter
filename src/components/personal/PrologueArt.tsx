import type * as React from 'react';

// PLACEHOLDER: ilustração encomendada.
// Stand-in drawings for the four prologue frames until the commissioned engravings arrive
// (see public/assets/hand/README.md). Hatched ink on paper, roughened by #rough (InkDefs).
// To use the real artwork, replace a drawing below with an <img> of the delivered file.

const INK = '#1b1a17';
const RED = '#b23a2b';
const PAPER = '#f3eee4';

function Hatch({ id, angle, gap = 6, width = 1.2 }: { id: string; angle: number; gap?: number; width?: number }) {
    return (
        <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
            <line x1="0" y1="0" x2="0" y2={gap} stroke={INK} strokeWidth={width} />
        </pattern>
    );
}

// Hand-drawn frame around each drawing: four strokes that overshoot at the corners.
function Frame() {
    return (
        <path
            className="inkFrame"
            d="M6 9 L474 6 M471 3 L474 354 M477 351 L8 354 M5 357 L9 4"
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1}
        />
    );
}

function Art({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <svg viewBox="0 0 480 360" role="img" aria-label={label}>
            <g filter="url(#rough)" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {children}
                <Frame />
            </g>
        </svg>
    );
}

// 1996: a CRT monitor, a CD-ROM and the modem's sound.
function Frame1996({ label }: { label: string }) {
    return (
        <Art label={label}>
            <defs>
                <Hatch id="h96a" angle={35} />
                <Hatch id="h96b" angle={-50} gap={4} width={1} />
            </defs>
            <path d="M92 70 Q90 62 100 62 L300 60 Q310 60 310 70 L312 222 Q312 232 302 232 L102 234 Q92 234 92 224 Z" fill="url(#h96a)" />
            <path d="M118 88 L286 86 L288 206 L120 208 Z" fill={PAPER} />
            <path d="M126 96 Q200 92 280 96" opacity=".5" />
            <path d="M180 234 L176 262 L226 262 L222 234" fill="url(#h96b)" />
            <path d="M120 270 L282 268 L286 284 L116 286 Z" fill={INK} />
            <circle cx="372" cy="250" r="44" fill="url(#h96b)" />
            <circle cx="372" cy="250" r="12" fill={PAPER} />
            <path d="M330 120 q12 -16 24 0 t24 0 t24 0 t24 0" stroke={RED} />
            <path d="M330 148 q12 -16 24 0 t24 0 t24 0 t24 0" stroke={RED} />
            <path d="M330 176 q12 -16 24 0 t24 0 t24 0 t24 0" stroke={RED} opacity=".6" />
        </Art>
    );
}

// 1998: a kiosk and a first touch.
function Frame1998({ label }: { label: string }) {
    return (
        <Art label={label}>
            <defs>
                <Hatch id="h98a" angle={-30} />
                <Hatch id="h98b" angle={60} gap={5} width={1} />
            </defs>
            <path d="M150 56 L300 54 L304 330 L146 332 Z" fill="url(#h98a)" />
            <path d="M170 78 L280 76 L282 176 L172 178 Z" fill={PAPER} />
            <path d="M182 100 L262 98 M182 120 L246 119 M182 140 L256 139" opacity=".55" />
            <path d="M172 200 L280 198 L282 214 L172 216 Z" fill="url(#h98b)" />
            <path d="M440 236 C400 226 352 206 300 170 L282 158" strokeWidth="14" />
            <path d="M440 236 C400 226 352 206 300 170" stroke={PAPER} strokeWidth="9" />
            <circle cx="272" cy="152" r="7" fill={RED} stroke={RED} />
            <circle cx="272" cy="152" r="20" stroke={RED} strokeWidth="2" />
            <circle cx="272" cy="152" r="32" stroke={RED} strokeWidth="1.5" opacity=".5" />
        </Art>
    );
}

// Then: screens of every size, multiplying.
function FrameScreens({ label }: { label: string }) {
    return (
        <Art label={label}>
            <defs>
                <Hatch id="hsa" angle={45} gap={5} width={1} />
                <Hatch id="hsb" angle={-20} gap={7} />
            </defs>
            <path d="M26 150 L106 148 L108 214 L28 216 Z" />
            <path d="M130 112 L232 110 L234 190 L132 192 Z" fill="url(#hsa)" />
            <rect x="258" y="78" width="46" height="88" rx="9" />
            <path d="M328 52 L452 50 L454 140 L330 142 Z" fill="url(#hsb)" />
            <rect x="60" y="244" width="34" height="62" rx="7" fill="url(#hsa)" />
            <path d="M120 230 L262 228 L264 320 L122 322 Z" />
            <rect x="290" y="190" width="58" height="104" rx="10" fill="url(#hsb)" />
            <path d="M372 176 L454 174 L456 240 L374 242 Z" />
            <rect x="398" y="262" width="30" height="56" rx="6" fill={RED} stroke={RED} />
        </Art>
    );
}

// Thirty years later: one drop of ink, about to fall.
function FrameDrop({ label }: { label: string }) {
    return (
        <Art label={label}>
            <defs>
                <Hatch id="hdr" angle={30} gap={5} width={1} />
            </defs>
            <path d="M120 52 L360 50" />
            <path d="M232 52 C234 70 236 80 240 92" strokeWidth="2" />
            <path d="M240 96 C240 96 206 158 206 184 a34 34 0 0 0 68 0 C274 158 240 96 240 96 Z" fill={INK} />
            <path d="M120 300 Q240 290 360 300" fill="none" />
            <path d="M150 312 Q240 304 330 312" strokeWidth="1.5" opacity=".6" />
            <ellipse cx="240" cy="300" rx="44" ry="6" fill="url(#hdr)" strokeWidth="1.5" />
        </Art>
    );
}

export const prologueArt = [Frame1996, Frame1998, FrameScreens, FrameDrop];
