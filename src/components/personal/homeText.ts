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
        newWindow: '(opens LinkedIn)',
        about: {
            title: 'About',
            description: 'Thirty years building digital, 22 of them running Wiz Interactive. Work, talks, path, recognition and how to reach me.',
            // The numbers that used to be counters, told as a sentence.
            numbers: 'Along the way: more than 100 clients, more than 75 national and international awards, and Digital Agency of the Year twice.',
            // What used to be "What I bring", in one sentence.
            bring: 'What I bring: client and stakeholder management, from day-to-day delivery to C-level conversations; digital strategy, from roadmap to execution; operational leadership (P&L, team building, process); and technology chosen for ROI, not hype.',
            recognitionEducation: 'Recognition and education',
            recognition: 'Recognition',
            award: 'Award',
            latestFrom: 'Latest from MPGA',
            portrait: 'Portrait of Nuno Silva'
        }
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
        newWindow: '(abre o LinkedIn)',
        about: {
            title: 'Sobre',
            description: 'Trinta anos a construir digital, 22 deles à frente da Wiz Interactive. Trabalho, palestras, percurso, reconhecimento e como falar comigo.',
            numbers: 'Pelo caminho: mais de 100 clientes, mais de 75 prémios nacionais e internacionais e duas vezes Agência Digital do Ano.',
            bring: 'O que trago: gestão de clientes e stakeholders, da entrega do dia a dia às conversas com a administração; estratégia digital, do roadmap à execução; liderança operacional (P&L, construção de equipas, processos); e tecnologia escolhida pelo retorno, não pela moda.',
            recognitionEducation: 'Reconhecimento e formação',
            recognition: 'Reconhecimento',
            award: 'Prémio',
            latestFrom: 'Últimas da MPGA',
            portrait: 'Retrato de Nuno Silva'
        }
    }
} satisfies Record<Lang, unknown>;

export type HomeText = (typeof homeText)['en'];
