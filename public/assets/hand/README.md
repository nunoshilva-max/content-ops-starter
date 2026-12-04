# Hand-made assets for nuno-silva.com

The site's craft comes from things drawn by hand. This folder holds them.

## 1. Prologue engravings

Four engravings, black hatching on white, one flat red detail each. Generated from the
prompts in the Phase 4 notes, then toned so the paper texture becomes pure white, the black
becomes the site's ink (#1B1A17) and the red becomes exactly #B23A2B.

| Files                          | Scene                                               |
|--------------------------------|-----------------------------------------------------|
| `frame-1996-{720,1200}.{avif,webp}`    | CRT monitor, CD-ROM, modem (red: its sound)  |
| `frame-1998-{720,1200}.{avif,webp}`    | Expo'98 kiosk, a first touch (red: the touch); the generator's Expo'98-like emblem on the kiosk was retouched out |
| `frame-screens-{720,1200}.{avif,webp}` | Screens multiplying (red: one phone)          |
| `frame-drop-{720,1200}.{avif,webp}`    | A drop of ink about to fall                   |

They are shown with `mix-blend-mode: multiply`, so their white takes the colour of the paper.
Used in `src/components/personal/PrologueArt.tsx`; descriptions for screen readers live in
`homeText.ts`. To replace one, keep the 4:3 framing and the file names.

## 2. Handwriting

Traced into SVG with potrace (one filled path each, no colour). The site uses them as CSS
masks, so each takes the colour of the text around it (`HandMarks.tsx`).

| File               | Mark                                  | Where                                  |
|--------------------|---------------------------------------|----------------------------------------|
| `note-en.svg`      | "no. say what you mean"               | Over the machine's draft (home, EN)    |
| `note-pt.svg`      | "não. diz o que queres dizer"         | Same, PT                               |
| `arrow.svg`        | Small arrow curving down              | After the note                         |
| `underline-1.svg`  | Underline with a hook                 | Under "talk." / "falar."               |
| `underline-2.svg`  | Long underline                        | Source of the strike                   |
| `strike-on-dark.svg` | `underline-2` filled #E0604C        | Strikes out the machine's draft        |
| `circle.svg`       | Loose ring                            | Around "Latest edition"                |
| `signature.svg`    | "Nuno", Nuno's own pen (photo, traced) | After the About text and "Who I am"    |

## 3. Share image

`/og-image.jpg` (EN) and `/og-image-pt.jpg` (PT), 1200 × 630: the 1996 engraving, the thesis
in the site's type and the signature. Made from the files in this folder; to change it, swap the
engraving or the text and export again at the same size.

- `nib.svg`: the pen-nib pointer (32px, tip at 4,28), used with a mouse once `nib.js` has loaded.

The paper itself is in `../paper/`: `tooth.webp` (the felt-pressed surface and its fibres, a
1024px tile shown at 512px) and `formation.webp` (the pulp's soft cloudiness, multiplied over
it at 1400px). Both are made by `scripts/paper.py`.
