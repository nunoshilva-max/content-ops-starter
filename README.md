# nuno-silva.com

Nuno Silva's personal site: the MPGA newsletter, a CV and a way to get in touch. Ink on paper:
hand-drawn engravings and pen marks, one red accent, very little JavaScript.

## Run it

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Netlify builds and publishes the `main` branch (see `netlify.toml`).

## Where things are

| What | Where |
|---|---|
| Pages (EN and PT) | `src/pages/` (`index`, `about`, `writing`, `privacy`, and the same under `pt/`) |
| Page components | `src/components/personal/` |
| Facts: CV, work, talks, clients | `src/components/personal/profile.ts` |
| Interface words and the prologue | `src/components/personal/homeText.ts`, `ui.ts` |
| MPGA editions | `content/mpga.json`, how-to in `content/MPGA-README.md` |
| Styles | `src/components/personal/ink.module.css`; reset and fonts in `src/css/ink.css` |
| Engravings, pen marks, signature | `public/assets/hand/` (see its README) |
| The main script (motion, draft, consent, form, films) | `public/ink.js` |
| The pen nib, its scratch and the ink stains (a tap on touch screens; loaded by ink.js) | `public/nib.js` |
| Contact form email | `src/pages/api/contact.js` |

The pages are static HTML and ship no React runtime (`unstable_runtimeJS: false`); everything
works without JavaScript, and motion is skipped for visitors who ask for reduced motion.

## Settings (Netlify environment variables)

- `RESEND_API_KEY`: API key from resend.com, used to email contact form messages.
- `CONTACT_TO_EMAIL`: where those messages are delivered.
- `CONTACT_FROM_EMAIL` (optional): the sender, once a domain is verified in Resend.
