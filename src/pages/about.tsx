import AboutPage from '../components/personal/AboutPage';

export default function About() {
    return <AboutPage lang="en" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
