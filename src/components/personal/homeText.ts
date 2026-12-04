import type { Lang } from './profile';

// Text of the redesigned ("ink and paper") pages, in English and Portuguese. Facts come from
// profile.ts; this file only holds interface words and the prologue's captions.

type Caption = { year?: string; lines: (string | { em: string })[][]; alt: string };

export const homeText = {
    en: {
        aboutPath: '/about/',
        writingPath: '/writing/',
        nav: { writing: 'Writing', about: 'About', talk: 'Let’s talk', home: 'Nuno Silva, home' },
        latest: 'Latest MPGA',
        read: 'Read',
        skip: 'Skip to writing',
        prologue: [
            {
                year: '1996.',
                lines: [['Brands were still burning CD-ROMs, and the internet sounded like a ', { em: 'modem' }, '.']],
                alt: 'A heavy CRT monitor on a desk, a CD-ROM beside it and the sound waves of a dial-up modem.'
            },
            {
                year: '1998.',
                lines: [['Information kiosks for Expo’98, for people who had ', { em: 'never touched a screen' }, '.']],
                alt: 'A tall information kiosk and a hand reaching out to touch its screen for the first time.'
            },
            {
                lines: [['Then the screens multiplied. ', { em: 'Faster than the organisations around them.' }]],
                alt: 'Screens of every size, from monitors to phones, crowding the frame.'
            },
            {
                lines: [['Thirty years later, the screens are everywhere.'], ['The question hasn’t changed:']],
                alt: 'A single drop of ink, about to fall.'
            }
        ] as Caption[],
        question: 'Who is this for?',
        readLatest: 'Read the latest MPGA',
        draft: {
            // The corporate sentence the machine proposes, struck out by hand. Change it here.
            text: 'Leveraging AI to unlock human potential at scale.',
            note: 'no. say what you mean',
            show: 'Show the machine’s draft',
            hide: 'Hide the machine’s draft'
        },
        mpgaKicker: 'The weekly newsletter',
        latestEdition: 'Latest edition',
        earlier: 'Earlier editions',
        minutes: (n: number) => `${n} min read`,
        readOn: 'Read on LinkedIn',
        subscribe: 'Subscribe on LinkedIn',
        allEditions: 'All editions',
        whoTitle: 'Who I am',
        fullStory: 'Full story and CV',
        contactTitle: ['Let’s ', 'talk.'],
        contactText: 'Talks, juries, press, MPGA or a project with WYcreative: tell me what you have in mind.',
        contactLink: 'Write to me',
        newWindow: '(opens LinkedIn)'
    },
    pt: {
        aboutPath: '/pt/sobre/',
        writingPath: '/pt/escrita/',
        nav: { writing: 'Escrita', about: 'Sobre', talk: 'Vamos falar', home: 'Nuno Silva, início' },
        latest: 'Última MPGA',
        read: 'Ler',
        skip: 'Saltar para a escrita',
        prologue: [
            {
                year: '1996.',
                lines: [['As marcas ainda gravavam CD-ROMs e a internet tinha o som de um ', { em: 'modem' }, '.']],
                alt: 'Um monitor de tubo pesado numa secretária, um CD-ROM ao lado e as ondas sonoras de um modem.'
            },
            {
                year: '1998.',
                lines: [['Quiosques de informação para a Expo’98, para pessoas que ', { em: 'nunca tinham tocado num ecrã' }, '.']],
                alt: 'Um quiosque de informação alto e uma mão a estender-se para tocar no ecrã pela primeira vez.'
            },
            {
                lines: [['Depois, os ecrãs multiplicaram-se. ', { em: 'Mais depressa do que as organizações à volta deles.' }]],
                alt: 'Ecrãs de todos os tamanhos, de monitores a telemóveis, a encher o quadro.'
            },
            {
                lines: [['Trinta anos depois, os ecrãs estão em todo o lado.'], ['A pergunta não mudou:']],
                alt: 'Uma única gota de tinta, prestes a cair.'
            }
        ] as Caption[],
        question: 'Isto é para quem?',
        readLatest: 'Ler a última MPGA',
        draft: {
            text: 'Alavancar a IA para desbloquear o potencial humano em escala.',
            note: 'não. diz o que queres dizer',
            show: 'Mostrar o rascunho da máquina',
            hide: 'Esconder o rascunho da máquina'
        },
        mpgaKicker: 'A newsletter semanal',
        latestEdition: 'Última edição',
        earlier: 'Edições anteriores',
        minutes: (n: number) => `${n} min de leitura`,
        readOn: 'Ler no LinkedIn',
        subscribe: 'Subscrever no LinkedIn',
        allEditions: 'Todas as edições',
        whoTitle: 'Quem sou',
        fullStory: 'A história completa e o CV',
        contactTitle: ['Vamos ', 'falar.'],
        contactText: 'Palestras, júris, imprensa, a MPGA ou um projeto com a WYcreative: diga-me o que tem em mente.',
        contactLink: 'Escrever-me',
        newWindow: '(abre o LinkedIn)'
    }
} satisfies Record<Lang, unknown>;

export type HomeText = (typeof homeText)['en'];
