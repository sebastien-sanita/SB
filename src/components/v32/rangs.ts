/**
 * Galeries SB (04/12, Dino) : rangées de 1 ou 2 photos, chacune dans SON format (aucun recadrage),
 * les deux photos d'une rangée à la même hauteur, mêmes espaces partout (--g).
 * Rythme : une photo paysage seule en grand, puis une paire, en alternance ; une photo portrait n'est jamais seule en grand
 * (dernière photo portrait isolée : demi-largeur, centrée).
 */
import photos from '@/data/photos.json';
const P = photos as Record<string, { w: number; h: number }>;
export const ratio = (src: string) => { const m = P[decodeURI(src)]; return m ? m.w / m.h : 4 / 3; };
export type Place = { style: string; seul: boolean };
export function rangs(srcs: string[]): Place[] {
  const out: Place[] = []; let veutSeul = true; let i = 0;
  const r = srcs.map(ratio); const st = (f: number, x: number) => `--f:${f.toFixed(4)};--r:${x.toFixed(4)}`;
  while (i < srcs.length) {
    const reste = srcs.length - i;
    if ((veutSeul && r[i] >= 1.2 && reste !== 2) || reste === 1) {
      out.push({ style: st(r[i] >= 1 ? 2 : 0.5, r[i]), seul: true }); i += 1; veutSeul = false;  // --f:2 = pleine largeur ; 0.5 = demi, centrée
    } else {
      const s = r[i] + r[i + 1];
      out.push({ style: st(r[i] / s, r[i]), seul: false }, { style: st(r[i + 1] / s, r[i + 1]), seul: false }); i += 2; veutSeul = true;
    }
  }
  return out;
}
