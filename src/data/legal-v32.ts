/**
 * Mentions légales et politique de confidentialité SB Design Riviera (07/12, demande de Dino : « on ajuste les pages, il faut les recréer »).
 * Le site d'origine n'avait que deux libellés sans page. Rien n'est inventé : toute information absente des sources
 * (CLAUDE.md du dépôt, page contact, formulaires) est marquée [À COMPLÉTER].
 * ⚠ CLAUDE.md du dépôt : « Mentions légales : ne pas toucher sans accord de Sébastien » → textes à faire valider par Seb (mail final).
 */
import type { Locale } from '@i18n/languages';

type Blocs = [string, string][];
const AC = { fr: '[À COMPLÉTER]', en: '[TO BE COMPLETED]', it: '[DA COMPLETARE]' };

export const legalTitres = {
  mentions: { fr: 'Mentions légales', en: 'Legal notice', it: 'Note legali' },
  confidentialite: { fr: 'Confidentialité', en: 'Privacy policy', it: 'Privacy' },
};
export const legalDescriptions = {
  mentions: {
    fr: 'Mentions légales du site SB Design Riviera : éditeur, hébergement, propriété intellectuelle.',
    en: 'Legal notice of the SB Design Riviera website: publisher, hosting, intellectual property.',
    it: 'Note legali del sito SB Design Riviera: editore, hosting, proprietà intellettuale.',
  },
  confidentialite: {
    fr: 'Politique de confidentialité de SB Design Riviera : données collectées, utilisation, durée de conservation et vos droits.',
    en: 'SB Design Riviera privacy policy: data collected, use, retention period and your rights.',
    it: 'Informativa sulla privacy di SB Design Riviera: dati raccolti, utilizzo, conservazione e diritti.',
  },
};

export function mentions(lang: Locale): Blocs {
  const a = AC[lang];
  return {
    fr: [
      ['Éditeur du site', `SB DESIGN (marque SB Design Riviera), groupe STUDIO B HOLDING<br>Forme juridique et capital : ${a}<br>Adresse (page contact) : 8 rue Pierre et Marie Curie, 69680 Chassieu, France — siège social : ${a}<br>Téléphone : +33 6 09 45 92 45<br>E-mail : <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a><br>SIRET / RCS : ${a}<br>TVA intracommunautaire : ${a}<br>Directeur de la publication : ${a}`],
      ['Hébergement', `Netlify, Inc. — <a href="https://www.netlify.com">www.netlify.com</a><br>Adresse : ${a}`],
      ['Propriété intellectuelle', 'L’ensemble du contenu de ce site (textes, photographies, plans, vues 3D, logos) est la propriété de SB Design Riviera ou de ses partenaires, sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, est interdite sans autorisation écrite préalable.'],
      ['Données personnelles', 'Les informations envoyées par les formulaires du site servent uniquement à répondre à votre demande. Le détail figure dans notre <a href="/confidentialite/">politique de confidentialité</a>.'],
    ],
    en: [
      ['Site publisher', `SB DESIGN (SB Design Riviera brand), STUDIO B HOLDING group<br>Legal form and share capital: ${a}<br>Address (contact page): 8 rue Pierre et Marie Curie, 69680 Chassieu, France — registered office: ${a}<br>Phone: +33 6 09 45 92 45<br>Email: <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a><br>SIRET / Trade register: ${a}<br>EU VAT number: ${a}<br>Publication director: ${a}`],
      ['Hosting', `Netlify, Inc. — <a href="https://www.netlify.com">www.netlify.com</a><br>Address: ${a}`],
      ['Intellectual property', 'All content on this website (text, photographs, plans, 3D views, logos) is the property of SB Design Riviera or its partners, unless otherwise stated. Any reproduction, representation or distribution, in whole or in part, is prohibited without prior written permission.'],
      ['Personal data', 'Information sent through the website forms is used only to answer your request. Details are given in our <a href="/en/confidentialite/">privacy policy</a>.'],
    ],
    it: [
      ['Editore del sito', `SB DESIGN (marchio SB Design Riviera), gruppo STUDIO B HOLDING<br>Forma giuridica e capitale sociale: ${a}<br>Indirizzo (pagina contatti): 8 rue Pierre et Marie Curie, 69680 Chassieu, Francia — sede legale: ${a}<br>Telefono: +33 6 09 45 92 45<br>E-mail: <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a><br>SIRET / Registro delle imprese: ${a}<br>Partita IVA intracomunitaria: ${a}<br>Direttore della pubblicazione: ${a}`],
      ['Hosting', `Netlify, Inc. — <a href="https://www.netlify.com">www.netlify.com</a><br>Indirizzo: ${a}`],
      ['Proprietà intellettuale', 'Tutti i contenuti di questo sito (testi, fotografie, piante, viste 3D, loghi) sono di proprietà di SB Design Riviera o dei suoi partner, salvo diversa indicazione. È vietata qualsiasi riproduzione, rappresentazione o diffusione, totale o parziale, senza autorizzazione scritta preventiva.'],
      ['Dati personali', 'Le informazioni inviate tramite i moduli del sito servono unicamente a rispondere alla vostra richiesta. I dettagli sono indicati nella nostra <a href="/it/confidentialite/">informativa sulla privacy</a>.'],
    ],
  }[lang] as Blocs;
}

export function confidentialite(lang: Locale): Blocs {
  const a = AC[lang];
  return {
    fr: [
      ['Responsable du traitement', 'SB DESIGN (SB Design Riviera), 8 rue Pierre et Marie Curie, 69680 Chassieu, France — <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a>.'],
      ['Données collectées', 'Par le formulaire de contact : nom, prénom, téléphone, e-mail, informations sur votre projet (nature des travaux, avancement, code postal du bien, date de démarrage souhaitée, budget envisagé) et votre message. Par le formulaire de l’espace agences : les coordonnées de l’agence et les informations et documents sur le bien que vous nous transmettez. Avec chaque formulaire sont aussi envoyées des informations techniques sur votre visite (page d’arrivée, site d’origine, paramètres de campagne publicitaire, nombre de visites, identifiants de mesure Google et Meta, navigateur), conservées dans votre navigateur (stockage local).'],
      ['Utilisation', 'Ces informations servent uniquement à répondre à votre demande, à préparer un rendez-vous ou une proposition, et à suivre notre échange. Elles ne sont ni vendues ni cédées [À VALIDER].'],
      ['Destinataires', `L’équipe SB Design Riviera. Les formulaires sont transmis par notre hébergeur (Netlify) et enregistrés dans notre outil de suivi des demandes (Pipedrive). Autres prestataires : ${a}`],
      ['Mesure d’audience', `Le site utilise Google Tag Manager pour la mesure d’audience et le suivi de nos campagnes. Outils chargés et gestion du consentement aux cookies : ${a}`],
      ['Durée de conservation', `${a} (la CNIL recommande au plus 3 ans après le dernier contact pour une demande sans suite).`],
      ['Vos droits', 'Vous pouvez accéder à vos données, les faire corriger ou effacer, vous opposer à leur utilisation, en limiter l’usage ou demander leur portabilité en écrivant à <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a>. Vous pouvez aussi adresser une réclamation à la CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>).'],
    ],
    en: [
      ['Data controller', 'SB DESIGN (SB Design Riviera), 8 rue Pierre et Marie Curie, 69680 Chassieu, France — <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a>.'],
      ['Data collected', 'Through the contact form: last name, first name, phone, email, information about your project (type of work, project stage, postcode of the property, desired start date, intended budget) and your message. Through the agents’ area form: the agency’s contact details and the information and documents about the property that you send us. Each form also sends technical information about your visit (landing page, referring site, advertising campaign parameters, number of visits, Google and Meta measurement identifiers, browser), kept in your browser (local storage).'],
      ['Use', 'This information is used only to answer your request, prepare a meeting or a proposal, and follow up on our exchange. It is never sold or transferred [TO BE CONFIRMED].'],
      ['Recipients', `The SB Design Riviera team. Forms are transmitted by our host (Netlify) and stored in our request tracking tool (Pipedrive). Other providers: ${a}`],
      ['Audience measurement', `The website uses Google Tag Manager for audience measurement and campaign tracking. Tools loaded and cookie consent management: ${a}`],
      ['Retention period', `${a} (the French data protection authority, CNIL, recommends at most 3 years after the last contact for a request that did not go further).`],
      ['Your rights', 'You may access your data, have it corrected or erased, object to its use, restrict it or request its portability by writing to <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a>. You may also lodge a complaint with the CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>).'],
    ],
    it: [
      ['Titolare del trattamento', 'SB DESIGN (SB Design Riviera), 8 rue Pierre et Marie Curie, 69680 Chassieu, Francia — <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a>.'],
      ['Dati raccolti', 'Tramite il modulo di contatto: cognome, nome, telefono, e-mail, informazioni sul vostro progetto (tipo di lavori, stato del progetto, codice postale dell’immobile, data di inizio desiderata, budget previsto) e il vostro messaggio. Tramite il modulo dell’area agenzie: i recapiti dell’agenzia e le informazioni e i documenti sull’immobile che ci inviate. Con ogni modulo vengono inviate anche informazioni tecniche sulla visita (pagina di arrivo, sito di provenienza, parametri delle campagne pubblicitarie, numero di visite, identificativi di misurazione Google e Meta, browser), conservate nel vostro browser (memoria locale).'],
      ['Utilizzo', 'Queste informazioni servono unicamente a rispondere alla vostra richiesta, a preparare un appuntamento o una proposta e a seguire il nostro scambio. Non vengono né vendute né cedute [DA CONFERMARE].'],
      ['Destinatari', `Il team SB Design Riviera. I moduli sono trasmessi dal nostro hosting (Netlify) e registrati nel nostro strumento di gestione delle richieste (Pipedrive). Altri fornitori: ${a}`],
      ['Misura dell’audience', `Il sito utilizza Google Tag Manager per la misura dell’audience e il monitoraggio delle campagne. Strumenti caricati e gestione del consenso ai cookie: ${a}`],
      ['Durata di conservazione', `${a} (la CNIL, autorità francese per la protezione dei dati, raccomanda al massimo 3 anni dall’ultimo contatto per una richiesta senza seguito).`],
      ['I vostri diritti', 'Potete accedere ai vostri dati, farli correggere o cancellare, opporvi al loro utilizzo, limitarne l’uso o chiederne la portabilità scrivendo a <a href="mailto:info@sbdesign.fr">info@sbdesign.fr</a>. Potete anche presentare un reclamo alla CNIL (<a href="https://www.cnil.fr">www.cnil.fr</a>).'],
    ],
  }[lang] as Blocs;
}
