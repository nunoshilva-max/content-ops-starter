import PrivacyPage from '../../components/personal/PrivacyPage';

export default function PrivacyPt() {
    return <PrivacyPage lang="pt" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
