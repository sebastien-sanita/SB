// Allègement (04/12) : après la compilation, retire de refonte/commun/site.min.css les règles dont un sélecteur
// vise une classe ou un id absent de toutes les pages et de tous les scripts (CSS partagé avec Agencements).
// Prudent : une règle n'est retirée que si TOUS ses sélecteurs citent une classe/un id introuvable ; @font-face, @keyframes gardés.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
export default function cssUtile() {
  return { name: 'css-utile', hooks: { 'astro:build:done': async ({ dir }) => {
    const racine = fileURLToPath(dir); const f = path.join(racine, 'refonte/commun/site.min.css'); if (!fs.existsSync(f)) return;
    let txt = ''; (function w(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
      if (e.isDirectory()) { if (e.name !== 'photos' && e.name !== 'images') w(p); } else if (/\.(html|js)$/.test(e.name)) txt += fs.readFileSync(p, 'utf8'); } })(racine);
    const mots = new Set(txt.match(/[A-Za-z_][\w-]*/g));
    const vivant = (sel) => { const noms = sel.replace(/:(not|has|is|where)\(/g, ' (').match(/[.#][A-Za-z_][\w-]*/g) || [];
      return noms.every((n) => mots.has(n.slice(1))); };
    const css = fs.readFileSync(f, 'utf8'); const avant = css.length; const arbre = postcss.parse(css); let n = 0;
    arbre.walkRules((r) => { if (r.parent?.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
      const garde = r.selectors.filter(vivant); if (!garde.length) { r.remove(); n++; } else if (garde.length < r.selectors.length) r.selectors = garde; });
    arbre.walkAtRules((a) => { if (/media|supports|container/.test(a.name) && !a.nodes?.length) a.remove(); });
    const res = arbre.toString(); fs.writeFileSync(f, res);
    console.log(`css-utile : ${n} règles inutilisées retirées, ${Math.round(avant / 1024)} → ${Math.round(res.length / 1024)} Ko`);
  } } };
}
