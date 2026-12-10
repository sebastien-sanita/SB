/**
 * Mentions légales et politique de confidentialité (08/12, Dino : « corrige toutes les mentions légales et confidentialité sur les trois sites »).
 * Société : annuaire-entreprises.data.gouv.fr (08/12) ; hébergeur Netlify (adresse : netlify.com/privacy) ; textes communs aux 3 sites.
 * Bandeau de consentement aux cookies : à installer par Seb (GTM).
 */
import type { Locale } from '@i18n/languages';

type Blocs = [string, string][];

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

const MENTIONS: Record<string, Blocs> = {
 "fr": [
  [
   "Éditeur du site",
   "SB DESIGN (marque SB Design Riviera), société à responsabilité limitée (SARL) au capital de 10 000 €<br>Siège social : 8 rue Pierre et Marie Curie, 69680 Chassieu, France<br>RCS Lyon 478 370 729<br>SIRET 478 370 729 00012<br>Téléphone : +33 6 09 45 92 45<br>E-mail : <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>"
  ],
  [
   "Publication",
   "Directeurs de la publication : Savério et Roberto Bisciglia, gérants<br>Création du site et référencement : Dino Bisciglia"
  ],
  [
   "Hébergement",
   "Netlify, Inc.<br>101 2nd Street, San Francisco, CA 94105, États-Unis<br><a href=\"https://www.netlify.com\">www.netlify.com</a>"
  ],
  [
   "Propriété intellectuelle",
   "L’ensemble du contenu de ce site (textes, photographies, plans, vues 3D, logos) est la propriété de SB Design Riviera ou de ses partenaires, sauf mention contraire. Toute reproduction, représentation ou diffusion, totale ou partielle, est interdite sans autorisation écrite préalable."
  ],
  [
   "Données personnelles et cookies",
   "Les informations envoyées par les formulaires du site servent uniquement à répondre à votre demande. Le détail (données, destinataires, durée de conservation, cookies, vos droits) figure dans notre <a href=\"/confidentialite/\">politique de confidentialité</a>."
  ]
 ],
 "en": [
  [
   "Site publisher",
   "SB DESIGN (SB Design Riviera brand), private limited company (SARL) with a share capital of €10,000<br>Registered office: 8 rue Pierre et Marie Curie, 69680 Chassieu, France<br>Lyon Trade and Companies Register (RCS) 478 370 729<br>SIRET 478 370 729 00012<br>Phone: +33 6 09 45 92 45<br>Email: <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>"
  ],
  [
   "Publication",
   "Publication directors: Savério and Roberto Bisciglia, managing partners<br>Website design and SEO: Dino Bisciglia"
  ],
  [
   "Hosting",
   "Netlify, Inc.<br>101 2nd Street, San Francisco, CA 94105, United States<br><a href=\"https://www.netlify.com\">www.netlify.com</a>"
  ],
  [
   "Intellectual property",
   "All content on this website (text, photographs, plans, 3D views, logos) is the property of SB Design Riviera or its partners, unless otherwise stated. Any reproduction, representation or distribution, in whole or in part, is prohibited without prior written permission."
  ],
  [
   "Personal data and cookies",
   "Information sent through the website forms is used only to answer your request. Details (data, recipients, retention period, cookies, your rights) are given in our <a href=\"/en/confidentialite/\">privacy policy</a>."
  ]
 ],
 "it": [
  [
   "Editore del sito",
   "SB DESIGN (marchio SB Design Riviera), société à responsabilité limitée (SARL) con capitale sociale di 10.000 €<br>Sede legale: 8 rue Pierre et Marie Curie, 69680 Chassieu, Francia<br>Registro delle imprese (RCS) di Lione 478 370 729<br>SIRET 478 370 729 00012<br>Telefono: +33 6 09 45 92 45<br>E-mail: <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>"
  ],
  [
   "Pubblicazione",
   "Direttori della pubblicazione: Savério e Roberto Bisciglia, soci amministratori<br>Creazione del sito e posizionamento: Dino Bisciglia"
  ],
  [
   "Hosting",
   "Netlify, Inc.<br>101 2nd Street, San Francisco, CA 94105, Stati Uniti<br><a href=\"https://www.netlify.com\">www.netlify.com</a>"
  ],
  [
   "Proprietà intellettuale",
   "Tutti i contenuti di questo sito (testi, fotografie, piante, viste 3D, loghi) sono di proprietà di SB Design Riviera o dei suoi partner, salvo diversa indicazione. È vietata qualsiasi riproduzione, rappresentazione o diffusione, totale o parziale, senza autorizzazione scritta preventiva."
  ],
  [
   "Dati personali e cookie",
   "Le informazioni inviate tramite i moduli del sito servono unicamente a rispondere alla vostra richiesta. I dettagli (dati, destinatari, conservazione, cookie, diritti) sono indicati nella nostra <a href=\"/it/confidentialite/\">informativa sulla privacy</a>."
  ]
 ]
};
const CONF: Record<string, Blocs> = {
 "fr": [
  [
   "Responsable du traitement",
   "SB DESIGN (SB Design Riviera), 8 rue Pierre et Marie Curie, 69680 Chassieu, France, <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>"
  ],
  [
   "Données collectées",
   "Par le formulaire de contact : nom, prénom, téléphone, e-mail, informations sur votre projet (nature des travaux, avancement, code postal du bien, date de démarrage souhaitée, budget envisagé) et votre message. Par le formulaire de l’espace agences : les coordonnées de l’agence et les informations et documents sur le bien que vous nous transmettez. Avec chaque formulaire sont aussi envoyées des informations techniques sur votre visite (page d’arrivée, site d’origine, paramètres de campagne publicitaire, nombre de visites, identifiants de mesure Google et Meta, navigateur), conservées dans votre navigateur (stockage local)."
  ],
  [
   "Utilisation",
   "Ces informations servent uniquement à répondre à votre demande, à préparer un rendez-vous ou une proposition, et à suivre notre échange. Ce traitement repose sur votre demande (mesures préalables à un contrat) et sur notre intérêt légitime à suivre nos échanges. Vos données ne sont ni vendues ni louées."
  ],
  [
   "Destinataires",
   "L’équipe SB Design Riviera, ainsi que nos prestataires techniques, qui n’agissent que pour notre compte : Netlify (hébergement du site et transmission des formulaires), Pipedrive (suivi des demandes), Google (Tag Manager, mesure d’audience et suivi publicitaire) et Meta (suivi publicitaire)."
  ],
  [
   "Transferts hors de l’Union européenne",
   "Certains de ces prestataires sont établis aux États-Unis. Ces transferts sont encadrés par le cadre de protection des données UE–États-Unis (Data Privacy Framework) ou par les clauses contractuelles types de la Commission européenne."
  ],
  [
   "Cookies et mesure d’audience",
   "Le site utilise Google Tag Manager, qui charge des outils de mesure d’audience (Google Analytics) et de suivi de nos campagnes publicitaires (Google, Meta). Ces outils peuvent déposer des cookies sur votre appareil. Vous pouvez les refuser ou les supprimer à tout moment depuis les réglages de votre navigateur, sans que cela vous empêche d’utiliser le site."
  ],
  [
   "Durée de conservation",
   "Demande sans suite : 3 ans à compter du dernier contact. Client : pendant toute la durée de la relation, puis le temps imposé par nos obligations légales (comptabilité, garanties). Cookies : 13 mois au plus."
  ],
  [
   "Vos droits",
   "Vous pouvez accéder à vos données, les faire corriger ou effacer, vous opposer à leur utilisation, en limiter l’usage ou demander leur portabilité en écrivant à <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>. Vous pouvez aussi adresser une réclamation à la CNIL (<a href=\"https://www.cnil.fr\">www.cnil.fr</a>)."
  ]
 ],
 "en": [
  [
   "Data controller",
   "SB DESIGN (SB Design Riviera), 8 rue Pierre et Marie Curie, 69680 Chassieu, France, <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>"
  ],
  [
   "Data collected",
   "Through the contact form: last name, first name, phone, email, information about your project (type of work, project stage, postcode of the property, desired start date, intended budget) and your message. Through the agents’ area form: the agency’s contact details and the information and documents about the property that you send us. Each form also sends technical information about your visit (landing page, referring site, advertising campaign parameters, number of visits, Google and Meta measurement identifiers, browser), kept in your browser (local storage)."
  ],
  [
   "Use",
   "This information is used only to answer your request, prepare a meeting or a proposal, and follow up on our exchange. This processing is based on your request (steps prior to a contract) and on our legitimate interest in following up on our exchanges. Your data is never sold or rented."
  ],
  [
   "Recipients",
   "The SB Design Riviera team, as well as our technical providers, who act only on our behalf: Netlify (website hosting and form transmission), Pipedrive (request tracking), Google (Tag Manager, audience measurement and advertising tracking) and Meta (advertising tracking)."
  ],
  [
   "Transfers outside the European Union",
   "Some of these providers are based in the United States. These transfers are governed by the EU–US Data Privacy Framework or by the European Commission’s standard contractual clauses."
  ],
  [
   "Cookies and audience measurement",
   "The website uses Google Tag Manager, which loads audience measurement tools (Google Analytics) and tracking tools for our advertising campaigns (Google, Meta). These tools may place cookies on your device. You can refuse or delete them at any time in your browser settings; you can still use the website."
  ],
  [
   "Retention period",
   "Request that did not go further: 3 years from the last contact. Clients: for the whole relationship, then for the period required by our legal obligations (accounting, warranties). Cookies: 13 months at most."
  ],
  [
   "Your rights",
   "You may access your data, have it corrected or erased, object to its use, restrict it or request its portability by writing to <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>. You may also lodge a complaint with the French data protection authority, CNIL (<a href=\"https://www.cnil.fr\">www.cnil.fr</a>)."
  ]
 ],
 "it": [
  [
   "Titolare del trattamento",
   "SB DESIGN (SB Design Riviera), 8 rue Pierre et Marie Curie, 69680 Chassieu, Francia, <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>"
  ],
  [
   "Dati raccolti",
   "Tramite il modulo di contatto: cognome, nome, telefono, e-mail, informazioni sul vostro progetto (tipo di lavori, stato del progetto, codice postale dell’immobile, data di inizio desiderata, budget previsto) e il vostro messaggio. Tramite il modulo dell’area agenzie: i recapiti dell’agenzia e le informazioni e i documenti sull’immobile che ci inviate. Con ogni modulo vengono inviate anche informazioni tecniche sulla visita (pagina di arrivo, sito di provenienza, parametri delle campagne pubblicitarie, numero di visite, identificativi di misurazione Google e Meta, browser), conservate nel vostro browser (memoria locale)."
  ],
  [
   "Utilizzo",
   "Queste informazioni servono unicamente a rispondere alla vostra richiesta, a preparare un appuntamento o una proposta e a seguire il nostro scambio. Il trattamento si basa sulla vostra richiesta (misure precontrattuali) e sul nostro legittimo interesse a seguire i nostri scambi. I vostri dati non vengono né venduti né affittati."
  ],
  [
   "Destinatari",
   "Il team SB Design Riviera e i nostri fornitori tecnici, che agiscono solo per nostro conto: Netlify (hosting del sito e trasmissione dei moduli), Pipedrive (gestione delle richieste), Google (Tag Manager, misura dell’audience e monitoraggio pubblicitario) e Meta (monitoraggio pubblicitario)."
  ],
  [
   "Trasferimenti fuori dall’Unione europea",
   "Alcuni di questi fornitori hanno sede negli Stati Uniti. Questi trasferimenti sono regolati dal quadro UE–USA per la protezione dei dati (Data Privacy Framework) o dalle clausole contrattuali tipo della Commissione europea."
  ],
  [
   "Cookie e misura dell’audience",
   "Il sito utilizza Google Tag Manager, che carica strumenti di misura dell’audience (Google Analytics) e di monitoraggio delle nostre campagne pubblicitarie (Google, Meta). Questi strumenti possono installare cookie sul vostro dispositivo. Potete rifiutarli o cancellarli in qualsiasi momento dalle impostazioni del browser, continuando a utilizzare il sito."
  ],
  [
   "Durata di conservazione",
   "Richiesta senza seguito: 3 anni dall’ultimo contatto. Clienti: per tutta la durata del rapporto, poi per il periodo imposto dagli obblighi di legge (contabilità, garanzie). Cookie: al massimo 13 mesi."
  ],
  [
   "I vostri diritti",
   "Potete accedere ai vostri dati, farli correggere o cancellare, opporvi al loro utilizzo, limitarne l’uso o chiederne la portabilità scrivendo a <a href=\"mailto:info@sbdesign.fr\">info@sbdesign.fr</a>. Potete anche presentare un reclamo alla CNIL, autorità francese per la protezione dei dati (<a href=\"https://www.cnil.fr\">www.cnil.fr</a>)."
  ]
 ]
};
export function mentions(lang: Locale): Blocs { return MENTIONS[lang]; }
export function confidentialite(lang: Locale): Blocs { return CONF[lang]; }
