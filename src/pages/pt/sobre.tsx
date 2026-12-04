import PersonalSite from '../../components/personal/PersonalSite';

// Página do CV. Por agora mostra o site completo de antes do redesign (a fase 3 substitui-a).
export default function SobrePt() {
    return <PersonalSite lang="pt" path={{ en: 'about/', pt: 'sobre/' }} />;
}
