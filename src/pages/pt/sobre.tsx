import AboutPage from '../../components/personal/AboutPage';

export default function SobrePt() {
    return <AboutPage lang="pt" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
