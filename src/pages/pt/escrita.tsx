import WritingPage from '../../components/personal/WritingPage';

export default function EscritaPt() {
    return <WritingPage lang="pt" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
