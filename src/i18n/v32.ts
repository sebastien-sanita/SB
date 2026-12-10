/**
 * Libellés de l'habillage V3.2 de SB Design (refonte 04/12) : en-tête, menu, pied, barre d'actions.
 * Repris de la maquette c-mix et des libellés existants du site (strings.ts) ; les nouveaux EN/IT sont « à valider par Dino ».
 */
import type { Locale } from './languages';
const V = {
  skip: { fr: 'Aller au contenu', en: 'Skip to content', it: 'Vai al contenuto' },
  homeAria: { fr: 'SB Design Riviera — accueil', en: 'SB Design Riviera — home', it: 'SB Design Riviera — home' },
  navMain: { fr: 'Navigation principale', en: 'Main navigation', it: 'Navigazione principale' },
  navMobile: { fr: 'Menu mobile', en: 'Mobile menu', it: 'Menu mobile' },
  menu: { fr: 'Menu', en: 'Menu', it: 'Menu' },
  rdv: { fr: 'Prendre rendez-vous', en: 'Book a consultation', it: 'Prenota un appuntamento' },
  contact: { fr: 'Contact', en: 'Contact', it: 'Contatti' },
  appeler: { fr: 'Appeler', en: 'Call', it: 'Chiama' },
  hoursShort: { fr: 'Lundi – samedi : 10 h – 12 h / 14 h – 18 h 30', en: 'Monday – Saturday: 10am – 12pm / 2pm – 6:30pm', it: 'Lunedì – sabato: 10–12 / 14–18:30' },
  actions: { fr: 'Actions rapides', en: 'Quick actions', it: 'Azioni rapide' },
  fLang: { fr: 'Langue', en: 'Language', it: 'Lingua' },
  fLegal: { fr: 'Liens légaux', en: 'Legal links', it: 'Link legali' },
  ariane: { fr: 'Fil d’Ariane', en: 'Breadcrumb', it: 'Percorso' },
  fermer: { fr: 'Fermer', en: 'Close', it: 'Chiudi' },
} satisfies Record<string, Record<Locale, string>>;
export function tv(k: keyof typeof V, lang: Locale): string { return V[k][lang] ?? V[k].fr; }
