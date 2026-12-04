import PersonalSite from '../components/personal/PersonalSite';

// CV page. For now it serves the full site from before the redesign (phase 3 replaces it).
export default function About() {
    return <PersonalSite lang="en" path={{ en: 'about/', pt: 'sobre/' }} />;
}
