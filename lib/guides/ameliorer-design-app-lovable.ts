// Guide: Improving the design of a Lovable app
import type { LocalizedGuide } from '../types'

export const ameliorerDesignLovable: LocalizedGuide = {
  fr: {
    slug: 'ameliorer-design-app-lovable',
    title: 'Améliorer le design d’une app Lovable : 5 corrections',
    description: 'Votre app Lovable fonctionne, mais elle ressemble à toutes les autres ? Cinq corrections à faire dans l’ordre, avec un avant/après réel.',
    intro: 'Lovable permet de sortir une app vite. Le design, lui, garde souvent un air de déjà-vu. Voici cinq corrections, dans l’ordre où je les ferais. Elles viennent de la refonte d’une page d’accueil créée avec Lovable : le produit était bon, la page donnait moins confiance que lui.',
    sections: [
      {
        title: 'Reconnaître le look par défaut',
        blocks: [
          { type: 'p', text: 'Ouvrez votre page et cochez ce que vous voyez. Un seul point est sans gravité. Quand ils s’additionnent, votre produit se confond avec les autres.' },
          {
            type: 'list',
            items: [
              'Un titre en dégradé, souvent vert ou violet.',
              'Un fond sombre avec des halos de lumière.',
              'Une petite pastille au-dessus de chaque section.',
              'Une grille de cartes avec une icône dans chacune.',
              'La police Inter partout.',
            ],
          },
          { type: 'img', src: '/projects/refonte-app-lovable/avant.png', caption: 'Avant : la page en production, avec le look par défaut' },
        ],
      },
      {
        title: '1. Comptez vos couleurs et vos tailles de texte',
        blocks: [
          { type: 'p', text: 'Sur cette page, j’ai relevé 36 couleurs et 14 tailles de texte. Rien ne se répète, donc rien ne guide l’œil. La nouvelle version tient avec 8 couleurs et 7 tailles.' },
          { type: 'callout', text: 'Demandez à Lovable de lister toutes les couleurs et toutes les tailles de texte utilisées. Gardez-en peu, donnez-leur un nom, puis demandez de remplacer toutes les autres.' },
        ],
      },
      {
        title: '2. Gardez un seul bouton principal',
        blocks: [
          { type: 'p', text: 'La page avait trois styles de bouton principal et quatre appels à l’action dès le premier écran. Le visiteur devait choisir avant d’avoir compris. J’ai gardé un seul style et deux actions.' },
          { type: 'p', text: 'Choisissez l’action la plus importante pour vous. Elle seule a droit au bouton plein. Les autres deviennent plus discrètes.' },
        ],
      },
      {
        title: '3. Montrez le vrai produit',
        blocks: [
          { type: 'p', text: 'Une illustration abstraite peut convenir à n’importe quel site. Votre produit, lui, est unique. Dans cette refonte, le haut de page contient la vraie démo, à essayer tout de suite.' },
          { type: 'p', text: 'Si votre app demande un compte, montrez une vraie capture, avec des données crédibles.' },
        ],
      },
      {
        title: '4. Mettez un chiffre en avant, un seul',
        blocks: [
          { type: 'p', text: 'Quatre chiffres de même taille se neutralisent. Choisissez le plus parlant et donnez-lui de la place. Les autres passent en liste, à côté.' },
          { type: 'img', src: '/projects/refonte-app-lovable/v2-chiffre.png', caption: 'Après : un seul chiffre en très grand' },
          { type: 'p', text: 'Utilisez uniquement des chiffres que vous avez mesurés. Vérifiez aussi les compteurs animés : sur la page d’origine, ils affichaient « 0,0 % » au premier passage.' },
        ],
      },
      {
        title: '5. Donnez une idée forte à la page',
        blocks: [
          { type: 'p', text: 'Ma première version était propre, et trop sage pour le fondateur. Elle avait quitté un look d’IA pour un autre : papier crème, italique dans le titre, petites mentions façon machine à écrire.' },
          {
            type: 'grid',
            images: [
              { src: '/projects/refonte-app-lovable/v2.png', caption: 'Première version : propre, trop sage' },
              { src: '/projects/refonte-app-lovable/v2-session.png', caption: 'Version finale : la durée du parcours, dessinée à l’échelle' },
            ],
          },
          { type: 'p', text: 'La version finale part d’une idée propre au produit : sa rapidité. Cherchez la vôtre. Qu’est-ce que votre produit est le seul à pouvoir montrer ?' },
        ],
      },
      {
        title: 'Gardez le résultat dans la durée',
        blocks: [
          { type: 'p', text: 'Écrivez vos règles en quelques lignes : couleurs, tailles, bouton principal, arrondis. Donnez-les à Lovable avec chaque nouvelle demande. Sans elles, les écrans suivants risquent de revenir au style par défaut.' },
          { type: 'callout', text: 'Si vos utilisateurs se perdent dans l’app elle-même, commencez par le parcours. De belles couleurs ne corrigent pas une étape de trop.' },
        ],
      },
    ],
    related: [
      { href: '/projects/refonte-app-lovable', label: 'L’étude de cas complète de cette refonte' },
      { href: '/pricing', label: 'Le Diagnostic : une semaine pour savoir quoi corriger' },
    ],
  },
  en: {
    slug: 'ameliorer-design-app-lovable',
    title: 'Improving the design of a Lovable app: 5 fixes',
    description: 'Your Lovable app works, but looks like all the others? Five fixes to make in order, with a real before and after.',
    intro: 'Lovable lets you ship an app fast. The design often keeps a familiar look. Here are five fixes, in the order I would make them. They come from the redesign of a homepage built with Lovable: the product was good, and the page inspired less trust than it deserved.',
    sections: [
      {
        title: 'Spot the default look',
        blocks: [
          { type: 'p', text: 'Open your page and tick what you see. One item alone is harmless. When they add up, your product blends in with the others.' },
          {
            type: 'list',
            items: [
              'A gradient headline, often green or violet.',
              'A dark background with glowing halos.',
              'A small pill above every section.',
              'A grid of cards with an icon in each.',
              'The Inter font everywhere.',
            ],
          },
          { type: 'img', src: '/projects/refonte-app-lovable/avant.png', caption: 'Before: the page in production, with the default look' },
        ],
      },
      {
        title: '1. Count your colours and text sizes',
        blocks: [
          { type: 'p', text: 'On this page, I found 36 colours and 14 text sizes. Nothing repeats, so nothing guides the eye. The new version works with 8 colours and 7 sizes.' },
          { type: 'callout', text: 'Ask Lovable to list every colour and text size in use. Keep a few, name them, then ask it to replace all the others.' },
        ],
      },
      {
        title: '2. Keep a single primary button',
        blocks: [
          { type: 'p', text: 'The page had three primary button styles and four calls to action on the first screen. Visitors had to choose before they understood. I kept one style and two actions.' },
          { type: 'p', text: 'Choose the action that matters most to you. Only that one gets the solid button. The others become quieter.' },
        ],
      },
      {
        title: '3. Show the real product',
        blocks: [
          { type: 'p', text: 'An abstract illustration could fit any site. Your product is unique. In this redesign, the top of the page holds the real demo, ready to try.' },
          { type: 'p', text: 'If your app requires an account, show a real screenshot, with believable data.' },
        ],
      },
      {
        title: '4. Feature one figure, only one',
        blocks: [
          { type: 'p', text: 'Four figures of the same size cancel each other out. Choose the most telling one and give it room. The others go in a list beside it.' },
          { type: 'img', src: '/projects/refonte-app-lovable/v2-chiffre.png', caption: 'After: a single figure, very large' },
          { type: 'p', text: 'Only use figures you have measured. Check animated counters too: on the original page, they showed “0.0%” on first pass.' },
        ],
      },
      {
        title: '5. Give the page a strong idea',
        blocks: [
          { type: 'p', text: 'My first version was clean, and too tame for the founder. It had left one AI look for another: cream paper, italics in the headline, small typewriter-style notes.' },
          {
            type: 'grid',
            images: [
              { src: '/projects/refonte-app-lovable/v2.png', caption: 'First version: clean, too tame' },
              { src: '/projects/refonte-app-lovable/v2-session.png', caption: 'Final version: the length of the journey, drawn to scale' },
            ],
          },
          { type: 'p', text: 'The final version starts from an idea that belongs to the product: its speed. Look for yours. What can your product alone show?' },
        ],
      },
      {
        title: 'Make the result last',
        blocks: [
          { type: 'p', text: 'Write your rules in a few lines: colours, sizes, primary button, corners. Give them to Lovable with every new request. Without them, the next screens may drift back to the default style.' },
          { type: 'callout', text: 'If users get lost inside the app itself, start with the journey. Nice colours do not fix an unnecessary step.' },
        ],
      },
    ],
    related: [
      { href: '/projects/refonte-app-lovable', label: 'The full case study of this redesign' },
      { href: '/pricing', label: 'The Diagnostic: one week to know what to fix' },
    ],
  },
}
