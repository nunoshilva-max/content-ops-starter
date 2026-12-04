import Head from 'next/head';
import { profile, Lang } from './profile';
import { ui } from './ui';

const ORIGIN = `https://${profile.domain}`;

// Shared <head> for the personal site: title, description, share previews, language
// alternates, icons and fonts. `path` is the page path after the language prefix,
// e.g. '' for the home page or 'privacy/'.
// A page whose path differs between languages (/about/ and /pt/sobre/) passes one per language.
export default function SiteHead({ lang, title, description, path }: { lang: Lang; title: string; description: string; path: string | Record<Lang, string> }) {
    const url = (l: Lang) => `${ORIGIN}${ui[l].home}${typeof path === 'string' ? path : path[l]}`;
    const image = `${ORIGIN}/og-image${lang === 'pt' ? '-pt' : ''}.jpg`;
    const person = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        url: ORIGIN,
        image: `${ORIGIN}${profile.photo}`,
        jobTitle: 'Engagement Manager',
        worksFor: { '@type': 'Organization', name: 'WYcreative', url: 'https://wycreative.com/' },
        sameAs: [profile.links.linkedin]
    };
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta name="theme-color" content="#F3EEE4" />
            <link rel="canonical" href={url(lang)} />
            <link rel="alternate" hrefLang="en" href={url('en')} />
            <link rel="alternate" hrefLang="pt" href={url('pt')} />
            <link rel="alternate" hrefLang="x-default" href={url('en')} />

            <meta property="og:type" content="website" />
            <meta property="og:site_name" content={profile.name} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url(lang)} />
            <meta property="og:locale" content={lang === 'pt' ? 'pt_PT' : 'en_GB'} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content={title} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:image" content={image} />

            <link rel="icon" href="/favicon.ico" sizes="32x32" />
            <link rel="icon" href="/favicon-nuno.svg" type="image/svg+xml" />
            <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
            <link rel="preload" href="/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
            <link rel="preload" href="/fonts/instrument-serif-normal-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
            {path === '' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />}
        </Head>
    );
}
