# Hand-made assets for nuno-silva.com

The site's craft comes from things made by hand. Until they arrive, the site uses
stand-ins drawn in code, marked `PLACEHOLDER` in the source. Drop the finished files
in this folder with the names below (or send them over), and the stand-ins are swapped
for the real thing.

## 1. Prologue illustrations (commissioned from an illustrator)

Four engravings in a hatched, cross-hatched style, black ink on white.

| File                 | Scene                                                                 |
|----------------------|-----------------------------------------------------------------------|
| `frame-1996.svg`     | A heavy CRT monitor on a desk, a CD-ROM beside it, the sound of a dial-up modem |
| `frame-1998.svg`     | A tall Expo'98 information kiosk; a hand reaching to touch a screen for the first time |
| `frame-screens.svg`  | Screens of every size (monitors, laptops, tablets, phones) crowding the frame |
| `frame-drop.svg`     | A single drop of ink about to fall                                     |

- **Size:** 1600 × 1200 px (4:3), the same framing as the stand-ins.
- **Format:** SVG (preferred, lightest and sharpest) or transparent PNG.
- **Colour:** black ink only, on a transparent background. One small detail per frame
  may be marked for the red accent (the modem's sound, the first touch, one phone); a
  separate layer or a note to say which is enough.
- **Line:** real pen or brush texture is welcome; the site no longer needs to roughen it.
- Stand-ins live in `src/components/personal/PrologueArt.tsx`. Each frame already has a
  description of its scene for screen readers (`src/components/personal/homeText.ts`).

## 2. Nuno's handwriting

Written with a black pen or fine marker on plain white paper, photographed with a phone
in good daylight, flat and straight on. Several attempts of each, so the best can be picked.

| File                        | What to write or draw                                   | Where it goes                          |
|-----------------------------|---------------------------------------------------------|----------------------------------------|
| `note-say-what-you-mean.svg`| "no. say what you mean"                                 | Over the machine's draft, on the home page |
| `note-pt.svg`               | "não. diz o que queres dizer"                           | Same, on the Portuguese home page       |
| `arrow.svg`                 | A small arrow curving down                              | After that note                         |
| `underline-1.svg`, `underline-2.svg` | Two quick underlines, about 10 cm long         | Under "talk." / "falar." and as link underlines |
| `circle.svg`                | A loose ring, as if circling a word                     | Around "Latest edition"                  |
| `signature.svg`             | Your signature, "Nuno"                                  | After the About text and "Who I am"     |

- **Vectorising:** trace the photos into SVG, for example with potrace
  (`potrace photo.bmp -s -o note.svg`) or Inkscape's Trace Bitmap. Keep only black.
- Stand-ins live in `src/components/personal/HandMarks.tsx` (drawn strokes) and use the
  Caveat typeface for words.

## 3. Share image

A new Open Graph image in the ink style (1200 × 630 px), used when the site is shared on
LinkedIn and elsewhere. It can be made from the first prologue engraving once it exists.
