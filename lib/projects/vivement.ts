// Vivement : le produit est un prototype. Invités, agence et tarifs des captures sont fictifs.
import type { LocalizedProject } from '../types'

export const vivement: LocalizedProject = {
  fr: {
    id: '11',
    slug: 'vivement',
    title: 'Vivement : chacun crée le site de son événement',
    seoTitle: "Créer un site d'invitation personnalisable : étude de cas",
    tagline: 'Un outil open source pour ceux qui codent, un SaaS pour tous les autres',
    description:
      "Organiser une fête, c'est courir après les réponses. J'ai d'abord publié un outil open source pour ceux qui codent, puis conçu Vivement, un SaaS pour tous les autres : on choisit l'événement et le style, l'invitation se compose en direct, et les invités répondent en ligne.",
    coverImage: '/projects/vivement/cover.webp',
    tags: ['Side project'],
    caseStudyUrl: 'https://vivement.vercel.app',
    featured: false,
    role: 'Product Designer · design & code',
    company: 'Projet perso : open source et SaaS',
    period: 'Oct. à déc. 2026',
    status: 'Prototype interactif en ligne',
    decisions: [
      {
        title: "Partir de l'événement",
        text: "Un seul choix règle le ton, le programme, le décor et les rubriques de départ. On corrige une invitation déjà prête.",
      },
      {
        title: 'Un style libre et cadré',
        text: "Décors, couleurs, écritures et dessins se mélangent. Ils sont conçus pour aller ensemble, sans compétence en design.",
      },
      {
        title: 'Des rubriques à la carte',
        text: "Chambres pour un mariage, « qui ramène quoi » pour un anniversaire. Chacun active seulement ce qui lui sert.",
      },
    ],
    intro:
      "Chaque fête pose le même problème : savoir qui vient, relancer, répartir ce que chacun ramène. J'y ai répondu en deux temps. D'abord RSVP Party, un outil open source pour ceux qui savent coder. Puis Vivement, un SaaS pour tous les autres : on répond à quelques questions, on choisit une ambiance et on voit son site se composer.",
    sections: [
      {
        title: 'Le besoin : inviter sans courir après les réponses',
        blocks: [
          {
            type: 'p',
            text: "Un anniversaire, un mariage, une soirée d'équipe : le besoin revient à chaque fête. L'invitation part dans un groupe WhatsApp, les réponses se perdent entre deux 👍, et l'organisateur remonte le fil pour compter.",
          },
          {
            type: 'p',
            text: "J'ai testé une première réponse sur une vraie fête, les 18 ans d'une proche : un site où l'on répond, où l'on voit qui vient et qui ramène quoi. Avec une envie en plus, que l'invitation soit le premier moment de la fête.",
          },
          {
            type: 'quote',
            text: "Si l'invitation c'est ça, ça va être quoi le jour J ?",
          },
          {
            type: 'p',
            text: "Le lien circule sur WhatsApp, donc tout est pensé pour le pouce. Le ciel passe du jour à la nuit au fil du scroll, la boule disco en 3D suit l'inclinaison du téléphone, et un tap sur un cocktail ouvre une carte du bar cachée.",
          },
          {
            type: 'video',
            src: '/projects/vivement/anniversaire-scroll.mp4',
            poster: '/projects/vivement/anniversaire-scroll-poster.webp',
            autoplay: true,
            caption: 'Les 30 ans de Camille, une fête fictive : le ciel raconte la soirée, du plein jour à la nuit étoilée',
          },
          {
            type: 'img',
            src: '/projects/vivement/anniversaire-bar.webp',
            caption: 'La surprise cachée : la carte du bar et ses 20 cocktails dessinés',
          },
          {
            type: 'p',
            text: "Répondre prend 10 secondes : un prénom, un tap, des confettis. L'invité voit ensuite qui vient, choisit ce qu'il ramène et ajoute ses sons à la playlist.",
          },
          {
            type: 'img',
            src: '/projects/vivement/anniversaire-telephones.webp',
            caption: "Côté invités : le premier écran, la liste des présents, qui ramène quoi et la playlist",
          },
          {
            type: 'p',
            text: "Celui qui organise retrouve tout sur une seule page, protégée par un mot de passe : les oui, les peut-être et les non, la liste des courses avec une limite par chose, et qui a proposé quel son.",
          },
          {
            type: 'img',
            src: '/projects/vivement/anniversaire-admin.webp',
            caption: "Côté organisateur : les réponses, qui ramène quoi et la playlist",
          },
        ],
      },
      {
        title: "RSVP Party : l'outil open source",
        blocks: [
          {
            type: 'p',
            text: "Ce site pouvait servir à d'autres. J'en ai fait un modèle open source, RSVP Party : un fichier règle la date, le lieu, les rubriques et les textes, un thème règle les couleurs, les polices, l'animation et le ton. Le code est gratuit, chacun peut le copier et mettre sa fête en ligne.",
          },
          {
            type: 'p',
            text: "La vraie fête a servi de test : j'ai retiré les effets qui déroutaient quand ils ne marchaient pas du premier coup. Le reste tient à des choix qu'on ne voit pas.",
          },
          {
            type: 'list',
            items: [
              "Vie privée : l'adresse s'affiche après un oui ou un peut-être. La playlist reste anonyme pour les invités.",
              "Légèreté : les polices passent de 221 à 99 ko, et la boule en 3D est calculée seulement quand elle est à l'écran.",
              "Accessibilité : les animations s'arrêtent avec « réduire les animations », et la boule a une version simple pour les appareils sans 3D.",
              "Démo sans risque : chaque visiteur essaie tout sans voir ce que tapent les autres, et ses ajouts s'effacent au bout de deux jours.",
            ],
          },
          {
            type: 'link',
            href: 'https://rsvp-party-demo.vercel.app',
            label: "Essayer l'invitation de Camille",
          },
          {
            type: 'link',
            href: 'https://github.com/gowya/rsvp-party',
            label: 'Voir le code sur GitHub',
          },
        ],
      },
      {
        title: 'Le frein : il fallait savoir coder',
        blocks: [
          {
            type: 'p',
            text: "Régler un fichier, créer une base de données, mettre le site en ligne : RSVP Party s'adresse à ceux qui codent. Les autres s'arrêtent là. Pour un mariage, j'ai donc envoyé un questionnaire au couple, puis j'ai reporté les réponses dans le fichier de réglages.",
          },
          {
            type: 'callout',
            text: "Ce questionnaire contenait déjà le SaaS. Si les réponses règlent directement le site, la personne qui organise n'a plus besoin de moi, ni de code.",
          },
          {
            type: 'p',
            text: "Le même besoin a maintenant deux réponses :",
          },
          {
            type: 'list',
            items: [
              "RSVP Party, open source et gratuit : on installe, on règle et on héberge soi-même.",
              "Vivement, le SaaS : rien à installer, cinq types d'événements, des styles et des rubriques au choix. Le modèle économique que j'ai imaginé : 49 € en une fois pour une fête, un abonnement à partir de 39 € par mois pour les agences.",
            ],
          },
          {
            type: 'p',
            text: "Restait à décider quoi demander, dans quel ordre, et quoi préparer d'avance. La création tient en trois étapes, avec l'invitation toujours visible à côté. Elle commence dès la page d'accueil, sans compte à créer.",
          },
        ],
      },
      {
        title: "Étape 1 : l'événement",
        blocks: [
          {
            type: 'p',
            text: "On choisit ce qu'on fête, puis on donne un prénom, une date et un lieu. Les questions s'adaptent : deux prénoms pour un mariage, un âge pour un anniversaire, le nom de l'équipe pour une soirée d'entreprise.",
          },
          {
            type: 'img',
            src: '/projects/vivement/etape-evenement.webp',
            caption: "Les questions à gauche, l'invitation qui se met à jour à droite",
          },
          {
            type: 'p',
            text: "Ce premier choix prépare tout le reste : le tutoiement ou le vouvoiement, un exemple de programme, un décor et les rubriques les plus utiles. Personne ne commence devant une page vide.",
          },
          {
            type: 'video',
            src: '/projects/vivement/hero-maries.mp4',
            poster: '/projects/vivement/hero-maries-poster.webp',
            autoplay: true,
            caption: "L'invitation du mariage : les mariés dansent sur leur boîte à musique",
          },
          {
            type: 'img',
            src: '/projects/vivement/evenements.webp',
            caption: "Cinq points de départ : anniversaire, mariage, baptême, EVJF et soirée d'équipe",
          },
        ],
      },
      {
        title: 'Étape 2 : le style',
        blocks: [
          {
            type: 'p',
            text: "La direction artistique se règle en quatre choix : le décor, les couleurs, l'écriture et le dessin. Il y a 26 dessins, et chaque événement montre d'abord les cinq qui lui vont le mieux.",
          },
          {
            type: 'img',
            src: '/projects/vivement/etape-style.webp',
            caption: "Des choix qui se voient : chaque option montre ce qu'elle donne",
          },
          {
            type: 'p',
            text: "Les cinq décors acceptent toutes les palettes, toutes les écritures et tous les dessins. On peut aussi partir de sa propre couleur : le produit en tire une palette complète, et le texte des boutons passe en clair ou en foncé selon le contraste.",
          },
          {
            type: 'img',
            src: '/projects/vivement/styles.webp',
            caption: 'Le même mariage, avec les mêmes informations, dans cinq styles',
          },
        ],
      },
      {
        title: 'Étape 3 : les rubriques',
        blocks: [
          {
            type: 'p',
            text: "La base suffit pour inviter : les réponses, les régimes, le programme, le compte à rebours et l'adresse protégée. Huit rubriques s'ajoutent selon la fête. Chacune apparaît aussitôt dans l'aperçu, et le prix suit.",
          },
          {
            type: 'img',
            src: '/projects/vivement/etape-rubriques.webp',
            caption: 'Pour un mariage, les chambres et le menu secret sont déjà activés. Les prix sont des exemples',
          },
          {
            type: 'p',
            text: "Un lien garde tous les réglages. On peut l'envoyer à l'autre moitié du couple ou aux amis qui organisent, pour décider à plusieurs.",
          },
        ],
      },
      {
        title: 'Une fois le lien envoyé',
        blocks: [
          {
            type: 'p',
            text: "Les invités ouvrent le site sur leur téléphone. Une personne peut répondre pour tout son foyer, dire ce qu'elle ramène, retrouver sa chambre et vérifier l'heure du dîner. L'adresse exacte s'affiche après un oui.",
          },
          {
            type: 'img',
            src: '/projects/vivement/telephones.webp',
            caption: 'Côté invités : répondre en famille, choisir quoi ramener, trouver sa chambre, suivre le programme',
          },
          {
            type: 'p',
            text: "De l'autre côté, l'organisateur voit qui vient, qui relancer, et le total des régimes pour le traiteur.",
          },
          {
            type: 'img',
            src: '/projects/vivement/invites.webp',
            caption: 'Côté organisateur : les réponses par foyer et le compte pour le traiteur',
          },
          {
            type: 'h3',
            text: "Pour ceux qui organisent souvent",
          },
          {
            type: 'p',
            text: "Les wedding planners et les agences créent un site par client, dans son style et sous leur propre nom. Un tableau réunit tous leurs événements, avec la prochaine chose à faire pour chacun.",
          },
          {
            type: 'img',
            src: '/projects/vivement/agence.webp',
            caption: "Le tableau d'une agence fictive",
          },
        ],
      },
      {
        title: 'Où en est le produit',
        blocks: [
          {
            type: 'list',
            items: [
              "RSVP Party : le code est public, prêt à copier et à mettre en ligne.",
              "Vivement, à essayer en ligne : la création en trois étapes, avec l'aperçu en direct et le lien de partage.",
              "À essayer aussi : une vraie invitation, celle d'une fête fictive, côté invité et côté organisateur.",
              'Déjà codé pour les deux premières fêtes : les réponses, les régimes, les chambres et « qui ramène quoi ».',
              "À construire pour lancer le SaaS : la publication du site à la fin de la création, le paiement et l'espace agence.",
              "À imaginer ensuite : un sondage de dates pour un EVJF, des pronostics pour une naissance, « trouve ta table » pour un mariage et des indices à débloquer avant le jour J.",
            ],
          },
          {
            type: 'link',
            href: 'https://vivement.vercel.app/#atelier',
            label: 'Créer une invitation',
          },
          {
            type: 'link',
            href: 'https://vivement.vercel.app/#demo',
            label: 'Répondre comme un invité',
          },
        ],
      },
    ],
    learnings:
      "Rendre un produit personnalisable, c'est surtout choisir ce qu'on décide à la place des gens. Trop de réglages, et ils se retrouvent à faire mon métier. Trop peu, et toutes les fêtes se ressemblent. Un bon point de départ par événement, puis des options conçues pour aller ensemble : chacun peut s'amuser avec le style sans abîmer son invitation.",
  },

  en: {
    id: '11',
    slug: 'vivement',
    title: 'Vivement: create the site for your own event',
    tagline: 'An open source tool for people who code, a SaaS for everyone else',
    description:
      'Hosting a party means chasing replies. I first released an open source tool for people who code, then designed Vivement, a SaaS for everyone else: choose the event and the style, the invitation builds itself live, and guests reply online.',
    coverImage: '/projects/vivement/cover.webp',
    tags: ['Side project'],
    caseStudyUrl: 'https://vivement.vercel.app',
    featured: false,
    role: 'Product Designer · design & code',
    company: 'Personal project: open source and SaaS',
    period: 'Oct to Dec 2026',
    status: 'Interactive prototype live (in French)',
    decisions: [
      {
        title: 'Starting from the event',
        text: 'A single choice sets the tone, the schedule, the scenery and the first sections. You edit an invitation that is already there.',
      },
      {
        title: 'Free style, within a frame',
        text: 'Scenery, colours, lettering and drawings can be mixed. They are designed to work together, with no design skills needed.',
      },
      {
        title: 'Sections à la carte',
        text: 'Rooms for a wedding, "who brings what" for a birthday. Everyone switches on only what they need.',
      },
    ],
    intro:
      'Every party comes with the same problem: knowing who is coming, chasing replies, sharing out who brings what. I answered it in two stages. First RSVP Party, an open source tool for people who can code. Then Vivement (French for "can\'t wait"), a SaaS for everyone else: you answer a few questions, pick a mood and watch your site come together.',
    sections: [
      {
        title: 'The need: inviting people without chasing replies',
        blocks: [
          {
            type: 'p',
            text: 'A birthday, a wedding, a team party: the need comes back with every event. The invitation goes out in a WhatsApp group, replies get lost between two 👍, and the host scrolls back to count.',
          },
          {
            type: 'p',
            text: 'I tested a first answer on a real party, a relative\'s 18th birthday: a site where you reply, see who is coming and who brings what. With one more wish, that the invitation would be the first moment of the party.',
          },
          {
            type: 'quote',
            text: 'If this is the invitation, what will the party be like?',
          },
          {
            type: 'p',
            text: 'The link travels over WhatsApp, so everything is designed for the thumb. The sky goes from day to night as you scroll, the 3D disco ball follows the tilt of the phone, and tapping a cocktail opens a hidden bar menu.',
          },
          {
            type: 'video',
            src: '/projects/vivement/anniversaire-scroll.mp4',
            poster: '/projects/vivement/anniversaire-scroll-poster.webp',
            autoplay: true,
            caption: "Camille's 30th, a fictional party: the sky tells the story of the evening, from daylight to a starry night",
          },
          {
            type: 'img',
            src: '/projects/vivement/anniversaire-bar.webp',
            caption: 'The hidden surprise: the bar menu and its 20 drawn cocktails',
          },
          {
            type: 'p',
            text: 'Replying takes 10 seconds: a first name, a tap, confetti. Guests then see who is coming, choose what to bring and add their tracks to the playlist.',
          },
          {
            type: 'img',
            src: '/projects/vivement/anniversaire-telephones.webp',
            caption: 'For guests: the first screen, the guest list, who brings what and the playlist',
          },
          {
            type: 'p',
            text: 'The host finds everything on a single page, behind a password: the yes, maybe and no replies, the shopping list with a cap per item, and who suggested which track.',
          },
          {
            type: 'img',
            src: '/projects/vivement/anniversaire-admin.webp',
            caption: 'For the host: replies, who brings what and the playlist',
          },
        ],
      },
      {
        title: 'RSVP Party: the open source tool',
        blocks: [
          {
            type: 'p',
            text: 'This site could be useful to others. I turned it into an open source template, RSVP Party: one file sets the date, the venue, the sections and the copy, and a theme sets the colours, the fonts, the animation and the tone. The code is free, anyone can copy it and put their party online.',
          },
          {
            type: 'p',
            text: 'The real party was the test: I removed the effects that confused people when they did not work the first time. The rest comes down to choices you do not see.',
          },
          {
            type: 'list',
            items: [
              'Privacy: the address appears after a yes or a maybe. The playlist stays anonymous for guests.',
              'Weight: fonts went from 221 to 99 KB, and the 3D ball is rendered only when it is on screen.',
              'Accessibility: animations stop with "reduce motion", and the ball has a simple version for devices without 3D.',
              'A risk-free demo: every visitor can try everything without seeing what others type, and their additions are wiped after two days.',
            ],
          },
          {
            type: 'link',
            href: 'https://rsvp-party-demo.vercel.app',
            label: "Try Camille's invitation (in French)",
          },
          {
            type: 'link',
            href: 'https://github.com/gowya/rsvp-party',
            label: 'See the code on GitHub',
          },
        ],
      },
      {
        title: 'The barrier: you had to know how to code',
        blocks: [
          {
            type: 'p',
            text: 'Editing a file, creating a database, putting the site online: RSVP Party is for people who code. Everyone else stops there. So for a wedding, I sent the couple a questionnaire, then copied their answers into the settings file.',
          },
          {
            type: 'callout',
            text: 'That questionnaire already contained the SaaS. If the answers set up the site directly, the host no longer needs me, or any code.',
          },
          {
            type: 'p',
            text: 'The same need now has two answers:',
          },
          {
            type: 'list',
            items: [
              'RSVP Party, open source and free: you install it, set it up and host it yourself.',
              'Vivement, the SaaS: nothing to install, five types of events, styles and sections to choose from. The business model I have in mind: a one-off €49 for a party, a subscription from €39 a month for agencies.',
            ],
          },
          {
            type: 'p',
            text: 'What remained was deciding what to ask, in which order, and what to prepare in advance. Creating a site takes three steps, with the invitation always visible alongside. It starts right on the home page, with no account to create.',
          },
        ],
      },
      {
        title: 'Step 1: the event',
        blocks: [
          {
            type: 'p',
            text: 'You choose what you are celebrating, then give a name, a date and a place. The questions adapt: two names for a wedding, an age for a birthday, the team name for a company party.',
          },
          {
            type: 'img',
            src: '/projects/vivement/etape-evenement.webp',
            caption: 'Questions on the left, the invitation updating on the right',
          },
          {
            type: 'p',
            text: 'That first choice prepares everything else: the informal or formal tone, a sample schedule, a set of scenery and the most useful sections. Nobody starts with a blank page.',
          },
          {
            type: 'video',
            src: '/projects/vivement/hero-maries.mp4',
            poster: '/projects/vivement/hero-maries-poster.webp',
            autoplay: true,
            caption: 'The wedding invitation: the couple dancing on their music box',
          },
          {
            type: 'img',
            src: '/projects/vivement/evenements.webp',
            caption: 'Five starting points: birthday, wedding, christening, hen party and team party',
          },
        ],
      },
      {
        title: 'Step 2: the style',
        blocks: [
          {
            type: 'p',
            text: 'The art direction comes down to four choices: scenery, colours, lettering and drawing. There are 26 drawings, and each event shows its five best matches first.',
          },
          {
            type: 'img',
            src: '/projects/vivement/etape-style.webp',
            caption: 'Choices you can see: each option shows what it looks like',
          },
          {
            type: 'p',
            text: 'The five sets of scenery accept every palette, every lettering style and every drawing. You can also start from your own colour: the product builds a full palette from it, and button text turns light or dark depending on contrast.',
          },
          {
            type: 'img',
            src: '/projects/vivement/styles.webp',
            caption: 'The same wedding, with the same details, in five styles',
          },
        ],
      },
      {
        title: 'Step 3: the sections',
        blocks: [
          {
            type: 'p',
            text: 'The basics are enough to invite people: replies, diets, the schedule, the countdown and a protected address. Eight sections can be added depending on the party. Each one shows up in the preview straight away, and the price follows.',
          },
          {
            type: 'img',
            src: '/projects/vivement/etape-rubriques.webp',
            caption: 'For a wedding, rooms and the secret menu are already switched on. Prices are examples',
          },
          {
            type: 'p',
            text: 'A link keeps all the settings. You can send it to your other half or to the friends helping out, and decide together.',
          },
        ],
      },
      {
        title: 'Once the link is sent',
        blocks: [
          {
            type: 'p',
            text: 'Guests open the site on their phone. One person can reply for their whole household, say what they are bringing, find their room and check the dinner time. The exact address appears after a yes.',
          },
          {
            type: 'img',
            src: '/projects/vivement/telephones.webp',
            caption: 'For guests: replying as a family, choosing what to bring, finding a room, following the schedule',
          },
          {
            type: 'p',
            text: 'On the other side, the host sees who is coming, who to chase, and the diet totals for the caterer.',
          },
          {
            type: 'img',
            src: '/projects/vivement/invites.webp',
            caption: 'For the host: replies by household and the numbers for the caterer',
          },
          {
            type: 'h3',
            text: 'For people who host often',
          },
          {
            type: 'p',
            text: 'Wedding planners and agencies create one site per client, in the client’s style and under their own name. A board brings all their events together, with the next thing to do for each.',
          },
          {
            type: 'img',
            src: '/projects/vivement/agence.webp',
            caption: "A fictional agency's board",
          },
        ],
      },
      {
        title: 'Where the product stands',
        blocks: [
          {
            type: 'list',
            items: [
              'RSVP Party: the code is public, ready to copy and put online.',
              'Vivement, ready to try online: the three creation steps, with the live preview and the sharing link.',
              'Also ready to try: a real invitation, for a fictional party, as a guest and as the host.',
              'Already coded for the first two parties: replies, diets, rooms and "who brings what".',
              'Left to build before launching the SaaS: publishing the site at the end of the creation flow, payment and the agency workspace.',
              'Ideas for later: a date poll for a hen party, predictions for a birth, "find your table" for a wedding and clues to unlock before the day.',
            ],
          },
          {
            type: 'link',
            href: 'https://vivement.vercel.app/#atelier',
            label: 'Create an invitation (in French)',
          },
          {
            type: 'link',
            href: 'https://vivement.vercel.app/#demo',
            label: 'Reply as a guest (in French)',
          },
        ],
      },
    ],
    learnings:
      'Making a product customisable is mostly about choosing what to decide on people’s behalf. Too many settings, and they end up doing my job. Too few, and every party looks the same. A good starting point for each event, then options designed to work together: everyone can play with the style without spoiling their invitation.',
  },
}
