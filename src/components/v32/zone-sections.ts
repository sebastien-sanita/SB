/** Sections complémentaires des pages zones (ancien ZoneExtras.astro), même ordre : méthode, calendrier, FAQ, secteurs. */
import type { ZoneExtrasContent } from '@/data/zones/types';
import type { SecLocale } from './page-locale';
export function zoneSections(z: ZoneExtrasContent): SecLocale[] {
  return [
    { t: 'blocs', titre: `${z.methode.title1} ${z.methode.title2}`, intro: z.methode.intro, num: true, items: z.methode.steps.map((s) => ({ titre: s.title, texte: s.text })) },
    { t: 'blocs', titre: `${z.calendrier.title1} ${z.calendrier.title2}`, intro: z.calendrier.intro, items: z.calendrier.phases.map((p) => ({ label: p.saison, titre: p.title, texte: p.text })), note: z.calendrier.note },
    { t: 'faq', titre: `${z.faq.title1} ${z.faq.title2}`, items: z.faq.items },
    ...(z.secteurs && z.secteurs.links.length ? [{ t: 'liens', titre: z.secteurs.title, liens: z.secteurs.links.map((l) => ({ href: l.path, label: l.label })) } as SecLocale] : []),
  ];
}
