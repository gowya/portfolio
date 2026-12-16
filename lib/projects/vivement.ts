// Vivement : le produit est un prototype. Invités, agence et tarifs des captures sont fictifs.
import type { LocalizedProject } from '../types'

export const vivement: LocalizedProject = {
  fr: {
    id: '11',
    slug: 'vivement',
    title: 'Vivement : chacun crée le site de son événement',
    seoTitle: "Créer un site d'invitation personnalisable : étude de cas",
    tagline: 'Quelques questions, un style, et le site de la fête prend forme',
    description:
      "Un produit pour créer soi-même le site de son anniversaire, de son mariage ou de sa soirée d'équipe. On choisit l'événement, le style et les rubriques, et l'invitation se compose en direct. Les invités répondent en ligne, l'organisateur suit tout au même endroit.",
    coverImage: '/projects/vivement/cover.webp',
    tags: ['Side project'],
    caseStudyUrl: 'https://vivement.vercel.app',
    featured: false,
    role: 'Product Designer · design & code',
    company: 'Projet perso, open source',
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
      "J'ai conçu et codé un site d'invitation pour un anniversaire, puis un autre pour un mariage. À chaque fois, je récupérais les infos, je réglais le site et je choisissais le style. Vivement confie ces étapes à la personne qui organise : elle répond à quelques questions, choisit une ambiance et voit son site se composer sous ses yeux.",
    sections: [
      {
        title: 'Le point de départ : un anniversaire',
        blocks: [
          {
            type: 'p',
            text: "Inviter, c'est souvent un message dans un groupe WhatsApp et un 👍 en réponse. L'organisateur remonte le fil pour compter, relance, et garde en tête qui ramène quoi. Pour les 18 ans d'une proche, j'ai voulu que l'invitation soit le premier moment de la fête.",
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
        title: 'Une vraie fête, puis un modèle',
        blocks: [
          {
            type: 'p',
            text: "Concevoir pour de vrais invités oblige à trancher vite : j'ai retiré les effets qui déroutaient quand ils ne marchaient pas du premier coup. Le reste tient à des choix qu'on ne voit pas.",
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
            type: 'p',
            text: "J'ai ensuite transformé ce site en modèle open source, RSVP Party. Un fichier règle la date, le lieu, les rubriques et les textes. Un thème règle les couleurs, les polices, l'animation et le ton. C'est un petit design system : le commun d'un côté, ce qui est propre à une fête de l'autre.",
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
        title: 'Le problème : il fallait passer par moi',
        blocks: [
          {
            type: 'p',
            text: "Ce modèle était personnalisable, à condition de savoir coder. Pour le mariage, j'ai envoyé un questionnaire au couple, puis j'ai reporté les réponses dans le fichier de réglages.",
          },
          {
            type: 'callout',
            text: "Ce questionnaire contenait déjà le produit. Si les réponses règlent directement le site, la personne qui organise n'a plus besoin de moi.",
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
              "À essayer en ligne : la création en trois étapes, avec l'aperçu en direct et le lien de partage.",
              "À essayer aussi : une vraie invitation, celle d'une fête fictive, côté invité et côté organisateur.",
              'Déjà codé pour les deux premiers sites : les réponses, les régimes, les chambres et « qui ramène quoi ».',
              "À construire : la publication du site à la fin de la création, le paiement et l'espace agence.",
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
    tagline: 'A few questions, a style, and the party site takes shape',
    description:
      'A product to create the site for your own birthday, wedding or team party. Choose the event, the style and the sections, and the invitation builds itself live. Guests reply online, the host follows everything in one place.',
    coverImage: '/projects/vivement/cover.webp',
    tags: ['Side project'],
    caseStudyUrl: 'https://vivement.vercel.app',
    featured: false,
    role: 'Product Designer · design & code',
    company: 'Personal project, open source',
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
      'I designed and coded an invitation site for a birthday, then another for a wedding. Each time, I collected the details, set up the site and chose the style. Vivement (French for "can\'t wait") hands those steps to the host: they answer a few questions, pick a mood and watch their site come together.',
    sections: [
      {
        title: 'Where it started: a birthday',
        blocks: [
          {
            type: 'p',
            text: 'Inviting people often means a message in a WhatsApp group and a 👍 in reply. The host scrolls back to count, chases people, and remembers who brings what. For a relative\'s 18th birthday, I wanted the invitation to be the first moment of the party.',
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
        title: 'A real party, then a template',
        blocks: [
          {
            type: 'p',
            text: 'Designing for real guests forces quick calls: I removed the effects that confused people when they did not work the first time. The rest comes down to choices you do not see.',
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
            type: 'p',
            text: 'I then turned this site into an open source template, RSVP Party. One file sets the date, the venue, the sections and the copy. A theme sets the colours, the fonts, the animation and the tone. It is a small design system: what is shared on one side, what belongs to a party on the other.',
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
        title: 'The problem: everything went through me',
        blocks: [
          {
            type: 'p',
            text: 'This template could be customised, as long as you knew how to code. For the wedding, I sent the couple a questionnaire, then copied their answers into the settings file.',
          },
          {
            type: 'callout',
            text: 'That questionnaire already contained the product. If the answers set up the site directly, the host no longer needs me.',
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
              'Ready to try online: the three creation steps, with the live preview and the sharing link.',
              'Also ready to try: a real invitation, for a fictional party, as a guest and as the host.',
              'Already coded for the first two sites: replies, diets, rooms and "who brings what".',
              'Left to build: publishing the site at the end of the creation flow, payment and the agency workspace.',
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
