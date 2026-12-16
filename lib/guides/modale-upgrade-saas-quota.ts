// Guide: Upgrade modal when a quota is reached
import type { LocalizedGuide } from '../types'

export const modaleUpgradeQuota: LocalizedGuide = {
  fr: {
    slug: 'modale-upgrade-saas-quota',
    title: 'Modale d’upgrade SaaS : que montrer quand un quota est dépassé ?',
    description: 'Quoi écrire et quoi montrer quand un utilisateur atteint la limite de son plan. Exemple réel chez Waalaxy, avec les écrans et les résultats.',
    intro: 'Votre utilisateur vient d’atteindre la limite de son plan. Il veut savoir une chose : est-ce que le plan supérieur règle mon problème ? Répondez-lui sur place, avant de l’envoyer vers vos tarifs. Voici comment, avec les écrans conçus chez Waalaxy.',
    sections: [
      {
        title: 'Pourquoi l’envoyer vers la page de tarifs ne suffit pas',
        blocks: [
          { type: 'p', text: 'Chez Waalaxy, tous les boutons d’upgrade menaient au même endroit, avec le même message. La personne perdait le fil de ce qu’elle faisait et devait trouver seule le plan adapté.' },
        ],
      },
      {
        title: 'Séparez les deux situations',
        blocks: [
          {
            type: 'list',
            items: [
              'Le quota est dépassé : la personne connaît déjà la fonction. Montrez combien elle gagne en volume.',
              'La fonction est bloquée : elle ne l’a pas encore utilisée. Montrez quel plan la débloque.',
            ],
          },
          { type: 'p', text: 'Deux questions différentes demandent deux fenêtres différentes.' },
        ],
      },
      {
        title: 'Ce que la fenêtre doit contenir',
        blocks: [
          { type: 'img', src: '/projects/parcours-upgrade/Capture_decran_2026-05-13_a_18.27.31.png', caption: 'Quota dépassé : à gauche depuis le plan gratuit, à droite depuis le plan Pro' },
          {
            type: 'list',
            items: [
              'Un titre qui nomme le besoin : « Besoin d’accélérer votre prospection avec plus de quotas ? »',
              'Le plan actuel, signalé clairement, pour que la personne se situe.',
              'La nouvelle limite, mise en valeur dans la liste.',
              'Le prix, visible tout de suite.',
              'Un bouton qui dit où il mène : « Passer au plan Avancé ».',
              'Un lien vers le détail des plans, pour ceux qui veulent tout comparer.',
            ],
          },
          { type: 'p', text: 'Montrez seulement les plans utiles. Une personne déjà sur le plan Pro n’a plus besoin de voir le plan gratuit.' },
        ],
      },
      {
        title: 'Quand une fonction est bloquée',
        blocks: [
          { type: 'p', text: 'La structure reste la même. Le titre parle de débloquer, et la fonction demandée ressort dans chaque plan qui la contient.' },
          { type: 'img', src: '/projects/parcours-upgrade/image.png', caption: 'Fonction bloquée : l’import automatique ressort dans les plans qui le contiennent' },
        ],
      },
      {
        title: 'Ne perdez pas la personne au paiement',
        blocks: [
          { type: 'p', text: 'Le panier imposait le plan annuel par défaut. La nouvelle version laisse choisir la durée, le nombre de membres et les options. Le récapitulatif explique aussi le prorata : le temps déjà payé, et le montant dû aujourd’hui.' },
          {
            type: 'grid',
            images: [
              { src: '/projects/parcours-upgrade/image-1.png', caption: 'Le récapitulatif avant' },
              { src: '/projects/parcours-upgrade/image-2.png', caption: 'Le récapitulatif après' },
            ],
          },
        ],
      },
      {
        title: 'Les résultats, et comment les lire',
        blocks: [
          { type: 'p', text: 'Nous avons suivi trois étapes pendant trois mois : le clic, l’ouverture de la fenêtre, puis l’upgrade.' },
          {
            type: 'list',
            items: [
              'Depuis les boutons adaptés à la situation : 9,08 % vont jusqu’à l’upgrade.',
              'Depuis les paywalls classiques : 7,32 %.',
            ],
          },
          { type: 'p', text: 'Ces chiffres comparent deux points d’entrée sur la même période. Ils ne mesurent pas un avant et un après. Pour votre produit, suivez les mêmes étapes et comparez vos propres entrées.' },
        ],
      },
      {
        title: 'À vérifier sur votre produit',
        blocks: [
          {
            type: 'list',
            items: [
              'Le message change-t-il selon la limite atteinte ?',
              'La personne voit-elle son plan actuel ?',
              'Sait-elle combien elle gagne, avec un nombre ?',
              'Peut-elle fermer la fenêtre et reprendre ce qu’elle faisait ?',
              'Le montant à payer aujourd’hui est-il expliqué ?',
            ],
          },
        ],
      },
    ],
    related: [
      { href: '/projects/parcours-upgrade', label: 'L’étude de cas complète chez Waalaxy' },
      { href: '/projects/trial-by-card', label: 'Essai gratuit avec ou sans carte bancaire : le test A/B' },
      { href: '/pricing', label: 'Le Diagnostic : une semaine sur votre parcours principal' },
    ],
  },
  en: {
    slug: 'modale-upgrade-saas-quota',
    title: 'SaaS upgrade modal: what to show when a quota is reached',
    description: 'What to write and show when a user reaches the limit of their plan. A real example at Waalaxy, with screens and results.',
    intro: 'Your user has just reached the limit of their plan. They want to know one thing: does the higher plan solve my problem? Answer on the spot, before sending them to your pricing page. Here is how, with the screens designed at Waalaxy.',
    sections: [
      {
        title: 'Why sending them to the pricing page is not enough',
        blocks: [
          { type: 'p', text: 'At Waalaxy, every upgrade button led to the same place, with the same message. People lost track of what they were doing and had to find the right plan alone.' },
        ],
      },
      {
        title: 'Separate the two situations',
        blocks: [
          {
            type: 'list',
            items: [
              'The quota is reached: the person already knows the feature. Show how much volume they gain.',
              'The feature is locked: they have not used it yet. Show which plan unlocks it.',
            ],
          },
          { type: 'p', text: 'Two different questions call for two different modals.' },
        ],
      },
      {
        title: 'What the modal should contain',
        blocks: [
          { type: 'img', src: '/projects/parcours-upgrade/Capture_decran_2026-05-13_a_18.27.31.png', caption: 'Quota reached: from the free plan on the left, from the Pro plan on the right' },
          {
            type: 'list',
            items: [
              'A title that names the need: “Need to speed up your prospecting with more quotas?”',
              'The current plan, clearly marked, so people know where they stand.',
              'The new limit, highlighted in the list.',
              'The price, visible right away.',
              'A button that says where it leads: “Switch to the Advanced plan”.',
              'A link to the full plans, for those who want to compare everything.',
            ],
          },
          { type: 'p', text: 'Show only the useful plans. Someone already on the Pro plan no longer needs to see the free one.' },
        ],
      },
      {
        title: 'When a feature is locked',
        blocks: [
          { type: 'p', text: 'The structure stays the same. The title talks about unlocking, and the requested feature stands out in every plan that includes it.' },
          { type: 'img', src: '/projects/parcours-upgrade/image.png', caption: 'Feature locked: auto-import stands out in the plans that include it' },
        ],
      },
      {
        title: 'Do not lose people at payment',
        blocks: [
          { type: 'p', text: 'The cart imposed the yearly plan by default. The new version lets people choose the period, the number of members and the add-ons. The summary also explains proration: the time already paid for, and the amount due today.' },
          {
            type: 'grid',
            images: [
              { src: '/projects/parcours-upgrade/image-1.png', caption: 'The summary before' },
              { src: '/projects/parcours-upgrade/image-2.png', caption: 'The summary after' },
            ],
          },
        ],
      },
      {
        title: 'The results, and how to read them',
        blocks: [
          { type: 'p', text: 'We followed three steps over three months: the click, the modal opening, then the upgrade.' },
          {
            type: 'list',
            items: [
              'From the buttons adapted to the situation: 9.08% go all the way to the upgrade.',
              'From the classic paywalls: 7.32%.',
            ],
          },
          { type: 'p', text: 'These figures compare two entry points over the same period. They do not measure a before and after. For your product, follow the same steps and compare your own entry points.' },
        ],
      },
      {
        title: 'What to check in your product',
        blocks: [
          {
            type: 'list',
            items: [
              'Does the message change with the limit reached?',
              'Can people see their current plan?',
              'Do they know how much they gain, with a number?',
              'Can they close the modal and get back to what they were doing?',
              'Is the amount due today explained?',
            ],
          },
        ],
      },
    ],
    related: [
      { href: '/projects/parcours-upgrade', label: 'The full case study at Waalaxy' },
      { href: '/projects/trial-by-card', label: 'Free trial with or without a card: the A/B test' },
      { href: '/pricing', label: 'The Diagnostic: one week on your main journey' },
    ],
  },
}
