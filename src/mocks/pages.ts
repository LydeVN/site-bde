// Contenu des pages (repris de la maquette). En production : GET /api/pages/{slug}, modifiable dans l'admin.
import type { ContentPage } from '../types'

const retourVie = { label: 'Vie étudiante', to: '/vie-etudiante' }
const retourBde = { label: 'Le BDE', to: '/le-bde' }

export const pages: Record<string, ContentPage> = {
  'guide-de-rentree': {
    slug: 'guide-de-rentree', kicker: 'Rentrée 2027 · Guide', back: retourVie, toc: true,
    title: 'Ta rentrée au SUP, étape par étape',
    lead: 'Tout ce qu’il faut faire avant et pendant les premières semaines, dans l’ordre.',
    sections: [
      { id: 'avant', title: 'Avant la rentrée', blocks: [{ type: 'steps', items: [
        { title: 'Payer la CVEC', text: 'La contribution vie étudiante et de campus se règle en ligne avant l’inscription. Les boursiers en sont exonérés.' },
        { title: 'Finaliser ton inscription', text: 'Dépose tes pièces sur la plateforme de l’école et garde ton attestation.' },
        { title: 'Trouver un logement', text: 'Résidences, colocations, chambres chez l’habitant : la page Bons plans liste des adresses fiables.' },
        { title: 'Demander tes aides', text: 'Fais ta demande d’APL dès la signature du bail. Le dossier social étudiant se prépare au printemps.' },
      ] }] },
      { id: 'dix-jours', title: 'Les dix premiers jours', blocks: [{ type: 'steps', items: [
        { title: 'Récupérer ta carte étudiante', text: 'À l’accueil du campus, avec une pièce d’identité.' },
        { title: 'Activer ton espace numérique', text: 'Messagerie, emploi du temps et cours en ligne passent par l’espace numérique de travail.' },
        { title: 'Venir à la journée d’accueil', text: 'Visite du campus, rencontre avec le BDE et les assos.' },
        { title: 'T’inscrire au WEI', text: 'Le week-end d’intégration a lieu début octobre. Les inscriptions ouvrent en septembre.' },
      ] }] },
      { id: 'plan', title: 'Plan du campus', intro: 'Qui aller voir, et où, selon ton besoin.', blocks: [{ type: 'map', imageUrl: undefined, places: [
        { id: 1, name: 'Accueil', office: 'Hall, rez-de-chaussée', description: 'Carte étudiante, objets trouvés, renseignements.', x: 20, y: 70 },
        { id: 2, name: 'Scolarité', office: 'Bureau à préciser', description: 'Inscriptions, certificats de scolarité, absences.', x: 45, y: 40 },
        { id: 3, name: 'Bureau du BDE', office: 'Bureau à préciser', description: 'Événements, adhésions, questions sur la vie étudiante.', x: 72, y: 60 },
      ] }] },
      { id: 'contacts', title: 'Contacts utiles', blocks: [{ type: 'contacts', items: [
        { id: 1, name: 'Service scolarité', role: 'Inscriptions et attestations', office: 'Bureau à préciser', email: 'scolarite@exemple.fr', category: 'Établissement' },
        { id: 2, name: 'BDE du Pôle Sup', role: 'Vie étudiante, événements', email: 'bde@exemple.fr', category: 'BDE' },
      ] }] },
      { id: 'deplacer', title: 'Se déplacer', blocks: [{ type: 'bullets', items: [
        'Le campus est desservi par le réseau de bus d’Annonay.',
        'Covoiturage : un salon dédié existe sur le Discord du BDE.',
        'Vélo : un abri sécurisé se trouve à l’entrée du campus.',
      ] }] },
      { id: 'question', title: 'Une question ?', blocks: [{ type: 'callout', icon: 'bulle', title: 'Une question pendant ta rentrée ?',
        text: 'Le BDE tient une permanence chaque midi de la première semaine, dans le hall.', link: { label: 'Voir les questions fréquentes', to: '/vie-etudiante/faq' } }] },
    ],
  },
  prevention: {
    slug: 'prevention', kicker: 'Vie étudiante · Prévention', back: retourVie, toc: true,
    title: 'Prévention et contacts utiles',
    lead: 'Pour faire la fête sereinement et savoir qui appeler. Si tu es en danger, appelle d’abord les secours.',
    sections: [
      { id: 'urgence', title: 'En cas d’urgence', blocks: [{ type: 'numbers', tone: 'encre', items: [
        { label: 'Samu', number: '15' }, { label: 'Police secours', number: '17' }, { label: 'Pompiers', number: '18' },
        { label: 'Numéro d’urgence européen', number: '112' },
        { label: 'Urgences par SMS, pour les personnes sourdes ou malentendantes', number: '114' },
      ] }] },
      { id: 'ecoute', title: 'Écoute et conseil', intro: 'Gratuits et anonymes, avec des personnes formées.', blocks: [{ type: 'numbers', tone: 'clair', items: [
        { label: 'Prévention du suicide', number: '3114' }, { label: 'Violences femmes info', number: '3919' },
        { label: 'Fil Santé Jeunes', number: '0 800 235 236' }, { label: 'Alcool Info Service', number: '0 980 980 930' },
        { label: 'Drogues Info Service', number: '0 800 23 13 13' },
      ] }] },
      { id: 'soirees', title: 'Pendant nos soirées', blocks: [{ type: 'bullets', items: [
        'Deux référents du BDE, repérables à leur brassard jaune, sont présents du début à la fin.',
        'L’eau est gratuite au bar et des éthylotests sont disponibles à l’entrée.',
        'Des navettes retour partent à 1 h et à 3 h vers le campus et le centre d’Annonay.',
        'Un espace calme est prévu si tu as besoin de faire une pause.',
      ] }] },
      { id: 'signaler', title: 'Signaler une situation', blocks: [{ type: 'callout', icon: 'attention', title: 'Tu peux signaler une situation, même anonymement.',
        text: 'Harcèlement, violence, comportement déplacé : écris aux référents du BDE. Ton message reste confidentiel.', link: { label: 'Écrire aux référents', to: '/contact' } }] },
    ],
  },
  'bons-plans': {
    slug: 'bons-plans', kicker: 'Vie étudiante · Bons plans', back: retourVie,
    title: 'Les bons plans du SUP',
    lead: 'Réductions chez nos partenaires et astuces pour tenir le budget. Il suffit de montrer ta carte d’adhérent BDE.',
    sections: [
      { id: 'moment', title: 'Les bons plans du moment', blocks: [{ type: 'cards', items: [
        { kicker: 'Campus', title: 'Panier étudiant du campus', text: '30 € de courses pour 5 €, chaque semaine.' },
        { kicker: 'Annonay', title: 'Déjeuner à moins de 6 €', text: 'Les adresses repérées par les étudiants.' },
        { kicker: 'Trajets', title: 'Covoiturer vers Lyon', text: 'Le groupe de trajets du vendredi soir.' },
        { kicker: 'Partenaire · Bar', title: 'Le Comptoir', text: '−20 % sur les boissons sans alcool et les planches, du lundi au jeudi.' },
        { kicker: 'Partenaire · Loisirs', title: 'Bowling de Davézieux', text: 'La partie à 4 € au lieu de 6 € en semaine.' },
        { kicker: 'Partenaire · Sport', title: 'Salle Forme+', text: 'Abonnement étudiant à 19 € par mois, sans frais d’inscription.' },
      ] }] },
      { id: 'astuces', title: 'Les astuces budget', blocks: [{ type: 'bullets', items: [
        'Fais ta demande d’APL dès la signature du bail : elle n’est pas rétroactive.',
        'Le dossier social étudiant ouvre au printemps pour l’année suivante.',
        'Chaque événement du BDE a un tarif adhérent : l’adhésion est vite rentabilisée.',
      ] }] },
      { id: 'partenaire', blocks: [{ type: 'callout', icon: 'bulle', title: 'Tu tiens un commerce et tu veux devenir partenaire ?',
        text: 'Écris-nous : on te présente le public du SUP et les formules possibles.', link: { label: 'Écrire au BDE', to: '/contact' } }] },
    ],
  },
  faq: {
    slug: 'faq', kicker: 'Vie étudiante · Questions fréquentes', back: retourVie, toc: true,
    title: 'Questions fréquentes',
    lead: 'Les réponses aux questions qu’on nous pose le plus. Tu ne trouves pas la tienne ? Écris-nous.',
    sections: [
      { id: 'bde', title: 'Le BDE', blocks: [{ type: 'faq', items: [
        { question: 'Comment adhérer au BDE ?', answer: 'Passe au bureau du BDE ou adhère en ligne via le lien de notre page Instagram.' },
        { question: 'Combien coûte l’adhésion ?', answer: 'Le montant est fixé chaque année par le bureau. Il est rapidement rentabilisé grâce aux tarifs adhérents.' },
        { question: 'Je peux proposer une idée d’événement ?', answer: 'Oui ! Écris-nous ou réponds à nos sondages dans « Ton avis ».' },
      ] }] },
      { id: 'evenements', title: 'Les événements', blocks: [{ type: 'faq', items: [
        { question: 'Les événements sont réservés au SUP ?', answer: 'La plupart sont ouverts aux étudiants du Pôle Sup et à leurs invités, dans la limite des places.' },
        { question: 'Je n’ai pas reçu mon billet', answer: 'Vérifie tes courriers indésirables, puis écris-nous avec ton nom et l’adresse utilisée.' },
        { question: 'Et si l’événement est annulé ?', answer: 'Tu es remboursé intégralement, et on te prévient par mail et sur Instagram.' },
      ] }] },
      { id: 'rejoindre', title: 'Rejoindre le BDE', blocks: [{ type: 'faq', items: [
        { question: 'Comment entrer au bureau ?', answer: 'Les candidatures ouvrent en fin d’année. Tout est expliqué sur la page « Nous rejoindre ».' },
        { question: 'Faut-il de l’expérience ?', answer: 'Non : la motivation compte plus que l’expérience.' },
      ] }] },
      { id: 'autre', title: 'Une autre question', blocks: [{ type: 'callout', icon: 'bulle', title: 'Tu n’as pas trouvé ta réponse ?',
        text: 'Écris-nous, on répond sous deux jours.', link: { label: 'Écrire au BDE', to: '/contact' } }] },
    ],
  },
  'mentions-legales': {
    slug: 'mentions-legales', kicker: 'Légal', title: 'Mentions légales', toc: true,
    sections: [
      { id: 'editeur', title: 'Éditeur du site', blocks: [{ type: 'text', text: 'Bureau des élèves du Pôle Sup, association loi 1901. Adresse, numéro RNA et responsable de la publication à compléter.' }] },
      { id: 'hebergement', title: 'Hébergement', blocks: [{ type: 'text', text: 'Hébergeur à compléter (nom, adresse, téléphone).' }] },
      { id: 'donnees', title: 'Données personnelles', blocks: [{ type: 'text', text: 'Les sondages sont anonymes. Les messages envoyés via le formulaire de contact sont utilisés uniquement pour te répondre et supprimés au bout d’un an. Pour exercer tes droits, écris au BDE.' }] },
      { id: 'image', title: 'Droit à l’image', blocks: [{ type: 'text', text: 'Les photos publiées sont prises lors des événements du BDE. Si tu souhaites qu’une photo soit retirée, écris-nous : elle sera supprimée rapidement.' }] },
    ],
  },
  'qui-sommes-nous': {
    slug: 'qui-sommes-nous', kicker: 'Le BDE · Qui sommes-nous', back: retourBde,
    title: 'Le BDE, c’est quoi ?',
    lead: 'Une association loi 1901 tenue par des étudiants du Pôle Sup. On organise les soirées et les grands événements, et on fait le lien avec l’école.',
    sections: [
      { id: 'chiffres', blocks: [{ type: 'stats', items: [
        { value: '14', label: 'Événements par saison' }, { value: '120', label: 'Adhérents en 2025-26' }, { value: '12', label: 'Membres au bureau' },
      ] }] },
      { id: 'ce-quon-fait', title: 'Ce qu’on fait', blocks: [
        { type: 'text', text: 'Des soirées, une croisière, un gala, mais aussi la journée d’accueil, les bons plans et la prévention.' },
        { type: 'text', text: 'Tout ce qu’on organise est pensé pour les étudiants du SUP, et seulement pour eux.' },
      ] },
      { id: 'engagements', title: 'Nos engagements', blocks: [{ type: 'bullets', items: [
        'Des tarifs justes, avec un tarif adhérent à chaque événement.',
        'La prévention à chaque soirée : référents, eau gratuite, navettes retour.',
        'Des comptes transparents, présentés à l’assemblée générale de juin.',
      ] }] },
      { id: 'plus-loin', title: 'Pour aller plus loin', blocks: [{ type: 'links', items: [
        { label: 'L’équipe 2026-27', to: '/le-bde/equipe' }, { label: 'Les anciens bureaux', to: '/le-bde/anciens-bureaux' }, { label: 'Nous rejoindre', to: '/le-bde/nous-rejoindre' },
      ] }] },
    ],
  },
  'nous-rejoindre': {
    slug: 'nous-rejoindre', kicker: 'Le BDE · Nous rejoindre', back: retourBde,
    title: 'Rejoins le bureau',
    lead: 'Les candidatures ouvrent en avril pour l’année suivante. Pas besoin d’expérience : l’envie suffit, on te forme.',
    sections: [
      { id: 'poles', title: 'Les pôles qui recrutent', blocks: [{ type: 'cards', items: [
        { kicker: 'Événementiel', title: 'Organiser les soirées', text: 'Lieux, prestataires, plannings et soirs J.' },
        { kicker: 'Communication', title: 'Faire vivre l’Instagram', text: 'Affiches, stories et ce site.' },
        { kicker: 'Partenariats', title: 'Trouver des partenaires', text: 'Bons plans et financements pour les événements.' },
        { kicker: 'Prévention', title: 'Veiller sur tout le monde', text: 'Référents, formations et contacts utiles.' },
      ] }] },
      { id: 'deroulement', title: 'Comment ça se passe', blocks: [
        { type: 'steps', items: [
          { title: 'Tu remplis le formulaire', text: 'Cinq questions, dix minutes, en avril.' },
          { title: 'On se rencontre', text: 'Un échange de vingt minutes avec deux membres du bureau.' },
          { title: 'Tu rejoins un pôle', text: 'La passation a lieu en juin, avec l’équipe sortante.' },
        ] },
        { type: 'cta', label: 'Je candidate', to: '/contact', note: 'Candidatures du 1er au 30 avril' },
      ] },
    ],
  },
  'anciens-bureaux': {
    slug: 'anciens-bureaux', kicker: 'Le BDE · Anciens bureaux', back: retourBde,
    title: 'Les bureaux précédents',
    lead: 'Chaque année, une nouvelle équipe reprend le flambeau. Voici celles qui ont fait le BDE.',
    sections: [
      { id: 'liste', blocks: [
        { type: 'timeline', items: [
          { year: '2025–26', title: 'Présidence : Emma V.', text: 'Troisième croisière du SUP, à Naples.' },
          { year: '2024–25', title: 'Présidence : Lucas G.', text: 'Création du gala et de la page prévention.' },
          { year: '2023–24', title: 'Présidence : Manon F.', text: 'Premier tournoi de futsal inter-promos.' },
          { year: '2022–23', title: 'Présidence : Adam H.', text: 'Relance du BDE après deux ans de pause.' },
        ] },
        { type: 'links', items: [{ label: 'Voir le bureau actuel', to: '/le-bde/equipe' }] },
      ] },
    ],
  },
  'bureaux-et-clubs': {
    slug: 'bureaux-et-clubs', kicker: 'Vie étudiante · Assos', back: retourVie,
    title: 'Bureaux et clubs du campus',
    lead: 'Trois bureaux et des clubs : chacun a ses projets, ses horaires et un contact pour le rejoindre.',
    sections: [
      { id: 'liste', title: 'Les bureaux et les clubs', blocks: [
        { type: 'cards', items: [
          { kicker: 'Bureau', title: 'BDE', text: 'Soirées, WEI, Croisière du SUP.', to: '/le-bde', linkLabel: 'Découvrir le BDE' },
          { kicker: 'Bureau', title: 'Bureau des projets à impact', text: 'Engagement et solidarité : collectes, maraudes, soutien scolaire.' },
          { kicker: 'Bureau', title: 'Bureau des projets culturels', text: 'Sorties, expos, concerts, une fois par mois.' },
          { kicker: 'Club · Sport', title: 'Club sport', text: 'Futsal, volley et running, le mardi et le jeudi soir.' },
          { kicker: 'Club · Image', title: 'Club photo', text: 'Il couvre les soirées du BDE et expose au printemps.' },
          { kicker: 'Club · Jeux', title: 'SUP Gaming', text: 'Tournois en ligne et soirées jeux de société, le mercredi.' },
        ] },
        { type: 'callout', icon: 'bulle', title: 'Tu veux créer une asso ?', text: 'Le BDE t’aide pour les statuts, le compte bancaire et la première réunion.', link: { label: 'Écrire au BDE', to: '/contact' } },
      ] },
    ],
  },
}
