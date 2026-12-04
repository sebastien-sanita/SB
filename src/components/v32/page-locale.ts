/** Types des sections de PageLocale.astro (pages communes et zones V3.2 SB). */
export interface Bloc { titre?: string; texte: string; label?: string }
export interface Lien { texte?: string; label: string; href: string }
export type SecLocale =
  | { t: 'texte'; titre: string; paras: string[]; listes?: { titre?: string; items: string[] }[]; sous?: { titre: string; blocs: Bloc[] }; liens?: Lien[]; note?: string }
  | { t: 'blocs'; titre: string; intro?: string; items: Bloc[]; num?: boolean; note?: string }
  | { t: 'projets'; titre: string; intro?: string; cartes: { slug: string; alt: string }[] }
  | { t: 'faq'; titre: string; items: { q: string; a: string }[] }
  | { t: 'liens'; titre: string; liens: { href: string; label: string }[] };
