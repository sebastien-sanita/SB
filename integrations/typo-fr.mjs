// Ponctuation française (04/12, refonte V3.2) : après la compilation, dans les pages <html lang="fr">, remplace
// l'espace normale avant : ; ? ! » et après « par une espace insécable, uniquement dans le texte visible
// (jamais dans les balises, attributs, <head>, <script>, <style>). Évite un « ? » ou un « : » seul en début de ligne.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const NB = ' ';
// 04/12 (vérif Fable) : toutes langues — apostrophes typographiques, tiret cadratin jamais en début de ligne, majuscules des titres en casse de phrase.
const CASSE = [['Conception Stratégique','Conception stratégique'],['Vision Internationale','Vision internationale'],['Accompagnement Intégral','Accompagnement intégral'],['Notre Approche','Notre approche'],['Chi Siamo','Chi siamo'],['Note Legali','Note legali'],['La Nostra competenza','La nostra competenza'],['Visione Internazionale','Visione internazionale'],['Concezione Strategica','Concezione strategica'],['Il Nostro Approccio','Il nostro approccio'],['Accompagnamento Integrale','Accompagnamento integrale'],['Partner Agenzie Immobiliari','Partner agenzie immobiliari'],['Our Approach','Our approach'],['Last Name','Last name'],['First Name','First name'],['Nos Réalisations','Nos réalisations'],['Notre Méthode','Notre méthode'],['Climatisation Invisible','Climatisation invisible'],['Excellence Architecturale','Excellence architecturale'],['Performance Patrimoniale','Performance patrimoniale'],['Villas À ','Villas à '],['Our Projects','Our projects'],['Le Nostre Realizzazioni','Le nostre realizzazioni'],['Il Nostro Metodo','Il nostro metodo'],['Architectural Excellence','Architectural excellence'],['Eccellenza Architettonica','Eccellenza architettonica'],['Asset Performance','Asset performance'],['Écoute &amp; Analyse','Écoute &amp; analyse'],['Réalisation &amp; Raffinement','Réalisation &amp; raffinement'],['Valorisation &amp; Livraison','Valorisation &amp; livraison'],['Listen &amp; Analyse','Listen &amp; analyse'],['Build &amp; Refinement','Build &amp; refinement'],['Enhancement &amp; Delivery','Enhancement &amp; delivery'],['Ascolto &amp; Analisi','Ascolto &amp; analisi'],['Realizzazione &amp; Refinement','Realizzazione &amp; rifinitura'],['Valorizzazione &amp; Consegna','Valorizzazione &amp; consegna'],['Interior refinement','Rifinitura degli interni'],['il refinement interiore','la rifinitura degli interni'],['SBDesign Riviera','SB Design Riviera']];
// 07/12 (Dino : « enlève tous les — ») : plus aucun tiret cadratin dans le texte visible ni dans les alts (le <head> — title,
// description, données structurées — n'est pas touché, pour le référencement). Deux tirets qui encadrent une précision → deux virgules ;
// un tiret seul → « : » s'il annonce une explication (mot suivant en majuscule ou chiffre), sinon une virgule. Les « – » des horaires restent.
export function sansCadratin(t, lang) {
  if (!t.includes('—')) return t;
  const DP = lang === 'fr' ? ' : ' : ': ';
  let r = t.replace(/[\u00a0 ]*—[\u00a0 ]*/g, ' — ');
  r = r.replace(/ — ([^—.!?;:]{1,200}?) — /g, ', $1, ');
  r = r.replace(/^\s*— /, '').replace(/ — $/, '');
  r = r.replace(/ — (?=[\p{Lu}\d«"])/gu, DP).replace(/ — /g, ', ');
  return r.replace(/,\s*,/g, ',').replace(/\s+,/g, ',');
}
export function typoTous(t, lang) {
  t = sansCadratin(t, lang);
  let r = t.replace(/(\p{L})(?:'|&#39;|&apos;|&#x27;)(\p{L})/gu, '$1’$2').replace(/ – /g, `${NB}– `);
  for (const [a, b] of CASSE) if (lang !== 'it' && a.startsWith('Interior') || lang !== 'it' && a.startsWith('il refinement')) continue; else r = r.split(a).join(b);
  return r;
}
export function typoTexte(t) { return t.replace(/(\S) ([:;?!»])/g, `$1${NB}$2`).replace(/« /g, `«${NB}`); }
export function typoHtml(html, lang = 'fr') {
  const i = html.indexOf('</head>'); if (i < 0) return html;
  const corps = html.slice(i).split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/);
  // attributs lus par les personnes (alt, title, aria-label, placeholder) : apostrophes typographiques seulement
  const attr = (b) => b.replace(/ (alt|title|aria-label|placeholder)="([^"]*)"/g, (m, n, v) => ` ${n}="${sansCadratin(v, lang).replace(/(\p{L})(?:'|&#39;|&apos;|&#x27;)(\p{L})/gu, '$1’$2')}"`);
  return html.slice(0, i) + corps.map((p) => (p.startsWith('<') ? attr(p) : (lang === 'fr' ? typoTexte(typoTous(p, lang)) : typoTous(p, lang)))).join('');
}
export default function typoFr() {
  return { name: 'typo-fr', hooks: { 'astro:build:done': ({ dir }) => {
    const racine = fileURLToPath(dir); let n = 0;
    (function w(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name);
      if (f.isDirectory()) w(p); else if (f.name.endsWith('.html')) { const s = fs.readFileSync(p, 'utf8');
        const lang = (s.match(/<html[^>]*lang="([a-z]+)/) || [])[1] || 'fr'; const r = typoHtml(s, lang); if (r !== s) { fs.writeFileSync(p, r); n++; } } } })(racine);
    console.log(`typo-fr : ponctuation française corrigée dans ${n} pages`);
  } } };
}
