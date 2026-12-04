import InkHome from '../components/personal/InkHome';

// Home page of nuno-silva.com (English); the Portuguese one is /pt.
export default function Home() {
    return <InkHome lang="en" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
