import PrivacyPage from '../components/personal/PrivacyPage';

export default function Privacy() {
    return <PrivacyPage lang="en" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
