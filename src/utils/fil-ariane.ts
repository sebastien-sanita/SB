/**
 * Fil d'Ariane SB (refonte V3.2, 04/12) : mêmes libellés et même découpage que le BreadcrumbList de Layout.astro.
 * Sert à la fois au JSON-LD (SeoHead.astro) et au fil visible (v32/Ariane.astro) : une seule source.
 */
import { getBasePathname, getLocalizedPath } from '@i18n/utils';
import type { Locale } from '@i18n/languages';
import { projects } from '@/data/projects';

export const homeLabel: Record<Locale, string> = { fr: 'Accueil', en: 'Home', it: 'Home' };
export const breadcrumbLabels: Record<string, Record<Locale, string>> = {
  projets: { fr: 'Projets', en: 'Projects', it: 'Progetti' },
  expertise: { fr: 'Expertise', en: 'Expertise', it: 'Competenze' },
  contact: { fr: 'Contact', en: 'Contact', it: 'Contatti' },
  'mentions-legales': { fr: 'Mentions légales', en: 'Legal notice', it: 'Note legali' },  // 07/12
  confidentialite: { fr: 'Confidentialité', en: 'Privacy policy', it: 'Privacy' },
  'a-propos': { fr: 'À propos', en: 'About', it: 'Chi siamo' },
  agence: { fr: 'Bureau d’études', en: 'Design office', it: 'Studio di progettazione' },
  'partenaires-agences-var': { fr: 'Partenaires agences', en: 'Estate agent partners', it: 'Partner agenzie' },
  'real-estate-agents': { fr: 'Partenaires agences', en: 'Estate agent partners', it: 'Partner agenzie' },
  'climatisation-villa-var': { fr: 'Climatisation invisible', en: 'Invisible air conditioning', it: 'Climatizzazione invisibile' },
  'architecte-interieur-saint-tropez': {
    fr: "Architecte d'intérieur Saint-Tropez",
    en: 'Interior Architect Saint-Tropez',
    it: "Architetto d'interni Saint-Tropez",
  },
  'architecte-interieur-var': {
    fr: "Architecte d'intérieur Var",
    en: 'Interior Architect Var',
    it: "Architetto d'interni Var",
  },
  'architecte-interieur-nice': {
    fr: "Architecte d'intérieur Nice",
    en: 'Interior Architect Nice',
    it: "Architetto d'interni Nice",
  },
  'architecte-interieur-cannes': {
    fr: "Architecte d'intérieur Cannes",
    en: 'Interior Architect Cannes',
    it: "Architetto d'interni Cannes",
  },
  'architecte-interieur-antibes': {
    fr: "Architecte d'intérieur Antibes",
    en: 'Interior Architect Antibes',
    it: "Architetto d'interni Antibes",
  },
  'architecte-interieur-cap-ferrat': {
    fr: "Architecte d'intérieur Cap-Ferrat",
    en: 'Interior Architect Cap-Ferrat',
    it: "Architetto d'interni Cap-Ferrat",
  },
  'architecte-interieur-mougins': {
    fr: "Architecte d'intérieur Mougins",
    en: 'Interior Architect Mougins',
    it: "Architetto d'interni Mougins",
  },
  'architecte-interieur-le-lavandou': {
    fr: "Architecte d'intérieur Le Lavandou",
    en: 'Interior Architect Le Lavandou',
    it: "Architetto d'interni Le Lavandou",
  },
  'architecte-interieur-bormes-les-mimosas': {
    fr: "Architecte d'intérieur Bormes-les-Mimosas",
    en: 'Interior Architect Bormes-les-Mimosas',
    it: "Architetto d'interni Bormes-les-Mimosas",
  },
  'architecte-interieur-rayol-canadel': {
    fr: "Architecte d'intérieur Rayol-Canadel-sur-Mer",
    en: 'Interior Architect Rayol-Canadel-sur-Mer',
    it: "Architetto d'interni Rayol-Canadel-sur-Mer",
  },
  'architecte-interieur-sainte-maxime': {
    fr: "Architecte d'intérieur Sainte-Maxime",
    en: 'Interior Architect Sainte-Maxime',
    it: "Architetto d'interni Sainte-Maxime",
  },
  'architecte-interieur-ramatuelle': {
    fr: "Architecte d'intérieur Ramatuelle",
    en: 'Interior Architect Ramatuelle',
    it: "Architetto d'interni Ramatuelle",
  },
};
const titleCase = (s: string) =>
  s.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

/** Étapes du fil pour une adresse : { nom, chemin } (chemin relatif, sans domaine). */
export function filAriane(pathname: string, lang: Locale): { nom: string; chemin: string }[] {
  const segs = getBasePathname(pathname).split('/').filter(Boolean);
  const out = [{ nom: homeLabel[lang], chemin: getLocalizedPath('/', lang) }];
  let acc = '';
  for (const seg of segs) {
    acc += `/${seg}`;
    const projet = segs[0] === 'projets' && seg !== 'projets' ? projects.find((x) => x.slug === seg) : undefined;  // 04/12 : titre réel du projet (« Bormes-les-Mimosas » et non « Bormes Les Mimosas »)
    out.push({ nom: breadcrumbLabels[seg]?.[lang] ?? projet?.title ?? titleCase(seg), chemin: getLocalizedPath(acc, lang) });
  }
  return out;
}
