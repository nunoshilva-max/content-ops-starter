import WritingPage from '../components/personal/WritingPage';

export default function Writing() {
    return <WritingPage lang="en" />;
}

// Static HTML: the page ships no React runtime. Interactivity lives in public/ink.js.
export const config = { unstable_runtimeJS: false };
