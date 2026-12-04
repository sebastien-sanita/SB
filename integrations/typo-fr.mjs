// Ponctuation française (04/12, refonte V3.2) : après la compilation, dans les pages <html lang="fr">, remplace
// l'espace normale avant : ; ? ! » et après « par une espace insécable, uniquement dans le texte visible
// (jamais dans les balises, attributs, <head>, <script>, <style>). Évite un « ? » ou un « : » seul en début de ligne.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const NB = ' ';
export function typoTexte(t) { return t.replace(/(\S) ([:;?!»])/g, `$1${NB}$2`).replace(/« /g, `«${NB}`); }
export function typoHtml(html) {
  const i = html.indexOf('</head>'); if (i < 0) return html;
  const corps = html.slice(i).split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
  return html.slice(0, i) + corps.map((p) => (p.startsWith('<') ? p : typoTexte(p))).join('');
}
export default function typoFr() {
  return { name: 'typo-fr', hooks: { 'astro:build:done': ({ dir }) => {
    const racine = fileURLToPath(dir); let n = 0;
    (function w(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
      if (f.isDirectory()) w(p); else if (f.name.endsWith('.html')) { const s = fs.readFileSync(p, 'utf8');
        if (!/<html[^>]*lang="fr"/.test(s)) continue; const r = typoHtml(s); if (r !== s) { fs.writeFileSync(p, r); n++; } } } })(racine);
    console.log(`typo-fr : ponctuation française corrigée dans ${n} pages`);
  } } };
}
