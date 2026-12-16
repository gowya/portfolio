// Guide: MVP screens
import type { LocalizedGuide } from '../types'

export const mvpSaasEcrans: LocalizedGuide = {
  fr: {
    slug: 'mvp-saas-ecrans',
    title: 'MVP SaaS : quels écrans concevoir en premier ?',
    description: 'L’ordre dans lequel concevoir les écrans d’un MVP SaaS, avec l’exemple d’un vrai produit testé par une praticienne.',
    intro: 'Commencez par l’écran où votre client obtient ce qu’il est venu chercher. Dessinez ensuite le chemin le plus court pour y arriver. Les réglages et les statistiques viendront après. Voici la méthode, illustrée par Vela, un SaaS de suivi de patients que j’ai conçu et codé seule.',
    sections: [
      {
        title: 'Écrivez le parcours principal en une phrase',
        blocks: [
          { type: 'p', text: 'Avant d’ouvrir Figma ou un outil d’IA, écrivez ce que votre premier client doit réussir. Une personne, une action, un résultat.' },
          { type: 'callout', text: 'Pour Vela : « Une praticienne s’inscrit, ajoute un patient et note sa première consultation. »' },
          { type: 'p', text: 'Cette phrase sert de filtre. Un écran qui n’aide pas à la réaliser peut attendre. Si vous n’arrivez pas à l’écrire, retournez parler à vos futurs clients avant de dessiner.' },
        ],
      },
      {
        title: 'Concevez les écrans dans cet ordre',
        blocks: [
          { type: 'h3', text: '1. L’écran qui apporte la valeur' },
          { type: 'p', text: 'C’est là que votre client passera du temps, et c’est la raison de payer. Dans Vela, c’est la consultation : la praticienne prend ses notes avec la fiche du patient à côté.' },
          { type: 'img', src: '/projects/vela/app-consultation-panel.jpg', caption: 'Vela : la consultation ouverte, avec la fiche patient à côté' },
          { type: 'h3', text: '2. L’écran qui fournit la matière' },
          { type: 'p', text: 'L’écran principal a besoin de données. Pour noter une consultation, il faut d’abord un patient. Demandez uniquement les champs nécessaires à l’étape suivante.' },
          { type: 'h3', text: '3. L’inscription' },
          { type: 'p', text: 'Dessinez-la après les deux premiers écrans. Vous saurez alors quelles informations sont vraiment utiles dès le départ, et lesquelles peuvent être demandées plus tard.' },
          { type: 'h3', text: '4. La première visite, quand tout est vide' },
          { type: 'p', text: 'Un nouveau client arrive sur un produit sans données. Cet écran doit lui indiquer une seule action à faire. On l’oublie facilement, parce que les maquettes sont toujours remplies.' },
          { type: 'h3', text: '5. L’écran du retour' },
          { type: 'p', text: 'Le lendemain, votre client revient. Que doit-il voir en premier ? Dans Vela, le tableau de bord montre les rendez-vous du jour et de la semaine, avec deux actions.' },
          { type: 'img', src: '/projects/vela/app-dashboard.jpg', caption: 'Vela : le tableau de bord, avec les rendez-vous et deux actions' },
        ],
      },
      {
        title: 'Ce qui peut attendre',
        blocks: [
          { type: 'p', text: 'Pour chaque idée, posez la question : sans cet écran, mon client peut-il terminer le parcours principal ? Si oui, notez l’idée et passez à la suite.' },
          {
            type: 'list',
            items: [
              'Les statistiques : elles demandent des données que vos premiers clients n’ont pas encore.',
              'Les réglages avancés : choisissez de bonnes valeurs par défaut.',
              'La recherche : elle devient utile quand les listes s’allongent.',
            ],
          },
          { type: 'p', text: 'La version de Vela testée par une praticienne n’avait pas de recherche de patients. Elle a relevé ce manque, et elle a quand même terminé tout le parcours sans blocage.' },
        ],
      },
      {
        title: 'Posez quelques règles visuelles avant le premier écran',
        blocks: [
          { type: 'p', text: 'Choisissez vos couleurs, vos tailles de texte et vos composants de base dès le départ. Pour Vela, j’ai posé ces règles dans un seul fichier, puis je les ai branchées sur Claude Code. Chaque nouvel écran réutilise les mêmes éléments.' },
          { type: 'p', text: 'C’est encore plus utile si vous construisez avec l’IA. Sans règles, chaque écran généré invente les siennes.' },
        ],
      },
      {
        title: 'Testez le parcours avec une vraie personne',
        blocks: [
          { type: 'p', text: 'Deux tests ont suffi à faire ressortir des problèmes très différents sur Vela.' },
          {
            type: 'list',
            items: [
              'Un test avec un profil technique a éprouvé la solidité du produit. Il a révélé deux bugs critiques, dont une consultation dupliquée à chaque aller-retour.',
              'Une sexologue en début d’activité a suivi le parcours complet. Elle a pointé des détails de métier, comme une liste de spécialités floue.',
            ],
          },
          { type: 'quote', text: 'J’avais peur de ne pas m’y retrouver, mais finalement c’est super clair.', source: 'Astrid Macret, sexologue, test utilisateur de Vela' },
          { type: 'p', text: 'Donnez une tâche à la personne, puis taisez-vous. Les moments où elle hésite vous disent quoi corriger.' },
        ],
      },
      {
        title: 'Vérifiez ce qui peut bloquer le lancement',
        blocks: [
          { type: 'p', text: 'Certaines contraintes pèsent plus lourd que le design. Vela manipule des données de santé, qui demandent un hébergement certifié HDS. Son coût était incompatible avec un abonnement simple. Le MVP a été testé, puis archivé.' },
          { type: 'callout', text: 'Avant de dessiner, listez les règles de votre secteur : données sensibles, paiement, obligations légales. Chiffrez la plus lourde en premier.' },
        ],
      },
    ],
    related: [
      { href: '/projects/vela', label: 'Vela : un SaaS santé conçu et codé seule avec l’IA' },
      { href: '/guides/ameliorer-design-app-lovable', label: 'Guide : améliorer le design d’une app Lovable' },
      { href: '/pricing', label: 'Le design de votre MVP en 3 semaines' },
    ],
  },
  en: {
    slug: 'mvp-saas-ecrans',
    title: 'SaaS MVP: which screens should you design first?',
    description: 'The order in which to design the screens of a SaaS MVP, with the example of a real product tested by a practitioner.',
    intro: 'Start with the screen where your customer gets what they came for. Then draw the shortest path to it. Settings and statistics come later. Here is the method, illustrated by Vela, a patient follow-up SaaS I designed and coded on my own.',
    sections: [
      {
        title: 'Write the main journey in one sentence',
        blocks: [
          { type: 'p', text: 'Before opening Figma or an AI tool, write down what your first customer must achieve. One person, one action, one result.' },
          { type: 'callout', text: 'For Vela: “A practitioner signs up, adds a patient and writes up their first consultation.”' },
          { type: 'p', text: 'That sentence is your filter. A screen that does not help achieve it can wait. If you cannot write it, go back to your future customers before drawing anything.' },
        ],
      },
      {
        title: 'Design the screens in this order',
        blocks: [
          { type: 'h3', text: '1. The screen that delivers the value' },
          { type: 'p', text: 'This is where your customer will spend time, and the reason they pay. In Vela, it is the consultation: the practitioner takes notes with the patient record alongside.' },
          { type: 'img', src: '/projects/vela/app-consultation-panel.jpg', caption: 'Vela: the open consultation, with the patient record alongside' },
          { type: 'h3', text: '2. The screen that provides the material' },
          { type: 'p', text: 'The main screen needs data. To write up a consultation, you first need a patient. Ask only for the fields the next step requires.' },
          { type: 'h3', text: '3. Sign-up' },
          { type: 'p', text: 'Design it after the first two screens. You will then know which details are truly useful from the start, and which can be asked for later.' },
          { type: 'h3', text: '4. The first visit, when everything is empty' },
          { type: 'p', text: 'A new customer lands on a product with no data. This screen must point them to a single action. It is easy to forget, because mockups are always full.' },
          { type: 'h3', text: '5. The return screen' },
          { type: 'p', text: 'The next day, your customer comes back. What should they see first? In Vela, the dashboard shows the appointments of the day and the week, with two actions.' },
          { type: 'img', src: '/projects/vela/app-dashboard.jpg', caption: 'Vela: the dashboard, with appointments and two actions' },
        ],
      },
      {
        title: 'What can wait',
        blocks: [
          { type: 'p', text: 'For each idea, ask: without this screen, can my customer finish the main journey? If so, write the idea down and move on.' },
          {
            type: 'list',
            items: [
              'Statistics: they need data your first customers do not have yet.',
              'Advanced settings: pick good defaults.',
              'Search: it becomes useful when lists grow longer.',
            ],
          },
          { type: 'p', text: 'The version of Vela tested by a practitioner had no patient search. She noticed, and still completed the whole journey without getting stuck.' },
        ],
      },
      {
        title: 'Set a few visual rules before the first screen',
        blocks: [
          { type: 'p', text: 'Choose your colours, text sizes and basic components from the start. For Vela, I set these rules in a single file, then connected them to Claude Code. Every new screen reuses the same elements.' },
          { type: 'p', text: 'This matters even more if you build with AI. Without rules, each generated screen invents its own.' },
        ],
      },
      {
        title: 'Test the journey with a real person',
        blocks: [
          { type: 'p', text: 'Two tests were enough to bring out very different problems in Vela.' },
          {
            type: 'list',
            items: [
              'A test with a technical profile checked how solid the product was. It revealed two critical bugs, including a consultation duplicated on every back-and-forth.',
              'A sexologist starting her practice followed the full journey. She pointed out details of her trade, such as an unclear list of specialities.',
            ],
          },
          { type: 'quote', text: 'I was worried I’d get lost, but in the end it’s super clear.', source: 'Astrid Macret, sexologist, Vela user test' },
          { type: 'p', text: 'Give the person a task, then stay quiet. The moments when they hesitate tell you what to fix.' },
        ],
      },
      {
        title: 'Check what could block the launch',
        blocks: [
          { type: 'p', text: 'Some constraints weigh more than design. Vela handles health data, which in France requires HDS-certified hosting. Its cost did not fit a simple subscription. The MVP was tested, then archived.' },
          { type: 'callout', text: 'Before drawing, list the rules of your sector: sensitive data, payment, legal duties. Price the heaviest one first.' },
        ],
      },
    ],
    related: [
      { href: '/projects/vela', label: 'Vela: a health SaaS designed and coded solo with AI' },
      { href: '/guides/ameliorer-design-app-lovable', label: 'Guide: improving the design of a Lovable app' },
      { href: '/pricing', label: 'The design of your MVP in 3 weeks' },
    ],
  },
}
