// Offers, prices and FAQ of the pricing page. Kept out of i18n.ts, a client module, so the
// structured data built on the server reads the same prices as the page.

export const PRICING_FR = {
  label: 'Tarifs',
  title: 'Une Product Designer pour créer ou améliorer votre SaaS',
  subtitle: 'Je conçois vos parcours clés avec vous et vos devs, du problème de vos utilisateurs jusqu’à la mise en ligne.',
  steps: [
    { icon: 'search', title: 'On part du problème', detail: 'vos utilisateurs, vos données, vos demandes au support' },
    { icon: 'layout', title: 'Je conçois avec votre équipe', detail: 'parcours, maquettes et prototypes à tester' },
    { icon: 'team', title: 'Je suis là jusqu’à la mise en ligne', detail: 'avec vos devs, et dans votre code si ça vous aide' },
  ],
  startLabel: 'Pour démarrer',
  starters: [
    {
      name: 'Design de votre MVP',
      badge: 'vous partez de zéro',
      featured: false,
      price: '2 199 €',
      meta: '3 semaines',
      listLabel: 'Pour créer votre SaaS :',
      deliverables: [
        'votre parcours principal, avec 3 fonctionnalités maximum',
        'les écrans clés et un prototype cliquable',
        'les bases de votre design system',
        'des maquettes prêtes à développer',
      ],
      note: 'sans engagement',
    },
    {
      name: 'Diagnostic',
      fixedPrice: true,
      badge: 'votre SaaS est déjà en ligne',
      featured: false,
      price: '890 €',
      meta: '1 semaine',
      listLabel: 'Pour savoir par où commencer :',
      deliverables: [
        'l’audit de votre parcours principal',
        'vos priorités classées',
        'votre écran le plus critique repensé, avec un prototype',
      ],
      note: 'déduit du 1er mois',
    },
  ],
  monthlyLabel: 'Pour avancer chaque mois',
  from: 'dès',
  perMonth: '/mois',
  plans: [
    {
      name: 'Designer embarquée',
      badge: 'Recommandée',
      featured: true,
      price: '3 590 €',
      meta: '2 à 3 jours par semaine',
      listLabel: 'En 2 mois :',
      deliverables: [
        'vos parcours clés conçus ou repensés, un par un',
        'des prototypes, puis un suivi avec vos devs jusqu’à la mise en ligne',
        'l’interface livrée dans votre code, si ça vous aide',
        'les bases de votre design system',
      ],
    },
    {
      name: 'Partenaire',
      badge: 'un seul client à la fois',
      featured: false,
      price: '5 390 €',
      meta: '3 à 4 jours par semaine',
      listLabel: 'Tout Designer embarquée, plus :',
      deliverables: [
        'vos données analysées pour prioriser',
        'un plan de tracking prêt pour votre dev',
        "des cycles d'itération courts",
        'des règles de design et workflows IA pour avancer sans moi',
      ],
    },
  ],
  billing: 'Offres au mois : facturation en début de mois, engagement de 2 mois, puis mois par mois avec un mois de préavis.',
  vat: 'TVA non applicable, art. 293 B du CGI',
  optionsLabel: 'Options',
  options: [
    { icon: 'sparkles', name: 'Règles de design pour vos outils IA', price: '900 €', includedIn: 'inclus dans Partenaire' },
    { icon: 'layout', name: 'Landing page designée et codée', price: 'dès 890 €', includedIn: '' },
    { icon: 'chart', name: 'Plan de tracking', price: '450 €', includedIn: 'inclus dans Partenaire' },
    { icon: 'route', name: 'Parcours supplémentaire audité', price: '225 €', includedIn: '' },
  ],
  faqLabel: 'Questions fréquentes',
  faq: [
    {
      question: 'Vous partez de zéro ou d’un produit existant ?',
      answer: 'Les deux. Pour créer un SaaS, je conçois votre MVP en 3 semaines : on part du problème de vos futurs utilisateurs et on garde 3 fonctionnalités maximum. Pour améliorer un produit déjà en ligne, je commence par le Diagnostic. On garde ce qui marche et on change ce qui bloque.',
    },
    {
      question: 'Le développement du MVP est-il compris ?',
      answer: 'Non, cette offre couvre le design. Vous repartez avec des maquettes et un prototype prêts à développer par vos devs ou votre prestataire. Si vous voulez que je reste pendant le développement, on peut continuer au mois.',
    },
    {
      question: 'Pourquoi commencer par le Diagnostic ?',
      answer: 'Pour savoir par où commencer avant de s’engager au mois. Les 890 € sont déduits du premier mois.',
    },
    {
      question: 'Comment vous travaillez avec nos devs ?',
      answer: 'Je conçois avec eux dès le départ, pour que chaque écran soit réaliste à développer. Je réponds à leurs questions pendant le développement et je vérifie le résultat avant la mise en ligne.',
    },
    {
      question: 'Vous livrez quoi, concrètement ?',
      answer: 'Des parcours prêts à développer : maquettes Figma ou prototypes, selon ce qui aide le plus votre équipe. Si ça vous fait gagner du temps, je peux aussi livrer l’interface dans votre code.',
    },
    {
      question: 'Comment ça se passe si vous intervenez dans notre code ?',
      answer: 'Je m’adapte à votre front web : React, Next.js, Vue ou autre. Vos devs relisent chaque modification sur GitHub, et rien n’est mis en ligne sans leur accord. S’ils manquent de temps, je livre des prototypes codés, prêts à intégrer plus tard.',
    },
    {
      question: 'Comment vous mesurez le succès ?',
      answer: 'Avant de concevoir, on fixe ensemble le chiffre que le parcours doit faire bouger : conversion, activation ou demandes au support. Après la mise en ligne, on regarde s’il a bougé. Mes études de cas montrent les résultats obtenus.',
    },
    {
      question: 'Comment on se parle au quotidien ?',
      answer: 'Sur Slack ou en Meet, les jours où je suis avec vous. Je travaille dans vos outils : Figma, Linear, Jira ou ClickUp.',
    },
    {
      question: 'Et la confidentialité ?',
      answer: 'Je signe un NDA si vous le souhaitez, et je n’ai accès qu’aux outils nécessaires à la mission.',
    },
    {
      question: 'Et après les 2 mois ?',
      answer: 'Au bout de 2 mois, vos parcours clés sont conçus et suivis avec vos devs, et votre design system a ses bases. Ensuite, on continue au mois, sans nouvel engagement. Pour arrêter, prévenez-moi un mois à l’avance : ce dernier mois reste travaillé et facturé normalement, puis la mission s’arrête.',
    },
  ],
}

export const PRICING_EN: typeof PRICING_FR = {
  label: 'Pricing',
  title: 'A Product Designer to build or improve your SaaS',
  subtitle: 'I design your key user journeys with you and your devs, from your users’ problem to launch.',
  steps: [
    { icon: 'search', title: 'We start from the problem', detail: 'your users, your data, your support requests' },
    { icon: 'layout', title: 'I design with your team', detail: 'journeys, mockups and prototypes to test' },
    { icon: 'team', title: 'I stay until it goes live', detail: 'with your devs, and in your code if it helps' },
  ],
  startLabel: 'To get started',
  starters: [
    {
      name: 'MVP design',
      badge: 'you start from scratch',
      featured: false,
      price: '€2,199',
      meta: '3 weeks',
      listLabel: 'To build your SaaS:',
      deliverables: [
        'your main user journey, with up to 3 features',
        'the key screens and a clickable prototype',
        'the foundations of your design system',
        'mockups ready to build',
      ],
      note: 'no commitment',
    },
    {
      name: 'Diagnostic',
      fixedPrice: true,
      badge: 'your SaaS is already live',
      featured: false,
      price: '€890',
      meta: '1 week',
      listLabel: 'To know where to start:',
      deliverables: [
        'an audit of your main user journey',
        'your priorities ranked',
        'your most critical screen redesigned, with a prototype',
      ],
      note: 'deducted from your 1st month',
    },
  ],
  monthlyLabel: 'To move forward every month',
  from: 'from',
  perMonth: '/month',
  plans: [
    {
      name: 'Embedded designer',
      badge: 'Recommended',
      featured: true,
      price: '€3,590',
      meta: '2 to 3 days a week',
      listLabel: 'In 2 months:',
      deliverables: [
        'your key user journeys designed or redesigned, one by one',
        'prototypes, then follow-up with your devs until launch',
        'the interface shipped in your code, if it helps',
        'the foundations of your design system',
      ],
    },
    {
      name: 'Partner',
      badge: 'one client at a time',
      featured: false,
      price: '€5,390',
      meta: '3 to 4 days a week',
      listLabel: 'Everything in Embedded designer, plus:',
      deliverables: [
        'your data analysed to set priorities',
        'a measurement plan ready for your dev',
        'short iteration cycles',
        'design rules and AI workflows to keep moving without me',
      ],
    },
  ],
  billing: 'Monthly plans: billed at the start of each month, 2-month commitment, then month to month with one month’s notice.',
  vat: 'VAT not applicable, art. 293 B of the French Tax Code',
  optionsLabel: 'Add-ons',
  options: [
    { icon: 'sparkles', name: 'Design rules for your AI tools', price: '€900', includedIn: 'included in Partner' },
    { icon: 'layout', name: 'Landing page, designed and coded', price: 'from €890', includedIn: '' },
    { icon: 'chart', name: 'Measurement plan', price: '€450', includedIn: 'included in Partner' },
    { icon: 'route', name: 'Extra user journey audit', price: '€225', includedIn: '' },
  ],
  faqLabel: 'FAQ',
  faq: [
    {
      question: 'Do you start from scratch or from an existing product?',
      answer: 'Both. To build a SaaS, I design your MVP in 3 weeks: we start from the problem your future users have and keep up to 3 features. To improve a product already live, I start with the Diagnostic. We keep what works and change what blocks.',
    },
    {
      question: 'Is development of the MVP included?',
      answer: 'No, this offer covers the design. You leave with mockups and a prototype ready to be built by your devs or your contractor. If you want me to stay during development, we can continue monthly.',
    },
    {
      question: 'Why start with the Diagnostic?',
      answer: 'To know where to start before committing monthly. The €890 is deducted from your first month.',
    },
    {
      question: 'How do you work with our devs?',
      answer: 'I design with them from the start, so every screen is realistic to build. I answer their questions during development and check the result before it goes live.',
    },
    {
      question: 'What do you deliver, exactly?',
      answer: 'Journeys ready to build: Figma mockups or prototypes, whichever helps your team most. If it saves you time, I can also ship the interface in your code.',
    },
    {
      question: 'How does it work if you step into our code?',
      answer: 'I adapt to your web front end: React, Next.js, Vue or something else. Your devs review every change on GitHub, and nothing goes live without their approval. If they are short on time, I deliver coded prototypes, ready to integrate later.',
    },
    {
      question: 'How do you measure success?',
      answer: 'Before designing, we agree on the number the journey should move: conversion, activation or support requests. After launch, we check whether it moved. My case studies show the results.',
    },
    {
      question: 'How do we stay in touch day to day?',
      answer: 'On Slack or Meet, on the days I work with you. I work in your tools: Figma, Linear, Jira or ClickUp.',
    },
    {
      question: 'What about confidentiality?',
      answer: 'I sign an NDA if you want one, and I only access the tools the work needs.',
    },
    {
      question: 'What happens after 2 months?',
      answer: 'After 2 months, your key user journeys are designed and followed through with your devs, and your design system has its foundations. Then we keep going month to month, with no new commitment. To stop, give me one month’s notice: that last month is worked and billed as usual, then the engagement ends.',
    },
  ],
}
