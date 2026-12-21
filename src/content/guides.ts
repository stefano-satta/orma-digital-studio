import type { FaqEntry } from "./faq";
import { photos, type Photo } from "./images";

/**
 * Guide della sezione Risorse (/risorse e /risorse/<slug>).
 * Ogni guida ha anche una cartella con page.tsx in app/(site)/risorse/: senza, il link risponde 404.
 * Nei testi si possono usare **grassetto** e [link](/percorso oppure https://…): li rende RichText.
 * Dati e regole citati vanno ricontrollati sulle fonti a ogni revisione, aggiornando `updatedAt`.
 */

export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "checklist"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "highlight"; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

export type GuideSection = { id: string; heading: string; blocks: GuideBlock[] };

export type Guide = {
  slug: string;
  /** Etichetta breve per breadcrumb ed elenchi. */
  topic: string;
  /** Title SEO (il template aggiunge " · ORMA"): ~50 caratteri. */
  metaTitle: string;
  /** Meta description: massimo ~155 caratteri. */
  metaDescription: string;
  h1: string;
  lead: string;
  /** Date ISO (AAAA-MM-GG), usate in pagina, nella sitemap e nel JSON-LD. */
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  image: Photo;
  sections: GuideSection[];
  faqs: FaqEntry[];
  sources: { label: string; href: string }[];
  /** Nota in coda alle fonti (es. testi che citano norme). */
  disclaimer?: string;
  /** Pagine servizio che rimandano a questa guida. */
  relatedServiceSlugs: string[];
  cta: { text: string; label: string; serviceId: string };
};

const paragraph = (text: string): GuideBlock => ({ type: "paragraph", text });
const list = (...items: string[]): GuideBlock => ({ type: "list", items });
const steps = (...items: string[]): GuideBlock => ({ type: "list", items, ordered: true });

export const guides: Guide[] = [
  {
    slug: "google-maps-bb-hotel-sardegna",
    topic: "Google Maps",
    metaTitle: "Google Maps per B&B e hotel in Sardegna: la guida",
    metaDescription:
      "Come funziona la scheda Google per una struttura ricettiva in Sardegna: chi può averla, cosa compilare, recensioni, stagionalità ed errori da evitare.",
    h1: "Come far trovare B&B e hotel in Sardegna su Google Maps",
    lead: "Chi cerca «B&B centro storico Alghero» vede spesso una mappa e alcune strutture prima ancora dei siti. Per comparire lì serve un Profilo dell'attività su Google: è gratuito, ma non tutte le strutture possono averlo e compilarlo a metà serve a poco.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingMinutes: 4,
    image: photos.hospitalityTypes.bnb,
    sections: [
      {
        id: "chi-puo-averla",
        heading: "La tua struttura può avere una scheda?",
        blocks: [
          paragraph(
            "Hotel e B&B che accolgono gli ospiti di persona possono di norma averla. Per le case vacanza il discorso cambia: Google inserisce le proprietà in affitto, case vacanza comprese, tra le [attività non idonee](https://support.google.com/business/answer/13763036?hl=it).",
          ),
          paragraph(
            "Se gestisci una casa vacanza, creare comunque la scheda espone al rischio di vederla sospesa. Le strade più solide sono altre: un [sito proprio](/servizi/siti-web-strutture-ricettive) con pagine sulla zona e la presenza su Google attraverso i portali e i software di prenotazione collegati. Un'agenzia che gestisce più case può valutare una scheda per il proprio ufficio aperto al pubblico, non una per ogni casa.",
          ),
        ],
      },
      {
        id: "come-sceglie-google",
        heading: "Come Google sceglie chi mostrare",
        blocks: [
          paragraph("Google indica [tre fattori principali](https://support.google.com/business/answer/7091?hl=it):"),
          list(
            "**Pertinenza:** quanto la scheda corrisponde alla ricerca. Informazioni complete aiutano Google a capirla.",
            "**Distanza:** quanto la struttura è vicina a chi cerca o al luogo cercato. Su questo non si può intervenire.",
            "**Evidenza:** quanto la struttura è conosciuta. Contano anche le recensioni e i link da altri siti.",
          ),
          paragraph(
            "Non è possibile acquistare un posizionamento migliore nei risultati locali. Si può lavorare bene su pertinenza ed evidenza.",
          ),
        ],
      },
      {
        id: "cosa-compilare",
        heading: "Cosa compilare, in ordine",
        blocks: [
          steps(
            "**Nome.** Quello reale, uguale all'insegna. «B&B Il Mirto» va bene, «B&B Il Mirto Alghero vicino spiaggia economico» no: aggiungere parole al nome può portare alla sospensione.",
            "**Categoria principale.** La più precisa tra quelle disponibili per la tua struttura.",
            "**Posizione.** Controlla il segnaposto sulla mappa, soprattutto in campagna. Prova il percorso dal telefono, come farebbe un ospite.",
            "**Dettagli hotel.** Se la voce è disponibile, da «Modifica profilo» puoi indicare servizi e comfort: parcheggio, colazione, animali, aria condizionata.",
            "**Sito e telefono.** Il link deve portare al tuo sito, non alla pagina di un portale. Nome, indirizzo e numero devono coincidere ovunque.",
            "**Foto.** Esterno e ingresso, per farsi riconoscere all'arrivo. Poi camere, bagni, colazione e spazi comuni, come sono oggi. Se le immagini sono vecchie, uno [shooting della struttura](/servizi/fotografia-strutture-ricettive) serve alla scheda, al sito e ai portali.",
          ),
        ],
      },
      {
        id: "chiusura-invernale",
        heading: "Se la struttura chiude d'inverno",
        blocks: [
          paragraph(
            "Le attività stagionali possono avere una scheda, a condizione che l'insegna resti esposta tutto l'anno. Indica gli orari della stagione e scrivi nella descrizione in quali mesi la struttura è aperta. Prima della riapertura ricontrolla orari, telefono e foto.",
          ),
        ],
      },
      {
        id: "recensioni",
        heading: "Recensioni: cosa si può chiedere",
        blocks: [
          paragraph(
            "Puoi invitare gli ospiti a lasciare una recensione con un link o un codice QR creato dalla scheda. Il momento naturale è la partenza, oppure il messaggio di ringraziamento del giorno dopo. Non puoi offrire sconti o omaggi in cambio: [Google vieta gli incentivi](https://support.google.com/business/answer/3474122?hl=it).",
          ),
          paragraph("Un messaggio semplice basta:"),
          {
            type: "quote",
            text: "Grazie per il vostro soggiorno. Se vi va, una recensione su Google aiuta altri viaggiatori a conoscere la struttura: [link della scheda]. A presto!",
          },
          paragraph(
            "Quando rispondi, cita un dettaglio del soggiorno e usa la lingua dell'ospite. A una critica rispondi con i fatti e con quello che è cambiato.",
          ),
        ],
      },
      {
        id: "scheda-e-sito",
        heading: "Scheda e sito lavorano insieme",
        blocks: [
          paragraph(
            "La scheda dice dove sei e cosa offri. Il sito spiega il resto: le camere, la strada per arrivare, le spiagge vicine, i periodi di apertura. Una pagina che risponde a «dove parcheggiare» o «quanto dista il mare» aiuta gli ospiti e chiarisce a Google in quale zona e per quali ricerche la struttura è rilevante.",
          ),
          paragraph(
            "Se ricevi molti ospiti stranieri, il passo successivo è capire [in quali lingue tradurre il sito](/risorse/sito-multilingua-hotel-sardegna).",
          ),
        ],
      },
      {
        id: "controllo",
        heading: "Controllo in dieci minuti",
        blocks: [
          {
            type: "checklist",
            items: [
              "La struttura rientra tra quelle ammesse da Google",
              "Il nome è identico all'insegna, senza parole aggiunte",
              "Il segnaposto porta all'ingresso giusto",
              "Il link apre il tuo sito, da telefono",
              "I mesi di apertura sono aggiornati",
              "Le foto mostrano la struttura com'è oggi",
              "Le ultime recensioni hanno una risposta",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "La scheda Google è gratuita?",
        answer: "Sì. Creare e gestire un Profilo dell'attività su Google non costa nulla.",
      },
      {
        question: "Una casa vacanza può avere la scheda Google?",
        answer: "In generale no: Google inserisce le case vacanza tra gli esempi di attività non idonee.",
      },
      {
        question: "Quanto tempo serve per vedere i risultati?",
        answer:
          "Non esiste un tempo garantito. Dipende dalla zona, dalla concorrenza, dalle recensioni e da quanto sono complete le informazioni.",
      },
    ],
    sources: [
      { label: "Google: idoneità delle attività", href: "https://support.google.com/business/answer/13763036?hl=it" },
      { label: "Google: posizionamento locale", href: "https://support.google.com/business/answer/7091?hl=it" },
      { label: "Google: linee guida su nome e orari", href: "https://support.google.com/business/answer/3038177?hl=it" },
      { label: "Google: dettagli dell'hotel", href: "https://support.google.com/business/answer/9177958?hl=it" },
      { label: "Google: richiedere recensioni", href: "https://support.google.com/business/answer/3474122?hl=it" },
    ],
    relatedServiceSlugs: ["seo-strutture-ricettive"],
    cta: {
      text: "Vuoi capire come appare oggi la tua struttura su Google? Si parte da lì, con una conversazione gratuita e senza impegno.",
      label: "Parliamo della tua visibilità",
      serviceId: "digital-growth",
    },
  },
  {
    slug: "prenotazioni-dirette-sardegna",
    topic: "Prenotazioni dirette",
    metaTitle: "Prenotazioni dirette per B&B e hotel in Sardegna",
    metaDescription:
      "Quanto costano davvero le commissioni, cosa puoi offrire a chi prenota dal tuo sito e come costruire un canale diretto senza abbandonare i portali.",
    h1: "Prenotazioni dirette: come dipendere meno da Booking",
    lead: "I portali portano ospiti che altrimenti potrebbero non trovarti, e per questo hanno un costo. L'obiettivo non è cancellarsi: è fare in modo che chi già conosce il tuo nome possa prenotare direttamente da te.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingMinutes: 4,
    image: photos.hospitalityTypes.guestHouse,
    sections: [
      {
        id: "quanto-costa",
        heading: "Quanto ti costa oggi un portale",
        blocks: [
          paragraph("Prendi l'estratto dell'ultima stagione e fai due conti:"),
          { type: "highlight", text: "Totale prenotato sul portale × percentuale di commissione = costo annuo" },
          paragraph(
            "Un esempio con numeri inventati: 20.000 € di prenotazioni al 15% fanno 3.000 € di commissioni. Se dieci soggiorni da 400 € arrivassero direttamente, la commissione evitata sarebbe di 600 €.",
          ),
          paragraph(
            "Usa la percentuale scritta nel tuo contratto e togli dal risparmio i costi del canale diretto: sito, motore di prenotazione, pagamenti e tempo per rispondere.",
          ),
        ],
      },
      {
        id: "prezzo-migliore",
        heading: "Puoi offrire un prezzo migliore sul tuo sito?",
        blocks: [
          paragraph(
            "Sì. Dal 14 novembre 2024, in base al Digital Markets Act europeo, [Booking.com deve permettere alle strutture](https://digital-markets-act.ec.europa.eu/booking-must-comply-all-relevant-obligations-under-digital-markets-act-2024-11-14_en) di proporre prezzi e condizioni migliori su altri canali, sito proprio compreso.",
          ),
          paragraph(
            "Prima di cambiare le tariffe, rileggi le condizioni dei programmi facoltativi a cui aderisci. E ricorda che lo sconto non è l'unica leva. Puoi offrire:",
          ),
          list(
            "cancellazione più flessibile",
            "colazione o parcheggio inclusi",
            "check-out posticipato, quando possibile",
            "scelta della camera",
            "un contatto diretto prima dell'arrivo",
          ),
        ],
      },
      {
        id: "percorso-ospite",
        heading: "Il percorso di chi ti ha già trovato",
        blocks: [
          paragraph(
            "Può capitare che un ospite scopra una struttura su un portale e poi ne cerchi il nome su Google. Prova a fare lo stesso dal telefono, in navigazione privata, e rispondi a queste domande:",
          ),
          steps(
            "Il tuo sito compare cercando il nome della struttura e il paese?",
            "Si capisce subito dove ti trovi e che tipo di struttura è?",
            "Le foto sono almeno belle quanto quelle sul portale?",
            "Il vantaggio di prenotare direttamente è scritto in modo chiaro?",
            "Si può chiedere disponibilità in meno di un minuto?",
          ),
          paragraph(
            "Il primo «no» è il punto da cui partire. Se non compari nemmeno su Maps, la guida alla [scheda Google per B&B e hotel](/risorse/google-maps-bb-hotel-sardegna) spiega cosa controllare.",
          ),
        ],
      },
      {
        id: "motore-o-modulo",
        heading: "Motore di prenotazione o modulo di richiesta?",
        blocks: [
          paragraph(
            "**Un modulo o WhatsApp** può bastare con poche camere, se rispondi in fretta e aggiorni il calendario a mano senza errori.",
          ),
          paragraph(
            "**Un motore di prenotazione** ha senso quando gestisci più camere, vendi su più portali o ricevi richieste mentre non puoi rispondere. Se usi anche i portali, verifica che i calendari siano sincronizzati per evitare doppie prenotazioni.",
          ),
          paragraph(
            "C'è un vantaggio in più: Google offre agli hotel [link di prenotazione gratuiti](https://support.google.com/hotelprices/answer/10472393?hl=it), che mostrano la tariffa del sito a chi cerca una camera. Se usi già un sistema di prenotazione, chiedi al fornitore se è collegato a Google.",
          ),
          paragraph(
            "Entrambe le soluzioni si possono integrare in un [sito per strutture ricettive](/servizi/siti-web-strutture-ricettive), anche in momenti diversi.",
          ),
        ],
      },
      {
        id: "ospiti-che-tornano",
        heading: "Gli ospiti di quest'anno possono tornare",
        blocks: [
          paragraph(
            "Chi è stato bene da te non ha bisogno di un portale per tornare. Lascia in camera un biglietto con il sito, ringrazia dopo la partenza e spiega come prenotare direttamente la volta successiva. Per inviare offerte via email o WhatsApp serve rispettare le regole sulla privacy: chiedi il consenso in modo chiaro.",
          ),
        ],
      },
      {
        id: "cin-iun",
        heading: "CIN e IUN: anche sul tuo sito",
        blocks: [
          paragraph(
            "Anche il tuo sito promuove la struttura. La legge nazionale chiede di indicare il [CIN in ogni annuncio](https://www.notiziedellascuola.it/legislazione-e-dottrina/indice-cronologico/2023/ottobre/DL_20231018_145/cap3-art13ter), ovunque pubblicato; la norma regionale prevede l'esposizione dello [IUN nella commercializzazione](https://legislazionetecnica.it/node/6465775), anche online. Riportali in un punto visibile, per esempio a fondo pagina e nella pagina delle camere.",
          ),
          paragraph("Per gli agriturismi valgono regole proprie: in caso di dubbi, il riferimento è la Regione."),
        ],
      },
      {
        id: "questo-mese",
        heading: "Da dove iniziare questo mese",
        blocks: [
          list(
            "**Settimana 1:** calcola le commissioni dell'ultima stagione.",
            "**Settimana 2:** cerca il nome della struttura e correggi ciò che non torna.",
            "**Settimana 3:** scegli un vantaggio per chi prenota direttamente e scrivilo sul sito.",
            "**Settimana 4:** prova tu a prenotare, da telefono, e segna ogni punto in cui ti fermi.",
          ),
          paragraph(
            "Poi conta ogni mese le richieste dirette e quelle diventate prenotazioni. È il dato che dice se il lavoro funziona.",
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "Conviene togliere la struttura da Booking?",
        answer:
          "Di solito non è il primo passo. Conviene prima costruire un canale diretto che funzioni e misurarne i risultati.",
      },
      {
        question: "Il prezzo sul sito può essere più basso di quello su Booking?",
        answer: "Sì, le regole europee applicabili a Booking.com dal 14 novembre 2024 lo consentono.",
      },
      {
        question: "Basta avere un sito per ricevere prenotazioni dirette?",
        answer:
          "No. Il sito deve essere trovato, spiegare bene la struttura e rendere semplice il contatto o la prenotazione.",
      },
    ],
    sources: [
      {
        label: "Commissione europea: Booking e Digital Markets Act",
        href: "https://digital-markets-act.ec.europa.eu/booking-must-comply-all-relevant-obligations-under-digital-markets-act-2024-11-14_en",
      },
      { label: "Google: link di prenotazione gratuiti", href: "https://support.google.com/hotelprices/answer/10472393?hl=it" },
      {
        label: "CIN: art. 13-ter, DL 145/2023",
        href: "https://www.notiziedellascuola.it/legislazione-e-dottrina/indice-cronologico/2023/ottobre/DL_20231018_145/cap3-art13ter",
      },
      { label: "IUN: art. 16-bis, legge regionale 16/2017", href: "https://legislazionetecnica.it/node/6465775" },
      {
        label: "Regione Sardegna: codice CIN",
        href: "https://info.sardegnaturismo.it/home-page/apri-una-struttura-ricettiva-richiedi-iun-e-cin/cin-codice-identificativo-nazionale-regione-sardegna",
      },
    ],
    disclaimer: "Le indicazioni su norme e codici sono informazioni generali, non una consulenza legale.",
    relatedServiceSlugs: ["siti-web-strutture-ricettive"],
    cta: {
      text: "Il tuo sito è pronto a ricevere richieste dirette? Una prima conversazione, gratuita e senza impegno, basta per capirlo.",
      label: "Parliamo del tuo sito",
      serviceId: "digital-presence",
    },
  },
  {
    slug: "sito-multilingua-hotel-sardegna",
    topic: "Sito multilingua",
    metaTitle: "Sito multilingua per hotel in Sardegna: quali lingue",
    metaDescription:
      "Tedesco, francese o inglese? I dati sui turisti stranieri in Sardegna e un metodo pratico per scegliere le lingue del sito e farle trovare su Google.",
    h1: "In quali lingue tradurre il sito di una struttura in Sardegna",
    lead: "L'inglese è spesso la prima scelta, ma il primo mercato straniero della Sardegna parla tedesco. Prima di tradurre tutto conviene guardare due cose: da dove arrivano i turisti nell'isola e da dove arrivano i tuoi ospiti.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingMinutes: 4,
    image: photos.sardinia.hiking,
    sections: [
      {
        id: "turisti-stranieri",
        heading: "Da dove arrivano i turisti stranieri",
        blocks: [
          paragraph(
            "Questi sono i dati 2025 dell'assessorato regionale del Turismo, [riportati dall'ANSA](https://www.ansa.it/sardegna/notizie/2026/07/23/turismo-germania-francia-e-svizzera-primi-mercati-per-la-sardegna_f07b41d1-7fa2-4c4a-bfbc-26713cbf8077.html). Le presenze sono le notti trascorse, non il numero di persone.",
          ),
          {
            type: "table",
            caption: "Presenze turistiche straniere in Sardegna, 2025",
            head: ["Paese", "Presenze 2025", "Sul 2024"],
            rows: [
              ["Germania", "oltre 3 milioni", "+19,8%"],
              ["Francia", "1,6 milioni", "+21,6%"],
              ["Svizzera", "oltre 1 milione", "n.d."],
              ["Regno Unito", "oltre 800 mila", "n.d."],
              ["Polonia", "608.903", "oltre +36%"],
              ["Stati Uniti", "quasi 400 mila", "+33,3%"],
            ],
          },
          paragraph(
            "Il tedesco serve alla Germania e a una parte della Svizzera. Il francese alla Francia e a un'altra parte della Svizzera. L'inglese copre Regno Unito e Stati Uniti e fa da lingua comune per molti altri viaggiatori.",
          ),
        ],
      },
      {
        id: "i-tuoi-ospiti",
        heading: "I tuoi ospiti contano più della media",
        blocks: [
          paragraph(
            "La media regionale non descrive la tua struttura. Recupera le prenotazioni delle ultime due stagioni e, per ogni Paese, segna:",
          ),
          steps("quante notti ha prenotato", "in quali mesi è arrivato", "in quale lingua ti ha scritto"),
          paragraph("Poi usa questa regola pratica:"),
          list(
            "**Italiano e inglese** come base, nella maggior parte dei casi.",
            "**Tedesco o francese** come terza lingua, scegliendo quella che pesa di più tra i tuoi ospiti.",
            "**Una quarta lingua** solo se puoi mantenerla aggiornata e rispondere a chi ti scrive.",
          ),
          paragraph(
            "Se parti da zero e non hai uno storico, i dati regionali suggeriscono il tedesco come prima lingua da valutare dopo l'inglese.",
          ),
        ],
      },
      {
        id: "cosa-tradurre",
        heading: "Meglio poche pagine tradotte bene",
        blocks: [
          paragraph("Non serve tradurre tutto il primo giorno. In ordine di utilità:"),
          steps(
            "pagina iniziale",
            "camere e servizi",
            "come arrivare",
            "prenotazione e condizioni",
            "dintorni e domande frequenti",
          ),
          paragraph(
            "Traduci anche ciò che si dimentica: pulsanti, modulo, messaggi di conferma, descrizioni delle foto. Una pagina in tedesco con il modulo in italiano si interrompe proprio nel momento della richiesta.",
          ),
          paragraph(
            "Uno strumento automatico può preparare una prima versione, ma serve la rilettura di chi conosce bene la lingua. Controlla soprattutto prezzi, cancellazione, orari e distanze.",
          ),
        ],
      },
      {
        id: "parole-di-ricerca",
        heading: "Non tradurre le ricerche parola per parola",
        blocks: [
          paragraph(
            "Chi cerca in un'altra lingua usa espressioni proprie. Un ospite tedesco può cercare «Ferienwohnung Sardinien», non la traduzione letterale di «casa vacanza in Sardegna». Lascia riconoscibili i nomi dei luoghi e spiega ciò che uno straniero può non conoscere: che cos'è un agriturismo, dove si trova la Gallura, quanto dista l'aeroporto.",
          ),
        ],
      },
      {
        id: "lingue-e-google",
        heading: "Come far capire le lingue a Google",
        blocks: [
          paragraph("Quattro controlli da fare con chi segue il sito:"),
          list(
            "**Un indirizzo per ogni lingua**, per esempio /en/ e /de/. [Google lo consiglia](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=it) rispetto a una pagina che cambia lingua in base al browser.",
            "**Collegamenti hreflang** tra le versioni. Devono essere [reciproci](https://developers.google.com/search/docs/specialty/international/localized-versions?hl=it): se la pagina italiana indica quella tedesca, anche la tedesca deve indicare l'italiana, altrimenti Google li ignora.",
            "**Una sola lingua per pagina**, menu compreso, senza testi affiancati.",
            "**Un selettore visibile**, con i nomi «Deutsch», «Français», «English». Le bandiere indicano Paesi, non lingue.",
          ),
          paragraph(
            "Evita di spostare automaticamente chi arriva in base alla lingua del browser: Google potrebbe non trovare tutte le versioni, e l'ospite deve poter scegliere. Sono aspetti che rientrano nella [SEO tecnica di una struttura ricettiva](/servizi/seo-strutture-ricettive).",
          ),
        ],
      },
      {
        id: "saper-rispondere",
        heading: "Tradurre significa anche saper rispondere",
        blocks: [
          paragraph(
            "Se offri una pagina in francese, qualcuno potrebbe scriverti in francese. Prepara tre risposte nella stessa lingua: disponibilità, conferma e informazioni per l'arrivo. Se poi continuerai in inglese, dillo con semplicità.",
          ),
          paragraph(
            "Quando le pagine sono pronte, il passo successivo è trasformare le visite in [prenotazioni dirette](/risorse/prenotazioni-dirette-sardegna).",
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "L'inglese basta per una struttura in Sardegna?",
        answer:
          "Può bastare per iniziare. Se una parte importante dei tuoi ospiti parla tedesco o francese, vale la pena aggiungere la loro lingua.",
      },
      {
        question: "Google considera le pagine tradotte contenuti duplicati?",
        answer:
          "No, se il contenuto principale è davvero tradotto. Il problema nasce quando si traducono solo menu e piè di pagina e il testo resta nella lingua originale.",
      },
      {
        question: "Conviene creare un sito separato per ogni lingua?",
        answer: "Per una struttura singola è di solito più semplice un solo sito con una sezione per lingua.",
      },
    ],
    sources: [
      {
        label: "ANSA: turismo in Sardegna, dati 2025",
        href: "https://www.ansa.it/sardegna/notizie/2026/07/23/turismo-germania-francia-e-svizzera-primi-mercati-per-la-sardegna_f07b41d1-7fa2-4c4a-bfbc-26713cbf8077.html",
      },
      {
        label: "Google: siti multilingue",
        href: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites?hl=it",
      },
      {
        label: "Google: versioni localizzate e hreflang",
        href: "https://developers.google.com/search/docs/specialty/international/localized-versions?hl=it",
      },
    ],
    relatedServiceSlugs: ["siti-web-strutture-ricettive", "seo-strutture-ricettive"],
    cta: {
      text: "Vuoi un sito che parli la lingua dei tuoi ospiti? Si parte da chi già viene da te, con una conversazione gratuita e senza impegno.",
      label: "Parliamo del tuo sito",
      serviceId: "digital-presence",
    },
  },
];

export const GUIDES_PATH = "/risorse";

export const guidesIndex = {
  metaTitle: "Risorse per strutture ricettive in Sardegna",
  metaDescription:
    "Guide pratiche per B&B, hotel, agriturismi e case vacanza in Sardegna: farsi trovare su Google, ricevere prenotazioni dirette, scegliere le lingue del sito.",
  lead: "Guide pratiche per chi gestisce una struttura in Sardegna: farsi trovare, ricevere richieste dirette, parlare la lingua degli ospiti. Con le fonti in fondo a ogni pagina.",
};

export function getGuide(slug: string): Guide {
  const guide = guides.find((candidate) => candidate.slug === slug);
  if (!guide) throw new Error(`Guida sconosciuta: ${slug}`);
  return guide;
}

export const guidePath = (guide: Pick<Guide, "slug">) => `${GUIDES_PATH}/${guide.slug}`;

/** Data ISO → "21 dicembre 2026". */
export const formatGuideDate = (isoDate: string) =>
  new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
