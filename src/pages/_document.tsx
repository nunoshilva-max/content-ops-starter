import Document, { Html, Head, Main, NextScript, DocumentContext, DocumentInitialProps } from 'next/document';

const GA_ID = 'G-MCJ2FE2JC0';

// Google tag with Consent Mode: analytics cookies stay off until the visitor accepts them in
// the consent banner (src/components/personal/ConsentBanner.tsx), which stores the choice.
const GA_SETUP = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var consent = 'denied';
try { if (localStorage.getItem('analytics-consent') === 'granted') consent = 'granted'; } catch (e) {}
gtag('consent', 'default', { analytics_storage: consent, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
gtag('js', new Date());
gtag('config', '${GA_ID}');
// Load the Google tag once the page has loaded, so it stays off the critical path.
window.addEventListener('load', function () {
    setTimeout(function () {
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
        document.head.appendChild(s);
    }, 1500);
});
`;

// Motion is opt-in: only with JavaScript, IntersectionObserver and no reduced-motion preference.
// .js tells the CSS that the script (public/ink.js) will run. If it never starts, .motion comes
// off again so nothing stays hidden.
const MOTION = `
try {
    var d = document.documentElement;
    d.classList.add('js');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        d.classList.add('motion');
        setTimeout(function () { if (!window.__inkMotion) d.classList.remove('motion'); }, 4000);
    }
} catch (e) {}
`;

type Props = DocumentInitialProps & { lang: string };

export default class MyDocument extends Document<Props> {
    static async getInitialProps(ctx: DocumentContext): Promise<Props> {
        const initialProps = await Document.getInitialProps(ctx);
        // Pages under /pt are the Portuguese version of the site.
        const lang = ctx.pathname === '/pt' || ctx.pathname.startsWith('/pt/') ? 'pt' : 'en';
        return { ...initialProps, lang };
    }

    render() {
        return (
            <Html lang={this.props.lang}>
                <Head>
                    <script dangerouslySetInnerHTML={{ __html: MOTION }} />
                    {/* The site's only script: motion and the few interactive parts. The pages ship no React. */}
                    <script src="/ink.js" defer />
                    <script dangerouslySetInnerHTML={{ __html: GA_SETUP }} />
                </Head>
                <body>
                    <Main />
                    <NextScript />
                </body>
            </Html>
        );
    }
}
