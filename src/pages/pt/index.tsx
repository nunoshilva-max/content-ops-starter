import InkHome from '../../components/personal/InkHome';

// Portuguese version of the nuno-silva.com home page; the English one is src/pages/index.tsx.
export default function HomePt() {
    return <InkHome lang="pt" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
