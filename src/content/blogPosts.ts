export interface BlogPostMeta {
  slug: string;
  /** Volledige, beschrijvende titel. Gerenderd als H1 en in de kaarten/RSS —
   *  mag lang zijn. Voor de <title>-tag gebruikt BlogPostLayout `seoTitle`. */
  title: string;
  /** Titel voor de <title>-tag: max 60 tekens, zoekwoord vooraan, zonder
   *  merksuffix (dat past er niet meer bij binnen de limiet). Leeg = valt terug
   *  op `title`, wat bij een lange titel afkapt in de zoekresultaten. */
  seoTitle?: string;
  /** Meta description: max 155 tekens, anders kapt Google hem af. */
  description: string;
  date: string; // ISO 8601 — publicatiedatum (datePublished)
  excerpt: string;
  tags: string[]; // gebruikt door de RSS-feed (rss.ts) als <category>, bv. voor LinkedIn-hashtags via Zapier
  /** ISO 8601 — laatste inhoudelijke update. Vul in bij een herziening: voedt
   *  dateModified (schema) en lastmod (sitemap). Leeg = valt terug op `date`. */
  updated?: string;
  /** Absolute of root-relatieve afbeeldings-URL voor het BlogPosting-schema
   *  (rich results / social cards). Leeg = valt terug op /og-image.png. */
  image?: string;
  /** Zet op true om het artikel in de 'Meest gelezen'-strip te tonen (redactioneel
   *  gekozen, max 4 worden getoond). Pas dit aan naar wat je wilt uitlichten. */
  popular?: boolean;
  /** 3-4 korte kernpunten (TL;DR). Getoond in een 'Kernpunten'-blok bovenaan het
   *  artikel — direct, citeerbaar antwoord voor lezers én AI-engines (GEO). */
  keyPoints?: string[];
  /** Redactionele hoofdcategorie (bv. 'Zonnepanelen', 'Subsidies') — los van
   *  `tags`, bedoeld voor toekomstige categoriefiltering/indeling. */
  category?: string;
  /** Vraag/antwoord-paren. Gerenderd als zichtbaar FAQ-blok + FAQPage-schema
   *  (JSON-LD) — rich results en citeerbare Q&A voor AI-engines (GEO). */
  faq?: { question: string; answer: string }[];
  /** Geschatte leestijd in minuten (woordental artikel-body / 200 wpm,
   *  afgerond, minimaal 1). Wordt automatisch berekend door de content-engine-
   *  pipeline (scripts/content-engine/) bij nieuwe artikelen; voor bestaande
   *  artikelen eenmalig gevuld door scripts/backfill-reading-time.mjs. */
  readingTimeMinutes?: number;
}

// Metadata van alle blogartikelen. Wordt gebruikt door de BlogIndex
// voor de overzichtskaarten, en door elk artikel zelf voor SEO/schema.
// Nieuw artikel toevoegen = hier een entry toevoegen + een eigen component
// in src/components/blog/, en de route registreren in App.tsx.
export const blogPosts: BlogPostMeta[] = [
  {
    slug: 'salderingsregeling-2027',
    readingTimeMinutes: 2,
    title: 'Salderingsregeling 2027: wat verandert er voor uw klanten met zonnepanelen?',
    seoTitle: 'Salderingsregeling 2027: wat verandert er voor uw klant?',
    image: '/og-verduurzaming.jpg',
  description:
      'De salderingsregeling wordt per 1 januari 2027 in één keer afgeschaft. Lees wat dit betekent voor uw terugverdientijd-berekening en adviesgesprek.',
    date: '2026-06-20',
    updated: '2026-07-06',
    excerpt:
      'De afbouw is van de baan — in plaats daarvan verdwijnt de salderingsregeling per 1 januari 2027 in één keer volledig. Wat betekent dit voor de rendementsberekening die u uw klant voorlegt?',
    tags: ['Salderingsregeling', 'Zonnepanelen', 'EnergieAdvies', 'Installatiebranche'],
    popular: true,
    keyPoints: [
      'De geleidelijke afbouw is van de baan: de salderingsregeling wordt per 1 januari 2027 in één keer volledig afgeschaft.',
      'Tot 2027 blijft teruggeleverde stroom verrekend tegen het leveringstarief; daarna geldt het lagere terugleveringstarief.',
      'Reken in offertes met een terugverdientijd over 10 of 25 jaar altijd het 2027-scenario mee, niet alleen de huidige regeling.',
      'Zelfconsumptie verhogen (warmtepomp, laadpaal, thuisbatterij) wordt na 2027 het belangrijkste rendementsargument.',
    ],
    category: 'Zonnepanelen',
  },
  {
    slug: 'btw-zonnepanelen',
    readingTimeMinutes: 3,
    title: '0% btw op zonnepanelen: wanneer geldt het nultarief, en wat moet er in de offerte staan?',
    seoTitle: '0% btw op zonnepanelen: wanneer geldt het nultarief?',
    image: '/og-zonnepanelen.jpg',
  description:
      'Sinds 1 januari 2023 geldt 0% btw op zonnepanelen op woningen. Lees wanneer het nultarief geldt, wat erbuiten valt en hoe u dit in de offerte verwerkt.',
    date: '2026-06-20',
    updated: '2026-07-11',
    excerpt:
      'Het 0%-btw-tarief op zonnepanelen scheelt uw klant direct geld op de offerte — maar alleen als aan de juiste voorwaarden is voldaan. Wanneer geldt het nultarief wel, en wanneer toch 21%?',
    tags: ['Zonnepanelen', 'BTW', 'Installatiebranche'],
    keyPoints: [
      'Sinds 1 januari 2023 geldt 0% btw op levering en installatie van zonnepanelen op of bij woningen (particulier/VvE); bedrijfsmatig vastgoed valt erbuiten.',
      'Onder het nultarief vallen panelen, omvormer, optimizers, montagemateriaal, bekabeling, installatie-uren en meterkastaanpassing.',
      'Buiten het nultarief (21%): dakversterking, thuisbatterij, laadpaal, zonneboiler en PVT-systemen — splits die apart in de offerte.',
      'Vermeld het installatieadres en het btw-tarief per regel; een onjuiste toepassing kan tot een naheffing leiden.',
    ],
    category: 'Zonnepanelen',
  },
  {
    slug: 'terugleverkosten-thuisbatterij',
    readingTimeMinutes: 4,
    title: 'Terugleverkosten: hoe rekent u ze door, en hoe compenseert een thuisbatterij dit voor uw klant?',
    seoTitle: 'Terugleverkosten doorrekenen: wat doet een thuisbatterij?',
    image: '/og-thuisbatterij.jpg',
  description:
      'Energieleveranciers rekenen terugleverkosten door. Lees hoe die worden berekend, wat de ACM hierover vaststelde, en hoe een thuisbatterij ze verlaagt.',
    date: '2026-06-22',
    updated: '2026-07-06',
    excerpt:
      'Terugleverkosten knagen aan het rendement van zonnepanelen, en de manier waarop leveranciers ze berekenen verschilt sterk. Hoe legt u dit uit aan uw klant, en welke rol speelt een thuisbatterij hierin?',
    tags: ['Terugleverkosten', 'Thuisbatterij', 'Zonnepanelen', 'Installatiebranche'],
    keyPoints: [
      'Terugleverkosten zijn een door de ACM goedgekeurde, structurele kostenpost voor teruggeleverde zonnestroom — geen tijdelijke actie van één leverancier.',
      'Vanaf modelcontract 2026 moeten leveranciers terugleverkosten per kWh berekenen, wat contracten beter vergelijkbaar maakt.',
      'Een thuisbatterij verhoogt de zelfconsumptie en verlaagt de teruglevering, en daarmee direct de terugleverkosten.',
      'Neem de terugleverkosten van het huidige contract mee in de terugverdientijd, niet alleen de salderingstarieven.',
    ],
    category: 'Thuisbatterijen',
  },
  {
    slug: 'isde-subsidie-warmtepompen',
    readingTimeMinutes: 2,
    title: 'ISDE-subsidie voor warmtepompen: welke onderbouwing heeft de RVO nodig?',
    seoTitle: 'ISDE-subsidie warmtepomp: wat de RVO moet zien',
    image: '/og-warmtepomp.jpg',
  description:
      'De RVO beoordeelt ISDE-aanvragen op technische onderbouwing en meldcodes. Lees wat uw adviesrapport moet bevatten en waar de grens ligt.',
    date: '2026-06-22',
    updated: '2026-07-06',
    excerpt:
      'Een onvolledig onderbouwd adviesrapport kan uw klant tijd of subsidie kosten. Welke technische specificaties en meldcodes vraagt de RVO precies, en wat is uw rol als installateur daarin?',
    tags: ['ISDE', 'Warmtepomp', 'Subsidie', 'Installatiebranche'],
    popular: true,
    keyPoints: [
      'De RVO beoordeelt ISDE-aanvragen voor warmtepompen op meldcodes (per model) plus technische specificaties en vermogens.',
      'Uw adviesrapport onderbouwt wáárom de warmtepomp past; voor de aanvraag heeft de klant zelf een installatie- en betaalbewijs nodig.',
      'Scheid advies (vooraf) en subsidieaanvraag (achteraf) expliciet, anders denkt de klant dat de subsidie al geregeld is.',
      'Veelgemaakte fout: een generieke meldcode noemen in plaats van de exacte code van het geoffreerde model.',
    ],
    category: 'Warmtepompen',
  },
  {
    slug: 'warmtepomp-rendement-aannames',
    readingTimeMinutes: 2,
    title: 'Warmtepomp-rendement: de Nederlandse standaardaannames die uw berekening onderbouwen',
    seoTitle: 'Warmtepomp-rendement: de standaardaannames op een rij',
    image: '/og-warmtepomp.jpg',
  description:
      'Een warmtepomp-besparing rust op drie vaste aannames: gasverbruik, ketelrendement en warmwater. Lees welke dat zijn en wat een hybride systeem verandert.',
    date: '2026-06-24',
    excerpt:
      'Een klant die het getal achter de besparing niet begrijpt, vertrouwt het minder. Welke standaardaannames liggen aan een warmtepomp-rendementsberekening ten grondslag, en hoe legt u dit uit?',
    tags: ['Warmtepomp', 'EnergieAdvies', 'Duurzaamheid', 'Installatiebranche'],
    keyPoints: [
      'Een warmtepomp-besparing rust op drie vaste aannames: 8,79 kWh per m³ gas, 90% ketelrendement en 20% warmwateraandeel.',
      'Uit het historische gasverbruik wordt zo de warmtevraag en de verwachte besparing op de energierekening herleid.',
      'Bij een hybride systeem blijven warmwater en bijstook op de gasketel; de besparing geldt alleen over het door de warmtepomp overgenomen deel.',
      'Transparantie over deze aannames is het verkoopargument: een klant die het getal begrijpt, vertrouwt het meer.',
    ],
    category: 'Warmtepompen',
  },
  {
    slug: 'van-excel-naar-geautomatiseerd-advies',
    readingTimeMinutes: 2,
    title: 'Van Excel naar geautomatiseerd advies: wat verandert er in uw werkdag?',
    seoTitle: 'Van Excel naar geautomatiseerd verduurzamingsadvies',
    image: '/og-verduurzaming.jpg',
  description:
      'Een eigen Excel-rekenmodel werkt — tot een tarief wijzigt of een collega het overneemt. Lees wat een geautomatiseerd adviestraject verandert.',
    date: '2026-06-26',
    updated: '2026-07-11',
    excerpt:
      'Een Excel-rekenmodel werkt, tot het moment dat een tarief wijzigt of een nieuwe medewerker het moet overnemen. Wat verandert er in uw werkdag bij een overstap naar een gestructureerd, geautomatiseerd adviestraject?',
    tags: ['EnergieAdvies', 'Automatisering', 'Excel', 'Installatiebranche'],
    keyPoints: [
      'Een Excel-rekenmodel loopt vast bij tariefwijzigingen (handmatig overtypen, rekenfouten) en bij overdracht aan een nieuwe medewerker.',
      'Een geautomatiseerd traject verkleint de handmatige stappen: pand registreren (Kadaster), energierekening uploaden (auto-uitlezen), adviesrapport downloaden.',
      'Tarieven pas je centraal op één plek aan in plaats van in elk los bestand; dezelfde invoer geeft altijd dezelfde uitkomst.',
      'Vooral relevant voor MKB-installateurs met meerdere offertes per week en meerdere medewerkers die dossiers overnemen.',
    ],
    category: 'Bedrijfsvoering',
  },
  {
    slug: 'laadpaal-advies-thuis',
    readingTimeMinutes: 3,
    title: 'Laadpaal-advies: welke factoren bepalen de juiste configuratie voor uw klant?',
    seoTitle: 'Laadpaal-advies: welke configuratie past bij uw klant?',
    image: '/og-laadpalen.jpg',
  description:
      'Laadvermogen, load balancing en de groepenkast bepalen welke laadpaal past. Lees hoe u dit technisch onderbouwt én uitlegt aan uw klant.',
    date: '2026-06-29',
    updated: '2026-07-11',
    excerpt:
      'Een laadpaal-advies is meer dan een stekker aan de gevel: laadvermogen, load balancing en de resterende capaciteit van de groepenkast bepalen samen de juiste configuratie. Hoe legt u dit onderbouwd uit aan uw klant?',
    tags: ['Laadpaal', 'ElektrischRijden', 'EnergieAdvies', 'Installatiebranche'],
    keyPoints: [
      'Drie factoren bepalen de juiste laadpaal-configuratie: laadvermogen, load balancing en de resterende capaciteit van groepenkast en netaansluiting.',
      'Het laadvermogen wordt begrensd door de zwakste schakel — vaak de ingebouwde lader van de auto; meer vermogen dan de auto aankan is verspilde investering.',
      '(Dynamische) load balancing voorkomt dat de hoofdzekering afslaat als warmtepomp, airco of batterij gelijktijdig verbruiken.',
      'Bij structureel capaciteitstekort is een verzwaring bij de netbeheerder nodig — een aparte aanvraagstap met doorlooptijd die je vooraf benoemt.',
    ],
    category: 'Laadpalen',
  },
  {
    slug: 'airco-vs-warmtepomp',
    readingTimeMinutes: 4,
    title: 'Airco of (hybride) warmtepomp: wanneer is welke keuze de juiste verkoopargumentatie?',
    seoTitle: 'Airco of warmtepomp: wanneer kiest u wat?',
    image: '/og-airco.jpg',
  description:
      'Airco, hybride of volledig elektrische warmtepomp? Lees hoe de bouwkundige situatie en de SCOP-norm bepalen welke keuze u onderbouwt.',
    date: '2026-07-01',
    updated: '2026-07-11',
    excerpt:
      'Airco of warmtepomp — voor veel klanten lijken het inwisselbare keuzes, maar de argumentatie verschilt sterk. Welke situatie vraagt om een lucht-lucht-airco, en wanneer is een (hybride) warmtepomp de betere keuze? De SCOP-norm maakt het verschil inzichtelijk.',
    tags: ['Airco', 'Warmtepomp', 'SCOP', 'EnergieAdvies', 'Installatiebranche'],
    keyPoints: [
      'Airco (lucht-lucht) en (hybride) lucht-water-warmtepomp worden beide op de SCOP-norm (EN 14825) beoordeeld en zijn daarmee vergelijkbaar.',
      'Een airco past bij primair koelen met bijverwarmen of een woning zonder geschikt cv-systeem; hij levert geen warm tapwater.',
      'Een hybride warmtepomp is de tussenstap voor bestaande bouw met hogere aanvoertemperaturen of matige isolatie; ISDE geldt mits de SCOP-drempel wordt gehaald.',
      'Een volledig elektrische warmtepomp geeft de hoogste besparing, maar alleen bij goede isolatie en lagetemperatuurverwarming (circa 35 °C).',
    ],
    category: 'Warmtepompen',
  },
  {
    slug: 'trends-verduurzaming-2026',
    readingTimeMinutes: 5,
    title: 'Verduurzamingsmarkt 2026: trends in subsidies, regelgeving en marktvraag voor installateurs',
    seoTitle: 'Verduurzamingsmarkt 2026: trends voor installateurs',
    image: '/og-verduurzaming.jpg',
  description:
      'ISDE-bedragen, groei van thuisbatterijen, netcongestie-prioritering en het einde van de saldering. Lees wat 2026 verandert aan uw adviesgesprek.',
    date: '2026-07-03',
    updated: '2026-07-06',
    excerpt:
      'Gewijzigde ISDE-subsidies, een thuisbatterijmarkt die in 2025 met 140% groeide, een nieuw prioriteringskader voor netcongestie en de salderingsregeling die in 2027 verdwijnt: de verduurzamingsmarkt vraagt in 2026 om een bijgesteld advies. Wat zijn de belangrijkste ontwikkelingen?',
    tags: ['Verduurzaming', 'Trends', 'ISDE', 'Thuisbatterij', 'Netcongestie', 'Installatiebranche'],
    keyPoints: [
      'ISDE 2026: gewijzigde bedragen (startbedrag €1.025 plus €225 per kW vanaf 1 kW); split-airco\'s en warmtepompen met GWP boven 750 en onder 3 kg vervallen.',
      'De thuisbatterijmarkt groeide in 2025 circa 140%, gedreven door de salderingsafschaffing (2027) en terugleverkosten.',
      'Vanaf 1 juli 2026 geldt een nieuw ACM-prioriteringskader voor netcongestie; load balancing wordt bij zakelijke laadpalen een voorwaarde.',
      'De zonnemarkt verzadigt (29,4 GWp, 3,3 miljoen installaties); de combinatieofferte (zon met batterij of laadpaal) wordt de standaard.',
    ],
    category: 'Bedrijfsvoering',
  },
  {
    slug: 'thuisbatterij-capaciteit-kiezen',
    readingTimeMinutes: 5,
    title: 'Thuisbatterij dimensioneren: hoe bepaalt u de juiste capaciteit voor uw klant?',
    seoTitle: 'Thuisbatterij dimensioneren: de juiste capaciteit',
    image: '/og-thuisbatterij.jpg',
  description:
      'De juiste capaciteit hangt af van zelfconsumptie, productie en het doel van uw klant. Lees welke vuistregels gelden en wat kWh van kW onderscheidt.',
    date: '2026-07-06',
    excerpt:
      'Een thuisbatterij van 5 kWh of toch 10 kWh? Te kleine capaciteit mist opbrengst, te grote capaciteit betaalt zichzelf niet terug. Welke factoren bepalen de juiste dimensionering, en hoe legt u dat onderbouwd uit aan uw klant?',
    tags: ['Thuisbatterij', 'Zonnepanelen', 'EnergieAdvies', 'Installatiebranche'],
    popular: true,
    keyPoints: [
      'De juiste capaciteit volgt uit het zelfconsumptieprofiel, de installatiegrootte en het financiële doel — niet uit "goedkoopste" of "grootste".',
      'Vuistregel: circa 1 kWh batterij per geïnstalleerde kWp zonnepanelen; boven 1,5 kWh/kWp daalt de jaargemiddelde benuttingsgraad.',
      '8–10 kWh is de gangbare keuze voor een doorsnee woning met 6–10 kWp zonnepanelen.',
      'Na afschaffing van de saldering (2027) wordt zelfconsumptie waardevoller, wat de terugverdientijd verkort.',
    ],
    category: 'Thuisbatterijen',
  },
  {
    slug: 'dakorientatie-zonnepanelen-opbrengst',
    readingTimeMinutes: 4,
    title: 'Dakoriëntatie en hellingshoek: hoeveel opbrengst verliest uw klant bij een niet-ideaal dak?',
    seoTitle: 'Dakoriëntatie zonnepanelen: hoeveel opbrengst verliest u?',
    image: '/og-zonnepanelen.jpg',
  description:
      'Een zuidgericht dak met 35° helling levert het meeste op, maar de meeste daken wijken af. Lees hoeveel opbrengst oost, west of noord kost.',
    date: '2026-07-06',
    excerpt:
      'Niet elk dak kijkt naar het zuiden. Hoeveel zonnepaneelrendement verliest een klant bij een oost-westdak, een vlak dak of gedeeltelijke schaduw — en wanneer loont een installatie toch?',
    tags: ['Zonnepanelen', 'Dakoriëntatie', 'EnergieAdvies', 'Installatiebranche'],
    keyPoints: [
      'Zuid met 35–40° helling is optimaal (circa 875–950 kWh/kWp per jaar in NL); alle andere situaties worden als percentage daarvan uitgedrukt (oriëntatiefactor).',
      'Oost/west op 35° levert circa 80–85%, een vlak dak circa 87–90%, noord op 35° circa 60–65% — klanten overschatten het verlies meestal.',
      'Een oost-westdak heeft twee productiepieken, wat de zelfconsumptie beter spreidt en terugleverkosten kan verlagen.',
      'Permanente schaduw neem je als reductiefactor mee; bij meer dan 20% schaduw tijdens productieve uren lonen optimizers of micro-omvormers.',
    ],
    category: 'Zonnepanelen',
  },
  {
    slug: 'netcongestie-wachtlijst-zakelijk-2026',
    readingTimeMinutes: 5,
    title:
      'Netcongestie 2026: wat betekent de wachtlijst voor kleinverbruikers vanaf 1 juli voor uw zakelijke klant?',
    seoTitle: 'Netcongestie 2026: wachtlijst voor kleinverbruikers',
    image: '/og-verduurzaming.jpg',
  description:
      'Vanaf 1 juli 2026 komen ook kleinverbruikers op de netcongestie-wachtlijst. Lees wat dit betekent voor uw zakelijke aansluitadvies.',
    date: '2026-07-06',
    excerpt:
      'Ruim 15.000 grootverbruikers staan al op de wachtlijst voor netcapaciteit, en vanaf 1 juli 2026 komen kleinverbruikers daar in congestiegebieden bij. Wat betekent dit voor het aansluitadvies aan uw zakelijke klant, en welke alternatieven overbruggen de wachttijd?',
    tags: ['Netcongestie', 'Zakelijk', 'Batterijopslag', 'Installatiebranche'],
    keyPoints: [
      'Vanaf 1 juli 2026 komen ook kleinverbruikers (tot en met 3x80A) in congestiegebieden op dezelfde netcongestie-wachtlijst als grootverbruikers.',
      'Eind 2025 stonden ruim 15.000 grootverbruikers op de wachtlijst (circa 9,3 GW); reguliere bedrijfsaansluitingen krijgen geen automatische voorrang.',
      'Het ACM-prioriteringskader geeft alleen voorrang aan congestieverlichters, kritieke voorzieningen en basisbehoeften.',
      'Overbruggen kan met een capaciteitsbeperkend contract (CBC), GOPACS/congestiemanagement of batterijopslag (telt als congestieverlichter).',
    ],
    category: 'Thuisbatterijen',
  },
  {
    slug: 'thuisbatterij-veiligheid-verzekering',
    readingTimeMinutes: 5,
    title: 'Thuisbatterij, verzekering en het energielabel: welke eisen gelden er per 29 mei 2026?',
    seoTitle: 'Thuisbatterij: verzekeringseisen en energielabel 2026',
    image: '/og-thuisbatterij.jpg',
  description:
      'Verzekeraars stellen strengere eisen, en per 29 mei 2026 telt een thuisbatterij mee voor het energielabel. Lees welke eisen er gelden.',
    date: '2026-07-07',
    excerpt:
      'Een verkeerd geplaatste of ondocumenteerde thuisbatterij kan uw klant bij schade zijn verzekeringsdekking kosten. Welke NEN 1010- en documentatie-eisen stellen verzekeraars, en wat verandert er per 29 mei 2026 aan het energielabel?',
    tags: ['Thuisbatterij', 'Brandveiligheid', 'Verzekering', 'Energielabel', 'Installatiebranche'],
    keyPoints: [
      'Verzekeraars eisen bij een vaste thuisbatterij installatie door een erkend installateur conform NEN 1010, met een opleverrapport — anders kan een schadeclaim worden afgewezen.',
      'Een LFP-batterij (lithium-ijzerfosfaat) op een onbrandbare ondergrond of wand geldt als brandveiliger dan plaatsing op een houten vloer.',
      'Meld de thuisbatterij aan bij Energieleveren.nl en bewaar het opleverrapport, garantiebewijs en model-/serienummers — verzekeraars vragen dit dossier steeds vaker op.',
      'Vanaf 29 mei 2026 kan een vast aangesloten thuisbatterij (minimaal 5 kWh, met lokale opwek) meetellen voor het energielabel van de woning.',
    ],
    category: 'Thuisbatterijen',
  },
  {
    slug: 'energie-investeringsaftrek-eia-2026',
    readingTimeMinutes: 5,
    title: 'Energie-investeringsaftrek (EIA) 2026: hoe onderbouwt u dit fiscale voordeel bij een zakelijke klant?',
    seoTitle: 'Energie-investeringsaftrek (EIA) 2026 voor uw klant',
    image: '/og-verduurzaming.jpg',
  description:
      'Bij zakelijke klanten telt niet de ISDE maar de EIA: 40% extra aftrekbaar in 2026. Lees wat de Energielijst eist en hoe u dit onderbouwt.',
    date: '2026-07-08',
    excerpt:
      'Bij een zakelijke klant met een bedrijfsdak of wagenpark draait het fiscale gesprek niet om de ISDE, maar om de energie-investeringsaftrek. Welke eisen stelt de Energielijst 2026 aan zonnepanelen, warmtepompen en laadpalen, en hoe berekent u het daadwerkelijke belastingvoordeel?',
    tags: ['EIA', 'Subsidie', 'Zakelijk', 'Installatiebranche'],
    keyPoints: [
      'De EIA levert in 2026 een extra aftrek van 40% van het investeringsbedrag op de fiscale winst op, bovenop de reguliere afschrijving; het budget bedraagt €460 miljoen.',
      'Per bedrijfsmiddel geldt een minimale investering van €2.500, met een maximum van €155 miljoen aftrekbare investeringen per onderneming per kalenderjaar.',
      'De Energielijst 2026 stelt per categorie eigen eisen: zonnepanelen vanaf 15 kWp gecombineerd piekvermogen, warmtepompen met SCOP ≥ 4,5 en halogeenvrij koudemiddel, laadpalen die publiek toegankelijk zijn (AC ≥ 11 kW, DC ≥ 20 kW).',
      'Meld de investering binnen drie maanden na het aangaan van de verplichting (opdrachtbevestiging) bij de RVO — een te late melding kost de aftrek definitief, ook als de investering verder aan alle eisen voldoet.',
    ],
    category: 'Subsidies',
  },
  {
    slug: 'bidirectioneel-laden-v2g',
    readingTimeMinutes: 5,
    title: 'Bidirectioneel laden: wat betekent V2G/V2H voor uw laadpaal-advies in 2026?',
    seoTitle: 'Bidirectioneel laden: V2G en V2H in uw laadpaal-advies',
    image: '/og-laadpalen.jpg',
  description:
      'Renault is de eerste fabrikant met een opschaalbare V2G-dienst in Nederland. Lees het verschil tussen V2H en V2G, en welke regelingen gelden.',
    date: '2026-07-10',
    excerpt:
      'Een laadpaal die niet alleen laadt, maar ook teruglevert: bidirectioneel laden komt in 2026 voor het eerst beschikbaar voor Nederlandse particulieren. Wat is het verschil tussen V2H en V2G, wat kost het, en welke regelingen gelden voor uw zakelijke klant?',
    tags: ['Laadpaal', 'V2G', 'ElektrischRijden', 'Installatiebranche'],
    keyPoints: [
      'Bidirectioneel laden kent twee toepassingen: V2H (eigen zelfconsumptie verhogen, vergelijkbaar met een thuisbatterij) en V2G (daadwerkelijk terugleveren aan het net via een marktpartij en dynamisch contract).',
      'ISO 15118-20 is de CCS-standaard die auto, laadpaal en netcode op elkaar afstemt; oudere modellen zoals de Nissan Leaf gebruiken nog het CHAdeMO-protocol.',
      'Sinds H1 2026 is Renault de eerste fabrikant met een opschaalbare V2G-dienst voor Nederlandse particulieren; een landelijke subsidie voor particuliere bidirectionele laadpalen ontbreekt vooralsnog.',
      'Voor zakelijk gebruik gelden wel de SPRILA-subsidie en, sinds 1 juli 2026, ERE-certificaten voor bidirectionele laadpalen met een MID-gecertificeerde meter.',
    ],
    category: 'Laadpalen',
  },
  {
    slug: 'energiemanagementsysteem-p1-poort',
    readingTimeMinutes: 4,
    title: 'Energiemanagementsysteem en P1-poort: hoe stuurt u batterij, laadpaal en warmtepomp slim aan?',
    seoTitle: 'Energiemanagementsysteem en P1-poort: slim aansturen',
    image: '/og-verduurzaming.jpg',
  description:
      'Een EMS leest via de P1-poort het actuele vermogen en stemt batterij, laadpaal en warmtepomp op elkaar af. Lees wat dit betekent voor uw ontwerp.',
    date: '2026-07-10',
    excerpt:
      'Vier apparaten die onafhankelijk van elkaar stroom vragen of opwekken, passen niet altijd binnen dezelfde netaansluiting. Hoe stuurt een energiemanagementsysteem via de P1-poort batterij, laadpaal en warmtepomp op elkaar af, en wanneer neemt u dit standaard op in uw offerte?',
    tags: ['EMS', 'SlimmeMeter', 'Thuisbatterij', 'Installatiebranche'],
    keyPoints: [
      'De P1-poort geeft via het DSMR-protocol elke seconde het actuele vermogen door en meet, anders dan omvormerdata, op het punt van de netaansluiting zelf.',
      'Activatie van de P1-poort is gratis via het klantportaal van de netbeheerder (o.a. mijnliander.nl, mijnaansluiting.nl, klantportaal Stedin) en zou standaard onderdeel moeten zijn van de oplevering bij meerdere grootverbruikers.',
      'Een EMS combineert P1-, omvormer-, batterij- en laadpaaldata om te bepalen welk apparaat op welk moment stroom krijgt, vaak via een lokaal protocol zoals Modbus zodat sturing ook zonder internetverbinding werkt.',
      'EMS-sturing kan bij zakelijke klanten een kostbare capaciteitsuitbreiding van de aansluiting overbodig maken en wordt relevanter door de salderingsafschaffing (2027), dynamische contracten en netcongestie.',
    ],
    category: 'Thuisbatterijen',
  },
  {
    slug: 'energielabel-c-plicht-2030',
    readingTimeMinutes: 5,
    title: 'Energielabel C-plicht 2030: wat betekent dit voor uw verduurzamingsadvies aan particuliere verhuurders?',
    seoTitle: 'Energielabel C-plicht 2030 voor particuliere verhuur',
    image: '/og-verduurzaming.jpg',
  description:
      'Per 2030 moeten huurwoningen minimaal energielabel C hebben. Ontdek welke maatregelen nodig zijn en hoe u verhuurders hierin adviseert.',
    date: '2026-07-10',
    excerpt:
      'Vanaf 1 januari 2030 geldt in Nederland een wettelijke eis dat particuliere verhuurders hun woningen moeten verhuren met minimaal energielabel C. Deze maatregel, vastgelegd in het Besluit kwaliteit energieprestatie woningen (BKE), heeft directe gevolgen voor uw adviesgesprek met verhuurders die nu nog label D, E, F of G hebben. In dit artikel leest u welke maatregelen doorgaans nodig zijn om van label D naar C te komen, welke uitzonderingen er gelden, en hoe u als installateur deze transitie onderbouwt.',
    tags: ['Energielabel', 'Regelgeving', 'Warmtepompen', 'Zonnepanelen', 'Installatiebranche'],
    keyPoints: [
      'Per 1 januari 2030 moeten particuliere huurwoningen minimaal energielabel C hebben bij aanvang van een nieuwe huurovereenkomst',
      'Van label D naar C vraagt doorgaans isolatie plus één of twee verduurzamingsmaatregelen zoals zonnepanelen of een warmtepomp',
      'Uitzonderingen gelden voor monumenten, beschermde stads- en dorpsgezichten, en woningen waar maatregelen niet technisch of financieel haalbaar zijn',
      'Een rendementsberekening voor een verhuurder wijkt af van die voor een eigenaar-bewoner: de verhuurder investeert, maar de huurder profiteert van lagere energielasten',
    ],
    category: 'Bedrijfsvoering',
  },
  {
    slug: 'netontwikkelingsbijdrage-zonnepanelen-2026',
    readingTimeMinutes: 3,
    title: 'Netontwikkelingsbijdrage zonnepanelen: hoe rekent u deze correct door in uw advies?',
    seoTitle: 'Netontwikkelingsbijdrage zonnepanelen doorrekenen',
    image: '/og-zonnepanelen.jpg',
  description:
      'Lees hoe u de netontwikkelingsbijdrage verwerkt in uw zonnepaneeladvies: transparant doorrekenen en de impact op de terugverdientijd bepalen.',
    date: '2026-07-10',
    excerpt:
      'Regelgeving rondom de netontwikkelingsbijdrage raakt direct de rendementsberekening voor zonnepanelen. Leer hoe u deze correct verwerkt in uw advies, zodat uw klant een realistisch financieel beeld houdt.',
    tags: ['Zonnepanelen', 'Regelgeving', 'Rendementsberekening', 'Installatiebranche'],
    keyPoints: [
      'Netontwikkelingsbijdrage is een gemeentelijke vergoeding voor nul-afnemers zonder stroomafname',
      'Het tarief verschilt per gemeente en wordt jaarlijks geïndexeerd aan officiële prijsindexen',
      'Een berekening zonder deze vaste last geeft een te optimistisch beeld van de terugverdientijd',
      'EnerCalculatie verwerkt de bijdrage automatisch in uw dossier, zodat het rendement altijd kloppend is',
    ],
    category: 'Zonnepanelen',
  },
  {
    slug: 'rendementsverlies-schaduw-vervuiling-zonnepanelen',
    readingTimeMinutes: 5,
    title: 'Rendementsverlies door schaduw en vervuiling: meten, berekenen en compenseren',
    seoTitle: 'Rendementsverlies zonnepanelen: schaduw en vervuiling',
    image: '/og-zonnepanelen.jpg',
  description:
      'Hoe schaduw en vervuiling uw zonnepaneel-berekening beïnvloeden. Lees hoe u dit professioneel meet, in kaart brengt en in uw offerte verwerkt.',
    date: '2026-07-11',
    excerpt:
      'Schaduw en vervuiling kunnen de jaaropbrengst van zonnepanelen met 20–60% verminderen. Ontdek hoe u deze verliezen professioneel analyseert, berekent en transparant communiceert naar uw klant.',
    tags: ['Zonnepanelen', 'Rendement', 'Schaduwanalyse', 'Vervuiling', 'Offertebereking', 'Installatiebranche'],
    keyPoints: [
      'Schaduw en vervuiling kunnen jaaropbrengst met 20–60% verminderen, afhankelijk van type en seizoen',
      'Professionele schaduwanalyse bepaalt via lasermetingen of software welke obstakels daadwerkelijk impact hebben',
      'Vervuilingsverliezen verschillen per type (mos, bladeren, vogelmest) en zijn deels seizoensgebonden',
      'Transparante communicatie over deze factoren verhoogt klantvertrouwen en voorkomt latere teleurstelling',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Hoeveel rendement verliest een zonnepaneel door schaduw?', answer: 'Dit varieert sterk: gedeeltelijke schaduw kan 5–20% verlies geven, terwijl structurele schaduw door gebouwen of bomen 40–60% verlies of meer kan betekenen. Een professionele schaduwanalyse bepaalt dit per uur van de dag en per seizoen.' },
      { question: 'Wat zijn de gevolgen van vervuiling (mos, bladeren, vogelmest)?', answer: 'Vervuiling veroorzaakt meestal 2–8% rendementsverlies in het groeimoment (voorjaar) of na onregelmatig schoonmaken. Mos en bladeren werken groter door dan vogelmest. Regelmatig schoonmaken (1–2x per jaar) herstelt meestal 90%+ van het verlies.' },
      { question: 'Hoe meet ik schaduw professioneel voordat ik een offerte maak?', answer: 'Via lasermeting ter plaatse, drone-fotografie of schaduwsimulatie-software (bv. PVsyst, HelioScope). Deze methoden tonen welke delen van het dak en wanneer schaduw krijgen, zodat u nauwkeurig kunt berekenen hoeveel opbrengstverlies dat betekent.' },
      { question: 'Moet ik rendementsverlies door schaduw en vervuiling in de offerte opnemen?', answer: 'Ja — een onderbouwde berekening met zichtbare verliesfactoren geeft klanten realistischere verwachtingen en verhoogt het vertrouwen in uw advies. Dit voorkomt teleurstelling later en wordt steeds vaker verwacht door klanten die online onderzoek doen.' },
      { question: 'Hoe controleer ik na installatie of vervuiling het rendement inderdaad beïnvloedt?', answer: 'Via monitoring-systemen (monitoring-apps van paneelfabrikanten of de omvormer) kunt u de actuele opbrengst volgen en vergelijken met de berekende opbrengst. Afwijkingen groter dan 5–10% kunnen op vervuiling of technische problemen wijzen.' },
    ],
  },
  {
    slug: 'verduurzamingspakket-samenstellen-beperkt-budget',
    readingTimeMinutes: 1,
    title: 'Verduurzamingspakket samenstellen met beperkt budget',
    seoTitle: 'Verduurzamingspakket samenstellen met beperkt budget',
    image: '/og-verduurzaming.jpg',
  description:
      'Een praktische gids voor installateurs om een verduurzamingspakket samen te stellen voor klanten met een beperkt budget',
    date: '2026-07-11',
    excerpt:
      'Met de juiste combinatie van zonnepanelen, thuisbatterijen en warmtepompen kan een klant met een beperkt budget toch een duurzame en betaalbare oplossing krijgen',
    tags: ['Verduurzamingspakket', 'Beperkt budget', 'Zonnepanelen', 'Thuisbatterijen', 'Warmtepompen', 'Installatiebranche'],
    keyPoints: [
      'Combinatie van zonnepanelen en thuisbatterijen voor maximale zelfconsumptie',
      'Warmtepompen als alternatief voor gasgestookte verwarmingsinstallaties',
      'Belang van load balancing en capaciteitscontrole bij laadpalen',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoe kan ik als installateur een verduurzamingspakket samenstellen voor een klant met een beperkt budget?', answer: 'Door de combinatie van zonnepanelen, thuisbatterijen en warmtepompen te optimaliseren, rekening houdend met de specifieke situatie en wensen van de klant.' },
      { question: 'Wat is de belangrijkste factor bij het kiezen van een laadpaal?', answer: 'De capaciteit van de aansluiting en de resterende capaciteit van de groepenkast en de netaansluiting, om te voorkomen dat de hoofdzekering afslaat.' },
      { question: 'Kan een warmtepomp een goede optie zijn voor een klant met een beperkt budget?', answer: 'Ja, warmtepompen kunnen een alternatief zijn voor gasgestookte verwarmingsinstallaties en kunnen zelfs subsidies ontvangen via de ISDE-regeling, zoals vermeld op de website van de RVO.' },
      { question: 'Hoe kan ik de zelfconsumptie van een zonnepaneel-installatie maximaliseren?', answer: 'Door de combinatie van zonnepanelen en thuisbatterijen te optimaliseren, zodat de opgewekte stroom direct wordt gebruikt of opgeslagen voor later gebruik.' },
      { question: 'Wat is de rol van load balancing bij laadpalen?', answer: 'Load balancing regelt de laadstroom van de laadpaal automatisch, om te voorkomen dat de hoofdzekering afslaat en om de installatie veiliger en toekomstbestendiger te maken.' },
    ],
  },
  {
    slug: 'verduurzaming-kosten-baten-analyse',
    readingTimeMinutes: 1,
    title: 'Verduurzaming kosten baten analyse: wanneer loont een verduurzamingspakket écht voor uw klant?',
    seoTitle: 'Verduurzaming: kosten-batenanalyse voor uw klant',
    image: '/og-verduurzaming.jpg',
  description:
      'Ontdek wanneer een verduurzamingspakket echt loont voor uw klant. Lees onze expertise over verduurzaming, warmtepompen, zonnepanelen en thuisbatterijen.',
    date: '2026-07-13',
    excerpt:
      'Een verduurzamingspakket kan een grote investering zijn, maar wanneer loont het echt voor uw klant? Lees hier onze expertise.',
    tags: ['Verduurzaming', 'Kosten-batenanalyse', 'Zonnepanelen', 'Thuisbatterijen', 'Warmtepompen', 'Installatiebranche'],
    keyPoints: [
      'Verduurzaming kan een grote investering zijn',
      'Een kosten-batenanalyse is essentieel',
      'Zonnepanelen, thuisbatterijen en warmtepompen zijn populaire opties',
      'Een goede analyse kan helpen bij het maken van een beslissing',
    ],
    category: 'Subsidies',
    faq: [
      { question: 'Wat is een verduurzamingspakket?', answer: 'Een verduurzamingspakket is een combinatie van maatregelen om een woning of bedrijf te verduurzamen, zoals zonnepanelen, thuisbatterijen en warmtepompen.' },
      { question: 'Hoe kan ik bepalen of een verduurzamingspakket loont voor mijn klant?', answer: 'Een kosten-batenanalyse is essentieel om te bepalen of een verduurzamingspakket loont voor uw klant. Hierbij worden de kosten van de investering vergeleken met de verwachte besparingen en voordelen.' },
      { question: 'Wat zijn de meest populaire opties voor verduurzaming?', answer: 'Zonnepanelen, thuisbatterijen en warmtepompen zijn populaire opties voor verduurzaming. Elk van deze opties heeft zijn eigen voordelen en nadelen, en een goede analyse kan helpen bij het maken van een beslissing.' },
      { question: 'Kan EnerCalculatie helpen bij het maken van een kosten-batenanalyse?', answer: 'Ja, EnerCalculatie kan helpen bij het maken van een kosten-batenanalyse. Onze rekentools en expertise kunnen u helpen bij het bepalen of een verduurzamingspakket loont voor uw klant.' },
    ],
  },
  {
    slug: 'thuisbatterij-netaansluiting-capaciteit',
    readingTimeMinutes: 1,
    title: 'Thuisbatterij en netaansluiting: wanneer vereist het batterijbeheer aanpassingen aan uw offerte?',
    seoTitle: 'Thuisbatterij en netaansluiting: wat uw offerte raakt',
    image: '/og-thuisbatterij.jpg',
  description:
      'Lees hoe een thuisbatterij uw netaansluiting beïnvloedt en wanneer batterijbeheer aanpassingen in uw offerte vereist.',
    date: '2026-07-14',
    excerpt:
      'Een thuisbatterij kan de capaciteit van uw netaansluiting beïnvloeden, zeker in combinatie met andere verduurzamingsmaatregelen. Ontdek wanneer batterijbeheer aanpassingen in uw offerte vereist.',
    tags: ['Thuisbatterij', 'Netaansluiting', 'Capaciteit', 'Installatiebranche'],
    keyPoints: [
      'Bepaal de maximale capaciteit van uw netaansluiting',
      'Evalueer de impact van een thuisbatterij op uw netaansluiting',
      'Batterijbeheer kan aanpassingen in uw offerte vereisen',
      'EnerCalculatie helpt u bij het bepalen van de juiste capaciteit',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Wat is de invloed van een thuisbatterij op mijn netaansluiting?', answer: 'Een thuisbatterij kan de capaciteit van uw netaansluiting beïnvloeden, zeker in combinatie met andere verduurzamingsmaatregelen zoals zonnepanelen en warmtepompen.' },
      { question: 'Wanneer vereist batterijbeheer aanpassingen aan mijn offerte?', answer: 'Batterijbeheer vereist aanpassingen aan uw offerte wanneer de capaciteit van uw netaansluiting ontoereikend is of wanneer u meerdere verduurzamingsmaatregelen combineert.' },
      { question: 'Hoe kan ik de maximale capaciteit van mijn netaansluiting bepalen?', answer: 'U kunt de maximale capaciteit van uw netaansluiting bepalen door contact op te nemen met uw netbeheerder of door gebruik te maken van een rekentool zoals EnerCalculatie.' },
    ],
  },

  {
    slug: 'laadpalen-voor-elektrische-autos',
    readingTimeMinutes: 2,
    title: 'Laadpalen voor elektrische auto\'s: een vergelijking van typen en merken',
    seoTitle: 'Laadpalen elektrische auto\'s vergelijking',
    image: '/og-laadpalen.jpg',
    description:
      'Laadpalen voor elektrische auto\'s: ontdek de verschillen tussen typen en merken en kies de juiste laadpaal voor uw klant',
    date: '2026-07-15',
    excerpt:
      'Een overzicht van de verschillende typen laadpalen voor elektrische auto\'s en hoe u de juiste kiest voor uw klant',
    tags: ['Laadpalen', 'Elektrische auto\'s', 'Installatiebranche'],
    keyPoints: [
      'Laadpalen voor elektrische auto\'s: een overzicht van de verschillende typen',
      'Hoe kiest u de juiste laadpaal voor uw klant',
      'Laadpalen en netcongestie: hoe voorkomt u overbelasting',
      'Load balancing: de oplossing voor een betrouwbare installatie',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Wat zijn de verschillen tussen een 1-fase en 3-fase laadpaal?', answer: 'Een 1-fase laadpaal levert doorgaans enkele kW\'s aan laadvermogen, terwijl een 3-fase laadpaal een aanzienlijk hoger vermogen kan leveren.' },
      { question: 'Hoe belangrijk is load balancing bij de installatie van een laadpaal?', answer: 'Load balancing is cruciaal om overbelasting van de installatie te voorkomen en een betrouwbare laadpaal te garanderen.' },
      { question: 'Kan ik een laadpaal installeren zonder load balancing?', answer: 'Het is mogelijk om een laadpaal te installeren zonder load balancing, maar dit kan leiden tot overbelasting en onbetrouwbare werking.' },
      { question: 'Hoe kies ik de juiste laadpaal voor mijn klant?', answer: 'U kiest de juiste laadpaal door te kijken naar het laadvermogen van de auto, de capaciteit van de aansluiting en de beschikbare ruimte in de woning.' },
      { question: 'Wat is de rol van de netbeheerder bij de installatie van een laadpaal?', answer: 'De netbeheerder is verantwoordelijk voor de capaciteit van de aansluiting en kan in sommige gevallen een capaciteitsuitbreiding vereisen.' },
    ],
  },
  {
    slug: 'hybride-warmtepomp-business-case',
    readingTimeMinutes: 1,
    title: 'Hoe onderbouwt u de business case voor een hybride warmtepomp bij een bestaande gasketel',
    seoTitle: 'hybride warmtepomp business case',
    image: '/og-warmtepomp.jpg',
  description:
      'Ontdek hoe u de business case voor een hybride warmtepomp onderbouwt bij een bestaande gasketel',
    date: '2026-07-15',
    excerpt:
      'Een hybride warmtepomp is een aantrekkelijk alternatief voor bestaande gasketels. Lees hier hoe u de business case onderbouwt',
    tags: ['Warmtepompen', 'Hybride warmtepompen', 'Gasketels', 'Installatiebranche'],
    keyPoints: [
      'Een hybride warmtepomp is een combinatie van een gasketel en een warmtepomp',
      'Deze combinatie kan meer dan 40% aan energie besparen',
      'Een hybride warmtepomp is een duurzame en kostenefficiënte oplossing',
      'De ISDE-subsidie kan de aanschaf van een hybride warmtepomp ondersteunen',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wat is een hybride warmtepomp?', answer: 'Een hybride warmtepomp is een combinatie van een gasketel en een warmtepomp, die samenwerken om de warmtevraag van een woning te dekken.' },
      { question: 'Hoeveel energie kan een hybride warmtepomp besparen?', answer: 'Een hybride warmtepomp kan meer dan 40% aan energie besparen ten opzichte van een traditionele gasketel.' },
      { question: 'Kan ik een hybride warmtepomp combineren met zonnepanelen?', answer: 'Ja, een hybride warmtepomp kan prima worden gecombineerd met zonnepanelen, om nog meer energie te besparen en de CO2-uitstoot te verlagen.' },
      { question: 'Hoe kan ik de business case voor een hybride warmtepomp onderbouwen?', answer: 'U kunt de business case voor een hybride warmtepomp onderbouwen door de energiekosten te berekenen, de ISDE-subsidie te berekenen en de interviews met tevreden klanten te delen.' },
      { question: 'Wat zijn de voordelen van een hybride warmtepomp ten opzichte van een traditionele gasketel?', answer: 'Een hybride warmtepomp is een duurzame en kostenefficiënte oplossing, die minder fossiele brandstoffen verbruikt en minder CO2-uitstoot produceert.' },
    ],
  },
  {
    slug: 'stroomstoring-zonnepanelen-thuisbatterij',
    readingTimeMinutes: 4,
    title: 'Stroomstoring en zonnepanelen: hoe een thuisbatterij uw klant helpt',
    seoTitle: 'Stroomstoring overbruggen met zonnepanelen en thuisbatterij',
    image: '/og-thuisbatterij.jpg',
  description:
      'Wat gebeurt er met zonnepanelen tijdens een stroomstoring? Ontdek hoe u met een thuisbatterij en back-upfunctie uw klant voorziet van noodstroom.',
    date: '2026-07-15',
    excerpt:
      'Een standaard PV-systeem valt uit tijdens een stroomstoring. Ontdek hoe u met een thuisbatterij, EPS of ATS uw klanten toch van stroom voorziet.',
    tags: ['Thuisbatterijen', 'Zonnepanelen', 'Installatietechniek', 'Netbeheer'],
    keyPoints: [
      'Een standaard PV-systeem schakelt uit bij netuitval vanwege verplichte anti-islanding.',
      'Met een EPS-aansluiting levert u gerichte noodstroom op specifieke stopcontacten of een enkele groep.',
      'Volledig eilandbedrijf voor de hele woning vereist een externe ATS om het pand fysiek af te schakelen van het net.',
      'Voorzie de back-up van een correct TT-stelsel en aardpen om de veiligheid te waarborgen zonder net-aarding.',
      'Manage de klantverwachting: een batterij kan tijdens een winterse stroomuitval deels leeg zijn en heeft gelimiteerd piekvermogen.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Blijven zonnepanelen standaard werken tijdens een stroomstoring?', answer: 'Nee. Zonder specifieke back-upvoorzieningen of een eilandmodus schakelt de omvormer direct uit wanneer het net wegvalt. Dit is een verplichte veiligheidsmaatregel (anti-islanding).' },
      { question: 'Wat is het verschil tussen een EPS-uitgang en een ATS-systeem?', answer: 'Een EPS (Emergency Power Supply) is een uitgang op de omvormer die stroom levert aan één of meerdere specifieke groepen of stopcontacten. Een ATS (Automatic Transfer Switch) plaatst u direct achter de hoofdschakelaar en scheidt de hele woning fysiek van het elektriciteitsnet, waarna de hele groepenkast (binnen de vermogenslimieten) van stroom wordt voorzien.' },
      { question: 'Kan de klant een warmtepomp laten draaien op de noodstroomvoorziening?', answer: 'In theorie is dit mogelijk, maar in de praktijk vraagt een warmtepomp vaak een (aanloop)vermogen dat de limieten van de omvormer en batterij overschrijdt. Bovendien zal de batterij hierdoor zeer snel ontladen. Het is aan te raden zware verbruikers buiten de noodstroomcircuits te houden.' },
      { question: 'Is er een extra aardpen nodig bij het installeren van een noodstroomsysteem?', answer: 'Ja, in de meeste gevallen wel. Zodra een woning wordt losgekoppeld van het stroomnet (eilandbedrijf), kan de verbinding met de aarding van de netbeheerder vervallen. Een lokaal TT-stelsel met een adequate eigen aardpen is dan noodzakelijk om de werking van aardlekschakelaars te waarborgen.' },
    ],
  },
  {
    slug: 'energieopslag-toekomst-trends-installateurs',
    readingTimeMinutes: 7,
    title: 'Energieopslag in de toekomst: trends en kansen voor de installateur',
    seoTitle: 'Energieopslag toekomst: trends voor de installatiebranche',
    image: '/og-thuisbatterij.jpg',
  description:
      'Wat brengt de toekomst van energieopslag? Ontdek de belangrijkste trends, technologische ontwikkelingen en kansen voor Nederlandse installateurs.',
    date: '2026-07-15',
    excerpt:
      'De markt voor energieopslag ontwikkelt zich in sneltreinvaart. Ontdek hoe netcongestie, veranderende wetgeving en slimme EMS-sturing de rol van de thuisbatterij in de toekomst van de Nederlandse verduurzaming bepalen.',
    tags: ['Thuisbatterijen', 'Netcongestie', 'Subsidies & regelgeving'],
    keyPoints: [
      'De verschuiving van salderen naar maximale zelfconsumptie vanaf 2027 versterkt de noodzaak voor lokale opslag.',
      'De integratie van dynamische tarieven en slimme energiemanagementsystemen (EMS) optimaliseert de terugverdientijd.',
      'Nieuwe batterijtechnologieën zoals natrium-ion en solid-state veranderen de marktveiligheid en grondstoffenketen.',
      'Installateurs transformeren van pure productverkopers naar strategische energieadviseurs.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Wat is de invloed van de salderingsregeling op de toekomst van energieopslag?', answer: 'Vanaf 1 januari 2027 verdwijnt de salderingsregeling volledig. Hierdoor wordt het direct opslaan of slim verbruiken van zelfopgewekte zonne-energie essentieel. Energieopslag helpt om het rendement van zonnepanelen te behouden en terugleverkosten te minimaliseren.' },
      { question: 'Welke rol spelen dynamische energietarieven bij toekomstige energieopslag?', answer: 'Toekomstige opslagsystemen laden op wanneer de stroomprijzen negatief of zeer laag zijn, en ontladen tijdens piekuren wanneer de tarieven hoog zijn. Dit slimme handelsmodel verbetert de businesscase voor de eindgebruiker aanzienlijk, onafhankelijk van directe opwek.' },
      { question: 'Waarom is een energiemanagementsysteem (EMS) belangrijk bij energieopslag in de toekomst?', answer: 'Een EMS koppelt de batterij aan zonnepanelen, warmtepompen en laadpalen. Het zorgt voor een deterministisch berekende sturing op basis van weersvoorspellingen, het actuele huishoudelijke verbruiksprofil en dynamische energieprijzen.' },
    ],
  },
  {
    slug: 'hybride-warmtepomp-dimensionering-gasketel',
    readingTimeMinutes: 6,
    title: 'Hybride warmtepomp dimensioneren: gasketel behouden of volledig elektrisch gaan?',
    seoTitle: 'Hybride warmtepomp dimensionering: gids voor installateurs',
    image: '/og-warmtepomp.jpg',
    description:
      'Hoe pakt u hybride warmtepomp dimensionering aan? Ontdek de afweging tussen een bivalente opstelling en all-electric voor uw klanten.',
    date: '2026-07-15',
    excerpt:
      'Voor welke klanten is een hybride warmtepomp de beste keuze, en wanneer adviseert u all-electric? Een diepgaande gids over bivalente dimensionering, warmteverlies en netbelasting.',
    tags: ['Warmtepompen', 'Installatietechniek', 'Rendement'],
    keyPoints: [
      'De basis van hybride warmtepomp dimensionering is een nauwkeurige transmissieberekening en het bepalen van het bivalente punt.',
      'De afweging tussen bivalent (hybride) en monovalent (all-electric) hangt direct samen met de isolatiegraad en het afgiftesysteem.',
      'Netbeheer Nederland adviseert kritisch te kijken naar gelijktijdigheid om overbelasting van het elektriciteitsnet te voorkomen.',
      'ISDE-subsidieonderbouwing via de RVO vereist kloppende technische specificaties en goedgekeurde meldcodes.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wat is het bivalente punt bij hybride warmtepomp dimensionering?', answer: 'Het bivalente punt is de buitentemperatuur waarbij de warmtepomp het warmteverlies van de woning niet meer volledig zelfstandig kan dekken. Beneden deze temperatuur moet de gasketel of een elektrisch element bijspringen om de woning comfortabel warm te houden.' },
      { question: 'Wanneer is een all-electric warmtepomp beter dan een hybride opstelling?', answer: 'Een all-electric (monovalente) warmtepomp is de beste keuze als de woning zeer goed geïsoleerd is (minimaal label B, maar bij voorkeur label A of hoger), beschikt over een afgiftesysteem op lage temperatuur en de netaansluiting voldoende capaciteit heeft.' },
      { question: 'Hoe beïnvloedt de stooklijn de dimensionering van de warmtepomp?', answer: 'De stooklijn bepaalt bij welke watertemperatuur het afgiftesysteem de woning verwarmt op basis van de buitentemperatuur. Hoe lager de stooklijn kan worden ingesteld, hoe efficiënter de warmtepomp werkt (hogere SCOP), wat directe invloed heeft op het benodigde vermogen.' },
      { question: 'Waar vind ik de actuele subsidievoorwaarden voor warmtepompen?', answer: 'De meest actuele voorwaarden, startbedragen en de officiële meldcodelijst voor de ISDE-subsidie worden gepubliceerd en beheerd door de Rijksdienst voor Ondernemend Nederland (rvo.nl).' },
    ],
  },
  {
    slug: 'seizoensvariabiliteit-zonnepanelen-rendement',
    readingTimeMinutes: 7,
    title: 'De impact van seizoensvariabiliteit op zonnepanelen rendement: hoe houdt u hier rekening mee in uw advies?',
    seoTitle: 'Zonnepanelen rendement en seizoensinvloeden berekenen',
    image: '/og-zonnepanelen.jpg',
    description:
      'Hoe beïnvloedt seizoensvariabiliteit het zonnepanelen rendement? Praktische handvatten voor installateurs voor een realistisch opwekprofiel.',
    date: '2026-07-16',
    excerpt:
      'Seizoensvariabiliteit heeft een enorme impact op de opbrengst van PV-systemen. Ontdek hoe u als installateur een realistisch zonnepanelen rendement berekent en adviseert.',
    tags: ['Zonnepanelen', 'Rendement', 'Installatietechniek', 'Adviesvaardigheden'],
    keyPoints: [
      'Begrijp de verdeling van de jaarlijkse PV-opbrengst over de seizoenen in Nederland.',
      'Leer hoe de temperatuurcoëfficiënt het zonnepanelen rendement op hete zomerdagen beïnvloedt.',
      'Ontdek waarom de afbouw van de salderingsregeling dwingt tot sturen op uurprofielen.',
      'Krijg concrete handvatten om seizoenspatronen transparant te presenteren aan uw klanten.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Hoeveel procent van de jaaropbrengst wordt in de winter opgewekt?', answer: 'In de meteorologische winter (december, januari en februari) wekken zonnepanelen in Nederland gemiddeld slechts 8 tot 10 procent van hun totale jaarlijkse opbrengst op. De resterende 90 procent wordt verdeeld over de lente, zomer en herfst, waarbij de piek in mei en juni ligt.' },
      { question: 'Waarom daalt het rendement van zonnepanelen als het erg warm is?', answer: 'Dit komt door de temperatuurcoëfficiënt van de zonnecellen. Naarmate de temperatuur van het paneel stijgt boven de standaard testconditie van 25 graden Celsius, daalt de spanning van de cellen. Dit leidt tot een vermogensverlies van gemiddeld 0,3 tot 0,4 procent per graad temperatuurstijging.' },
      { question: 'Hoe beïnvloedt de afschaffing van de salderingsregeling het advies over seizoensvariabiliteit?', answer: 'Zolang de salderingsregeling actief is, mag winterverbruik worden weggestreept tegen zomeropwekking. Na de afschaffing vervalt dit voordeel. Het zonnepanelen rendement wordt dan sterk afhankelijk van directe zelfconsumptie en slimme opslag, omdat overtollige zomerstroom tegen lage tarieven wordt teruggeleverd.' },
    ],
  },
  {
    slug: 'pdf-documentherkenning-offerteproces-installateurs',
    readingTimeMinutes: 5,
    title: 'Offerte software voor installatietechniek: sneller via pdf-import',
    seoTitle: 'Offerte software installatietechniek: pdf-herkenning',
    description:
      'Ontdek hoe slimme offerte software voor de installatietechniek met pdf-documentherkenning uw energieprofielen en adviesrapporten automatiseert.',
    date: '2026-07-17',
    excerpt:
      'Handmatig energienota\'s overtypen in uw rekentool kost tijd en is foutgevoelig. Ontdek hoe pdf-documentherkenning uw offerteproces voorgoed versnelt en professionaliseert.',
    tags: ['Bedrijfsvoering', 'Software', 'Zonnepanelen', 'Thuisbatterijen'],
    keyPoints: [
      'Bespaar kostbare tijd door handmatige data-invoer volledig over te slaan.',
      'Drastische verlaging van de foutmarge bij het invoeren van historische verbruiksdata.',
      'Zorgvuldige naleving van de privacywetgeving (AVG) bij het verwerken van klantinformatie.',
      'Versnel de doorlooptijd van uw offertes en verhoog de conversie in het adviesgesprek.',
    ],
    category: 'Subsidies',
    faq: [
      { question: 'Wat is pdf-documentherkenning in de installatietechniek?', answer: 'Dit is de geautomatiseerde extractie van gestructureerde verbruiksgegevens uit digitale energienota\'s en jaarrekeningen door middel van algoritmen, waardoor handmatige invoer door een adviseur overbodig wordt.' },
      { question: 'Is het uploaden van energienota\'s AVG-proof?', answer: 'Ja, mits de software voldoet aan de richtlijnen van de Autoriteit Persoonsgegevens. Dit betekent dat persoonsgegevens veilig worden verwerkt, versleuteld worden verzonden en niet langer dan noodzakelijk worden bewaard.' },
      { question: 'Welke bestanden kunnen door deze software worden uitgelezen?', answer: 'De software herkent gestructureerde pdf-bestanden van de bekende Nederlandse energieleveranciers en netbeheerders, inclusief de gedetailleerde verbruikstabellen en tariefspecificaties.' },
    ],
  },
  {
    slug: 'btw-op-thuisbatterij',
    readingTimeMinutes: 7,
    title: 'Btw op thuisbatterijen: hoe adviseert u uw klant over btw-teruggave?',
    seoTitle: 'Btw op thuisbatterij: fiscale regels & advies',
    description:
      'Hoe zit het met de btw op een thuisbatterij? Ontdek de fiscale voorwaarden voor btw-teruggave en hoe u uw klant als installateur adviseert.',
    date: '2026-07-17',
    excerpt:
      'De btw op een thuisbatterij terugvragen is een belangrijk verkoopargument voor installateurs. Ontdek de voorwaarden van de Belastingdienst en de KOR.',
    tags: ['Thuisbatterijen', 'Subsidies & regelgeving', 'Bedrijfsvoering installateur'],
    keyPoints: [
      'Btw-teruggave op een thuisbatterij is voor particulieren mogelijk onder specifieke voorwaarden van de Belastingdienst.',
      'De koppeling met een dynamisch energiecontract is essentieel voor het aantonen van actieve stroomhandel.',
      'De Kleineondernemersregeling (KOR) kan van invloed zijn op het recht op btw-teruggave van uw klant.',
      'Transparante advisering over het fiscale traject voorkomt onverwachte naheffingen en verhoogt uw offerteconversie.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Is er een nultarief voor de btw op een thuisbatterij?', answer: 'Nee, in tegenstelling tot zonnepanelen geldt voor een thuisbatterij het standaard btw-tarief. Particulieren kunnen deze btw echter achteraf terugvragen via de Belastingdienst als zij aan de gestelde voorwaarden voldoen.' },
      { question: 'Kan een klant met een vast energiecontract de btw op een thuisbatterij terugvragen?', answer: 'In de regel niet. De Belastingdienst vereist actieve stroomhandel om te spreken van btw-ondernemerschap. Dit is alleen mogelijk met een dynamisch energiecontract waarbij de stroomtarieven per uur fluctueren.' },
      { question: 'Wat gebeurt er met de btw-teruggave als de klant al in de KOR zit?', answer: 'Als de klant al is aangemeld voor de Kleineondernemersregeling (KOR), is btw-teruggave op de thuisbatterij niet direct mogelijk. De klant moet de minimale looptijd van de KOR uitzitten of zich afmelden, wat fiscale gevolgen kan hebben. Adviseer uw klant altijd dit vooraf te toetsen bij de Belastingdienst.' },
    ],
  },
  {
    slug: 'scop-warmtepomp-berekenen-stroomverbruik',
    readingTimeMinutes: 8,
    title: 'SCOP-waarde van een warmtepomp: hoe vertaalt u dit naar een realistisch extra stroomverbruik?',
    seoTitle: 'SCOP warmtepomp berekenen: realistisch stroomverbruik',
    description:
      'Hoe kunt u de SCOP van een warmtepomp berekenen en vertalen naar een realistisch stroomverbruik? Handige tips en rekenvoorbeelden voor de installateur.',
    date: '2026-07-20',
    excerpt:
      'De SCOP-waarde is een belangrijke indicator voor warmtepomprendement, maar hoe vertaalt u dit naar een realistisch extra stroomverbruik voor uw klant?',
    tags: ['Warmtepompen', 'Rendement', 'Installatietechniek', 'Dimensionering'],
    keyPoints: [
      'Begrijp het fundamentele verschil tussen de momentane COP en de seizoensgebonden SCOP.',
      'Leer hoe u de warmtebehoefte van de woning nauwkeurig bepaalt als basis voor de verbruiksberekening.',
      'Houd rekening met de lagere COP voor tapwaterbereiding om onderschatting van het stroomverbruik te voorkomen.',
      'Corrigeer de theoretische SCOP-waarde op basis van het gekozen afgiftesysteem en de stooklijn.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wat is het verschil tussen COP en SCOP?', answer: 'De COP is een momentopname van het rendement bij één specifieke buitentemperatuur en cv-watertemperatuur. De SCOP berekent het gemiddelde rendement over een volledig stookseizoen, gecorrigeerd voor het Nederlandse klimaatprofiel.' },
      { question: 'Waarom mag ik de SCOP voor ruimteverwarming niet gebruiken voor tapwater?', answer: 'Voor warm tapwater moet de warmtepomp cv-water van een veel hogere temperatuur leveren (meestal tussen de 50 en 58 graden Celsius). Dit grotere temperatuurverschil verlaagt het rendement aanzienlijk, waardoor de tapwater-COP vaak veel lager ligt dan de ruimteverwarmings-SCOP.' },
      { question: 'Hoe beïnvloedt de stooklijn het werkelijke stroomverbruik?', answer: 'Een weersafhankelijke regeling (stooklijn) verlaagt de aanvoertemperatuur wanneer het buiten milder is. Hierdoor stijgt het rendement van de warmtepomp op die dagen, wat resulteert in een gunstiger gemiddeld jaarverbruik.' },
    ],
  },
  {
    slug: 'laadpaal-netaansluiting-capaciteit-3x25a',
    readingTimeMinutes: 7,
    title: 'Laadpaal op een 3x25A netaansluiting: adviseren over capaciteit en gelijktijdigheid',
    seoTitle: 'Laadpaal netaansluiting capaciteit op 3x25A',
    description:
      'Hoe adviseert u over laadpaal netaansluiting capaciteit bij 3x25A? Alles over gelijktijdigheid, dynamische load balancing en overbelasting.',
    date: '2026-07-20',
    excerpt:
      'Een laadpaal installeren op een standaard 3x25A netaansluiting vraagt om een slimme aanpak. Ontdek hoe u adviseert over gelijktijdigheid, overbelasting en load balancing.',
    tags: ['Laadpalen', 'Installatietechniek', 'Netcapaciteit'],
    keyPoints: [
      'De standaard residentiële 3x25A netaansluiting raakt snel overbelast bij de combinatie van een laadpaal, warmtepomp en andere zware verbruikers.',
      'Bij een laadpaal is de gelijktijdigheidsfactor volgens de NEN 1010 gelijk aan 1, wat een aanzienlijke impact heeft op de resterende capaciteit.',
      'Dynamische load balancing via de P1-poort is essentieel om de selectiviteit te waarborgen en uitschakeling van de hoofdbeveiliging te voorkomen.',
      'Een integraal energieprofiel waarin opwek, opslag en verbruik samenkomen, vormt de basis voor een risicovrij en betrouwbaar installatieadvies.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Kan een 11 kW laadpaal altijd op een standaard 3x25A netaansluiting?', answer: 'In theorie levert een 3x25A aansluiting maximaal 17,25 kW, wat voldoende is voor een 11 kW laadpaal (die 3x16A ofwel 11,04 kW vraagt). In de praktijk is het risico op overbelasting echter zeer groot zodra andere zware verbruikers, zoals een warmtepomp of inductiekookplaat, tegelijkertijd inschakelen. Dynamische load balancing is daarom in vrijwel alle gevallen noodzakelijk.' },
      { question: 'Wat schrijft de NEN 1010 voor over de gelijktijdigheid van laadpalen?', answer: 'De NEN 1010 schrijft voor dat voor laadpunten voor elektrische voertuigen een gelijktijdigheidsfactor van 1 (100%) moet worden gehanteerd. Dit komt omdat een laadpaal gedurende langere tijd onafgebroken het maximale vermogen kan afnemen, in tegenstelling tot huishoudelijke apparaten die cyclisch werken.' },
      { question: 'Wanneer is een netverzwaring naar 3x35A aan te raden voor een laadpaal?', answer: 'Een netverzwaring is aan te raden wanneer de structurele basislast van de woning (bijvoorbeeld door een grote all-electric warmtepomp, een elektrische kookplaat en een aircosysteem) zo hoog is dat er zelfs met load balancing onvoldoende vermogen overblijft om de auto op een acceptabele snelheid op te laden. Houd hierbij rekening met de hogere jaarlijkse vastrechtkosten van de netbeheerder.' },
    ],
  },
  {
    slug: 'airco-als-verwarming-berekenen',
    readingTimeMinutes: 7,
    title: 'Airco als verwarming: hoe berekent u de gasbesparing en het extra stroomverbruik voor uw klant?',
    seoTitle: 'Airco als verwarming berekenen: stappenplan',
    description:
      'Hoe kunt u de gasbesparing en het extra stroomverbruik van een airco als verwarming berekenen? Leer de exacte formules en ISSO-normen voor uw advies.',
    date: '2026-07-21',
    excerpt:
      'Wilt u voor uw klant de overstap van gas naar een airco als verwarming doorrekenen? Ontdek de exacte ISSO-formules om de gasbesparing en het extra stroomverbruik betrouwbaar te bepalen.',
    tags: ['Airco', 'Rendement', 'Installatietechniek', 'Warmtepompen'],
    keyPoints: [
      'Een m³ Gronings aardgas levert volgens ISSO-normen netto circa 8,8 kWh thermische warmte via een HR-ketel.',
      'De SCOP-waarde is leidend voor het berekenen van het seizoensgebonden elektriciteitsverbruik van de airco.',
      'Airco\'s verwarmen decentraal; de invloed op het tapwaterverbruik moet altijd apart worden gecalculeerd.',
      'De verhouding tussen gasreductie en stroomtoename hangt direct samen met de isolatieklasse en het stookgedrag.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoeveel stroom verbruikt een airco gemiddeld bij het verwarmen van een ruimte?', answer: 'Het stroomverbruik hangt direct af van de thermische warmtevraag van de ruimte en de SCOP van het systeem. Bij een gemiddelde jaarlijkse warmtebehoefte van 2200 kWh en een SCOP van 4,0 verbruikt de airco op jaarbasis circa 550 kWh aan elektriciteit.' },
      { question: 'Kan een airco de cv-ketel volledig vervangen voor de hele woning?', answer: 'Technisch kan een multi-splitsysteem met voldoende vermogen een woning volledig verwarmen, mits de transmissieberekening klopt. Er is dan wel een aparte elektrische oplossing nodig voor warm tapwater, zoals een warmtepompboiler, omdat een airco (lucht-lucht warmtepomp) geen sanitair water kan verwarmen.' },
      { question: 'Waarom daalt de COP-waarde van een airco als het buiten erg koud is?', answer: 'Bij lage buitentemperaturen is het temperatuurverschil tussen de buitenlucht en de gewenste binnentemperatuur groter, waardoor de compressor harder moet werken. Bovendien activeert het systeem periodiek een ontdooicyclus om ijsvorming op de buitenunit te smelten, wat extra energie kost.' },
    ],
  },
  {
    slug: 'conversie-verhogen-offertes-installatiebedrijf',
    readingTimeMinutes: 6,
    title: 'Conversie verhogen van offertes voor uw installatiebedrijf: de kracht van een digitaal adviesrapport',
    seoTitle: 'Conversie verhogen offertes installatiebedrijf: advies',
    description:
      'Conversie verhogen van offertes voor uw installatiebedrijf? Ontdek hoe een transparant digitaal adviesrapport het vertrouwen van uw klant vergroot.',
    date: '2026-07-22',
    excerpt:
      'Verhoog de conversie van uw installatie-offertes door kille prijsopgaves te vervangen door transparante, geautomatiseerde digitale adviesrapporten.',
    tags: ['Bedrijfsvoering', 'Offerteproces', 'Adviesrapport'],
    keyPoints: [
      'Vervang kille prijsopgaven door transparante digitale adviesrapporten die vertrouwen bouwen',
      'Ondervang twijfels over de salderingsregeling 2027 en terugleverkosten met heldere scenario\'s',
      'Combineer opwek, opslag en verbruik in één geautomatiseerd energieprofiel zonder dubbeltellingen',
      'Verklein de uitval in uw verkoop-pipeline en voorkom dat u in een zuiver prijsgevecht belandt',
    ],
    category: 'Bedrijfsvoering',
    faq: [
      { question: 'Waarom converseren traditionele PDF-offertes minder goed in de huidige markt?', answer: 'Traditionele offertes tonen vaak alleen materiaallijsten en een eindbedrag. In de huidige markt met veranderende regelgeving rondom de salderingsregeling, terugleverkosten en netcongestie roept een kale prijsopgave twijfel op bij de klant. Een adviesrapport legt juist uit wáárom een specifieke oplossing gekozen is.' },
      { question: 'Hoe helpt een digitaal adviesrapport bij vragen over de salderingsregeling per 2027?', answer: 'Door in het advies rapport doorgerekende scenario\'s te tonen voor zowel de periode tot 2027 als de jaren daarna, ziet de klant exact wat de impact is op het rendement en de zelfconsumptie. Dit neemt de angst voor veranderende wetgeving weg.' },
      { question: 'Hoe voorkomt u dubbele tellingen bij combinatie-offertes van warmtepomp, batterij en zonnepanelen?', answer: 'Door gebruik te maken van één geautomatiseerd en integraal rekenmodel worden de stroomopwekking van zonnepanelen, het extra verbruik van de warmtepomp en de opslag van de thuisbatterij op elkaar afgestemd in één doorlopend energieprofiel.' },
      { question: 'Kost het opstellen van een uitgebreid digitaal adviesrapport niet veel extra tijd?', answer: 'Nee, mits u gebruikmaakt van gespecialiseerde advies- en rekensoftware. Door slimme gegevensinvoer, zoals pdf-documentherkenning van energienota\'s en geautomatiseerde rekenmodellen, genereert u een compleet rapport binnen enkele minuten.' },
    ],
  },
  {
    slug: 'micro-omvormer-vs-centrale-omvormer-advies',
    readingTimeMinutes: 7,
    title: 'Micro-omvormer vs centrale omvormer met optimizers: onderbouw uw keuze in de offerte',
    seoTitle: 'Micro omvormer vs centrale omvormer advies: gids',
    description:
      'Hoe kiest u tussen micro-omvormers en een centrale omvormer met optimizers? Lees de technische criteria, NEN 1010 eisen en offerte-onderbouwing.',
    date: '2026-07-23',
    excerpt:
      'Ontdek hoe u als installateur de keuze tussen micro-omvormers en een centrale omvormer met optimizers technisch onderbouwt met NEN 1010-normen, schaduwanalyse en rendementsberekeningen.',
    tags: ['Zonnepanelen', 'Omvormers', 'Installatietechniek', 'NEN 1010'],
    keyPoints: [
      'Verschil in DC-spanning op het dak en de impact op de brandveiligheid volgens NEN 1010.',
      'Impact van schaduwwerking, complexe dakvlakken en uitbreidbaarheid op het systeemrendement.',
      'Onderhoudbaarheid, thermische belasting en uitvalrisico\'s per systeemarchitectuur.',
      'Onderbouwing in de offerte op basis van objectieve meetgegevens en de NEN 1010-normering.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wanneer kiest u voor micro-omvormers boven een centrale omvormer met optimizers?', answer: 'Micro-omvormers zijn de aangewezen keuze bij complexe daken met meerdere oriëntaties, harde schaduwelementen, kleine systeemgroottes, of situaties waarin hoge gelijkspanning (DC) op het dak en in het pand om veiligheidsredenen ongewenst is.' },
      { question: 'Hoe verhouden beide systemen zich tot de veiligheidseisen van NEN 1010?', answer: 'Bij micro-omvormers wordt de gelijkstroom direct achter het zonnepaneel omgezet naar 230V wisselstroom (AC), waardoor er geen hoge DC-stringspanningen ontstaan. Bij centrale omvormers met optimizers blijft de DC-stringspanning op het dak tijdens werking hoog, al beschikken moderne optimizers over actieve spanningsreductie bij uitschakeling.' },
      { question: 'Is een installatie met micro-omvormers eenvoudiger modulair uit te breiden?', answer: 'Ja. Omdat elk paneel een afzonderlijke omvormer heeft die op de AC-buskabel wordt aangesloten, is een uitbreiding niet gebonden aan de maximale ingangsspanning of MPP-trackers van een centrale omvormer.' },
      { question: 'Welke invloed heeft de omgevingstemperatuur op de levensduur van de omvormers?', answer: 'Micro-omvormers en optimizers hangen direct onder de zonnepanelen en worden blootgesteld aan thermische schommelingen. Centrale omvormers hangen binnen op een koelere plek. Een goede montage met voldoende ventilatieruimte achter de zonnepanelen is bij dakgekoppelde elektronica essentieel om de levensduur te borgen.' },
    ],
  },
  {
    slug: 'geautomatiseerd-verduurzamingsrapport-software',
    readingTimeMinutes: 5,
    title: 'Geautomatiseerd verduurzamingsrapport software: zo verkort u uw doorlooptijd',
    seoTitle: 'Geautomatiseerd verduurzamingsrapport software kiezen',
    description:
      'Met geautomatiseerd verduurzamingsrapport software verkort u de doorlooptijd van uw adviestrajecten en verhoogt u de conversie op uw installatieoffertes.',
    date: '2026-07-23',
    excerpt:
      'Ontdek hoe geautomatiseerd verduurzamingsrapport software de doorlooptijd van uw adviestraject verkort, fouten voorkomt en de conversie van uw offertes verhoogt.',
    tags: ['Software', 'Verduurzamingsrapport', 'Adviesproces', 'Installatietechniek'],
    keyPoints: [
      'Handmatige gegevensinvoer en complexe spreadsheets vertragen het adviestraject van installateurs aanzienlijk.',
      'Geautomatiseerde software bundelt opwek, opslag, warmte en laadpaaladvies in één integraal rapport.',
      'Gestandaardiseerde rekenmodellen borgen de aansluiting op actuele regelgeving en RVO-subsidie-eisen.',
      'Kortere doorlooptijden tussen de aanvraag en het rapport verhogen de conversie en klanttevredenheid.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat is het grootste voordeel van geautomatiseerd verduurzamingsrapport software voor installateurs?', answer: 'Het grootste voordeel is de forse tijdsbesparing per klantdossier. In plaats van uren handmatig rekenen in spreadsheets genereert de software binnen enkele minuten een integraal adviesrapport waarin zonnepanelen, batterijen, warmtepompen en laadpalen samenhangend worden doorgerekend.' },
      { question: 'Hoe voorkomt software fouten bij het combineren van meerdere verduurzamingsmaatregelen?', answer: 'Geautomatiseerde software maakt gebruik van één centraal en doorlopend energieprofiel. Hierdoor wordt dubbeltelling van eigenverbruik of overschatting van het besparingspotentieel voorkomen wanneer zonnepanelen, een thuisbatterij en een warmtepomp samen worden geadviseerd.' },
      { question: 'Voldoen de rapporten uit geautomatiseerde software aan de eisen voor subsidieaanvragen?', answer: 'Ja, professionele software bouwt adviesrapporten op volgens de technische normen en eisen die de RVO stelt aan subsidieaanvragen, zoals bij de ISDE voor warmtepompen. Dit voorkomt vertraging en afwijzing bij de subsidieaanvraag door de klant.' },
      { question: 'Hoe helpt een geautomatiseerd adviesrapport bij het verhogen van de offerteconversie?', answer: 'Een helder, visueel en transparant adviesrapport bouwt direct vertrouwen op bij de woning- of pandeigenaar. Omdat de klant sneller antwoord krijgt en het rendement overzichtelijk wordt gepresenteerd, beslist de klant sneller en stijgt de conversie.' },
    ],
  },
  {
    slug: 'dynamic-load-balancing-laadpaal-adviseren',
    readingTimeMinutes: 7,
    title: 'Dynamic load balancing laadpaal adviseren: overbelasting voorkomen op locatie',
    seoTitle: 'Dynamic load balancing laadpaal adviseren: zo werkt het',
    description:
      'Dynamic load balancing laadpaal adviseren? Voorkom overbelasting op de netaansluiting en onderbouw uw advies. Praktische gids voor installateurs.',
    date: '2026-07-24',
    excerpt:
      'Hoe adviseert u dynamic load balancing bij laadpalen? Ontdek hoe u met slimme lastbalancering overbelasting van de netaansluiting voorkomt en een onderbouwd advies geeft.',
    tags: ['Laadpalen', 'Netaansluiting', 'Dynamic Load Balancing', 'Installatietechniek'],
    keyPoints: [
      'Dynamic load balancing (DLB) meet het actuele huishoudelijke verbruik via de P1-poort of CT-spoelen en past het laadvermogen automatisch aan volgens de IEC 61851-norm.',
      'Op een standaard 3x25A netaansluiting is DLB essentieel om het risico op overbelasting van de hoofdzekering bij gelijktijdig gebruik van een warmtepomp of kookplaat tot een minimum te beperken.',
      'Een onderbouwd adviesgesprek voorkomt onnodige en kostbare netuitbreidingen door de capaciteit van de aansluiting vooraf inzichtelijk te maken voor de klant.',
      'Geïntegreerde adviessoftware combineert het laadprofiel met overige verduurzamingsmaatregelen tot één transparant adviesrapport.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Wat is het verschil tussen statische en dynamische load balancing bij een laadpaal?', answer: 'Bij statische load balancing stelt u een vast maximaal laadvermogen in dat nooit wordt overschreden, ongeacht het overige verbruik. Bij dynamische load balancing wordt het beschikbare vermogen continu in real-time gemeten via de P1-poort of CT-spoelen, waardoor de laadpaal direct bijschakelt wanneer het overige verbruik in het pand daalt.' },
      { question: 'Is dynamic load balancing verplicht bij de installatie van een laadpaal?', answer: 'Volgens de NEN 1010-normen is dynamic load balancing niet formeel wettelijk verplicht, maar in de praktijk is het bij een 11 kW laadpaal op een standaard 3x25A netaansluiting vrijwel onmisbaar. Zonder dynamische sturing is het risico op het doorslaan van de hoofdzekering bij gelijktijdig gebruik van apparaten zoals een warmtepomp of inductiekookplaat zeer groot.' },
      { question: 'Hoe communiceert een laadpaal met de slimme meter voor dynamic load balancing?', answer: 'De communicatie verloopt meestal via een fysieke datakabel (UTP) of een draadloze module tussen de P1-poort van de slimme meter (SMR 4.2 of SMR 5.0 protocol) of externe CT-stroomspoelen en de laadpaal. De laadpaal gebruikt dit signaal om conform de IEC 61851-norm het laadsignaal (PWM) naar het voertuig aan te passen.' },
      { question: 'Kan dynamic load balancing worden gecombineerd met zonnepanelen en een thuisbatterij?', answer: 'Ja, moderne laadpalen en energiemanagementsystemen (EMS) kunnen het laadvermogen afstemmen op zowel de netbelasting als de actuele opwek van zonnepanelen en de status van een thuisbatterij. Hierdoor kan het laadpunt voorrang geven aan het laden op eigen zonne-energie.' },
    ],
  },
  {
    slug: 'geluidsnorm-warmtepomp-buiteneenheid-advies',
    readingTimeMinutes: 7,
    title: 'Geluidsnormen voor warmtepompen: hoe onderbouwt u de plaatsing van de buiteneenheid in uw advies?',
    seoTitle: 'Geluidsnorm warmtepomp buiteneenheid: advies',
    description:
      'Hoe voldoet u aan de geluidsnorm warmtepomp buiteneenheid? Lees hoe u als installateur geluidsberekeningen en plaatsing onderbouwt in uw advies.',
    date: '2026-07-27',
    excerpt:
      'Als installateur bent u gebonden aan de BBL-geluidsnormen voor buiten opgestelde warmtepompen. Ontdek hoe u afstand, reflecties en omkastingen onderbouwt in uw klantadvies.',
    tags: ['Warmtepompen', 'Geluidsnormen', 'Installatietechniek', 'Buiteneenheid'],
    keyPoints: [
      'Het Besluit bouwwerken leefomgeving (BBL) stelt een grenswaarde van maximaal 40 dB(A) \'s nachts en 45 dB(A) overdag op de erfgrens.',
      'Het verschil tussen geluidsvermogen (Lwa) en geluidsdruk (Lp) vormt de rekenbasis bij het bepalen van de juiste afstand.',
      'Plaatsing nabij een buitenwand of in een hoek verhoogt de geluidsdruk met 3 tot 6 dB(A) door reflectie van geluidsgolven.',
      'Trillingsdempers, nachtmodus en akoestische omkastingen zijn effectieve maatregelen bij krappe kavelgrenzen.',
      'Een heldere akoestische onderbouwing in het adviesrapport voorkomt burenconflicten en aansprakelijkheid achteraf.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Welke geluidsnorm geldt er voor de buiteneenheid van een warmtepomp?', answer: 'Volgens artikel 3.21 van het Besluit bouwwerken leefomgeving (BBL) mag het geluidsdrukniveau veroorzaakt door een buiten opgestelde warmtepomp op de erfgrens met de buren (of bij een te openen raam van een woonfunctie) maximaal 40 dB(A) bedragen tussen 23:00 en 07:00 uur, en maximaal 45 dB(A) tussen 07:00 en 23:00 uur.' },
      { question: 'Wat is het verschil tussen geluidsvermogen (Lwa) en geluidsdruk (Lp)?', answer: 'Geluidsvermogen (Lwa) is de broneigenschap van de warmtepomp op de machine zelf, gemeten in een laboratorium. Geluidsdruk (Lp) is de daadwerkelijk waargenomen geluidsintensiteit op een specifieke plek (zoals de perceelgrens), beïnvloed door afstand, obstakels en reflecterende wanden.' },
      { question: 'Hoeveel invloed heeft een muur of hoek op het geluidsniveau van de buiteneenheid?', answer: 'Plaatsing vlak voor een harde gevel voegt door geluidsreflectie circa 3 dB(A) toe aan de geluidsdruk. Een plaatsing in een binnenhoek tussen twee muren verhoogt het geluidsdrukniveau met circa 6 dB(A) ten opzichte van een vrijstaande opstelling.' },
      { question: 'Wie is verantwoordelijk als de warmtepomp na installatie niet voldoet aan de geluidsnorm?', answer: 'De gebouweigenaar is juridisch verantwoordelijk voor het naleven van het BBL, maar u als installateur heeft een zorgplicht. Met een schriftelijke akoestische onderbouwing vooraf toont u aan dat het systeem zorgvuldig en compliant is ontworpen.' },
    ],
  },
  {
    slug: 'koelvermogen-airco-berekenen',
    readingTimeMinutes: 7,
    title: 'Koelvermogen van een airco berekenen: hoe onderbouwt u het benodigde vermogen per ruimte?',
    seoTitle: 'Koelvermogen airco berekenen: onderbouwing per ruimte',
    description:
      'Koelvermogen van een airco berekenen per ruimte? Ontdek de ISSO-factoren, m3-berekeningen, isolatieklassen en het invullen van een kloppend adviesrapport.',
    date: '2026-07-27',
    excerpt:
      'Hoe berekent u als installateur het benodigde koelvermogen van een airco per ruimte exact? Een heldere uitleg van de ISSO-methodiek, vermogensklassen, isolatiefactoren en de impact op het totale energieprofiel.',
    tags: ['Airco', 'Installatietechniek', 'Koelvermogen', 'Energierapport'],
    keyPoints: [
      'Het berekenen van het koelvermogen vereist een precieze analyse van het ruimtevolume (m³) en de thermische kenmerken van de schil.',
      'De ISSO-methodiek onderscheidt vermogensklassen (30 tot 50 Watt per m³) op basis van isolatiewaarde, glasoppervlak en zonbelasting.',
      'Overdimensionering leidt tot pendelgedrag en efficiëntieverlies, terwijl onderdimensionering het gewenste comfort verhindert.',
      'Een onderbouwde berekening koppelt het koel- en verwarmingsvermogen van de airco direct aan de totale energiebalans en zonnepaneel-opwek.',
    ],
    category: 'Airco',
    faq: [
      { question: 'Hoeveel Watt koelvermogen is gemiddeld nodig per kubieke meter (m³)?', answer: 'De algemeen gehanteerde richtlijn kent een spreiding van 30 tot 50 Watt per m³. Een goed geïsoleerde ruimte met HR++ of triple glas vereist doorgaans 30 Watt per m³, terwijl ruimtes met een hoog glasoppervlak, plat dak of matige isolatie al snel 40 tot 50 Watt per m³ vragen.' },
      { question: 'Wat is het risico van een overgedimensioneerde airco?', answer: 'Bij overdimensionering kan de inverter van de airconditioning niet ver genoeg terugmoduleren. Dit veroorzaakt een zogenaamd pendel-effect (frequent in- en uitschakelen van de compressor), wat leidt tot een hoger energieverbruik, grotere temperatuurschommelingen en versnelde slijtage.' },
      { question: 'Welke standaarden en richtlijnen onderbouwen een professionele koellastberekening?', answer: 'Professionele installateurs baseren hun advies op de richtlijnen van ISSO (zoals ISSO-publicatie 51 en 74 voor koellastberekeningen) en NEN-EN 14511 / NEN-EN 14825 voor seizoensprestaties (SEER en SCOP).' },
      { question: 'Hoe beïnvloedt een airco het totale energieprofiel van de woning?', answer: 'In de zomer vraagt de airco koelstroom op momenten dat zonnepanelen veel opwekken. In het stookseizoen werkt de airco als efficiënte lucht-lucht warmtepomp. Door het stroomverbruik in beide seizoenen mee te nemen, ontstaat een integraal en realistisch energie-advies.' },
    ],
  },
  {
    slug: 'monoblock-vs-split-warmtepomp',
    readingTimeMinutes: 7,
    title: 'Monoblock of split-warmtepomp: hoe onderbouwt u de keuze in uw klantadvies en offerte?',
    seoTitle: 'Monoblock vs split warmtepomp: onderbouw uw advies',
    description:
      'Twijfelt u tussen een monoblock vs split warmtepomp? Ontdek hoe u installatie-eisen, F-gassen en efficiëntie onderbouwt in uw advies en offerte.',
    date: '2026-07-28',
    excerpt:
      'Een gedegen keuze tussen een monoblock en een split-warmtepomp vraagt om inzicht in F-gascertificering, bouwkundige ruimte, geluidsnormen en leidingsverliezen. Zo onderbouwt u dit helder in uw offertes.',
    tags: ['Warmtepompen', 'Installatietechniek', 'F-gassen', 'Offerteproces'],
    keyPoints: [
      'Het fundamentele verschil ligt in het koudemiddelcircuit: bij een monoblock blijft dit in de buiteneenheid, bij een split loopt het tot in de woning.',
      'F-gascertificering is wettelijk verplicht voor het installeren van split-systemen, terwijl een monoblock puur waterzijdig aangesloten wordt.',
      'Plaatsingsruimte binnen en buiten, geluidsnormen op de perceelgrens en bevriezingsrisico\'s bepalen mede het geschikte systeemtype.',
      'Een heldere onderbouwing in het adviesrapport voorkomt onduidelijkheid over meerkosten, fysieke impact op het pand en subsidievoorwaarden.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Is een monoblock warmtepomp efficiënter dan een split-warmtepomp?', answer: 'In de basis ontlopen het nominale rendement en de SCOP-waarde van een monoblock en split elkaar nauwelijks wanneer vergelijkbare compressoren worden toegepast. Wel spelen thermische leidingverliezen over het waterzijdige buitentraject bij een monoblock en de gekozen vorstbeveiliging een rol in het netto jaarrendement.' },
      { question: 'Heeft u voor het installeren van een monoblock een F-gascertificaat nodig?', answer: 'Nee, bij een monoblock warmtepomp is het koudemiddelcircuit af fabriek hermetisch gesloten in de buiteneenheid. Omdat u als installateur uitsluitend CV-waterzijdige leidingen naar binnen aanlegt, is een F-gascertificering voor deze specifieke montage werkzaamheden niet verplicht.' },
      { question: 'Hoe voorkomt u bevriezingsschade bij een monoblock warmtepomp?', answer: 'Omdat er CV-water door de buitenleidingen van een monoblock stroomt, kan bij langdurige stroomuitval tijdens vorst schade ontstaan. Dit wordt in het ontwerp opgevangen door het toepassen van thermische vorstbeveiligingskleppen, een glycolmengsel of een scheidingswisselaar.' },
      { question: 'Komen zowel monoblock- als split-warmtepompen in aanmerking voor ISDE-subsidie?', answer: 'Ja, zowel monoblock- als split-lucht-waterwarmtepompen komen in aanmerking voor de ISDE-subsidie, mits het specifieke fabricaat en type op de actuele meldcodelijst van de RVO staat vermeld en aan de geldende kwaliteits- en efficiëntie-eisen voldoet.' },
    ],
  },
  {
    slug: 'mid-laadpaal-zakelijk-verrekenen-advies',
    readingTimeMinutes: 6,
    title: 'MID-gecertificeerde laadpaal voor zakelijk thuisladen: waar op letten in uw advies?',
    seoTitle: 'MID laadpaal zakelijk verrekenen: advies voor installateurs',
    description:
      'MID laadpaal zakelijk verrekenen: advies over MID-certificering, CPO-koppeling en netcapaciteit voor zakelijk thuisladen bij uw klanten.',
    date: '2026-07-29',
    excerpt:
      'Voor het zakelijk verrekenen van thuisgeladen stroom is een MID-gecertificeerde laadpaal een harde voorwaarde. Ontdek waar u als installateur op moet letten bij certificering, CPO-koppeling en netcapaciteit.',
    tags: ['Laadpalen', 'Zakelijk laden', 'Installatiebranche', 'Wetgeving'],
    keyPoints: [
      'MID-certificering (Measuring Instruments Directive) is een fiscale voorwaarde van de Belastingdienst voor het onbelast verrekenen van geladen kilowatturen met een werkgever of B.V.',
      'Automatische verrekening vereist naast een geijkte MID-stroommeter ook OCPP-ondersteuning en een Charge Point Operator (CPO) backoffice.',
      'Via een RFID-laadpas worden zakelijke laadsessies betrouwbaar gescheiden van het privégebruik van overige voertuigen binnen het huishouden.',
      'Het hoge laadvermogen bij zakelijk laden vereist een grondige controle van de netaansluiting en de toepassing van dynamic load balancing.',
      'In één gecombineerd adviesrapport maakt u de impact van een zakelijke laadpaal op het totale energieprofiel van de klant inzichtelijk.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Waarom is een MID-gecertificeerde stroommeter verplicht voor zakelijk verrekenen?', answer: 'De Belastingdienst en de fiscale wetgeving eisen dat onbelaste kostenvergoedingen voor thuisgeladen kilowatturen gebaseerd zijn op een geijkte en aantoonbare meting. De Europese MID-richtlijn (Measuring Instruments Directive) garandeert de vereiste nauwkeurigheid en fraudebestendigheid.' },
      { question: 'Is een externe MID-kWh-meter in de groepenkast ook toegestaan?', answer: 'Ja, een externe gecertificeerde MID-meter op de laadpaalgroep in de meterkast is fiscaal toegestaan, mits de meetgegevens verzegeld en aantoonbaar via het verrekenplatform worden uitgelezen. In de praktijk wordt echter meestal gekozen voor een laadpaal met een ingebouwde MID-meter voor een snellere installatie.' },
      { question: 'Hoe werkt het verrekenen van laadkosten als de klant ook zonnepanelen heeft?', answer: 'De MID-meter registreert de exacte hoeveelheid kilowatturen die de laadpaal opneemt. De werkgever vergoedt het afgesproken kWh-tarief aan de werknemer op basis van deze meterstand. Hoe de stroom is opgewekt (uit de zonnepanelen of vanaf het net) verandert niets aan het geijkte verbruik dat de laadpaal registreert.' },
      { question: 'Wat is het verschil tussen een standaard laadpaal en een MID-gecertificeerde zakelijke laadpaal?', answer: 'Een standaard thuislader gebruikt vaak een niet-geijkte interne stroommeting en mist soms de benodigde software-protocollen (OCPP). Een MID-laadpaal beschikt over een officieel geijkte stroommeter, ondersteunt het OCPP-protocol voor gegevensuitwisseling met een backoffice en gebruikt een RFID-lezer voor gebruikersidentificatie.' },
    ],
  },
  {
    slug: 'vermogensgarantie-zonnepanelen-offerte',
    readingTimeMinutes: 6,
    title: 'Vermogensgarantie en productgarantie van zonnepanelen: hoe verwerkt u dit helder in uw adviesrapport?',
    seoTitle: 'Vermogensgarantie zonnepanelen offerte: zo adviseert u',
    description:
      'Vermogensgarantie zonnepanelen in de offerte helder uitleggen? Ontdek het verschil met productgarantie en de verwerking in uw adviesrapport.',
    date: '2026-07-30',
    excerpt:
      'Het verschil tussen productgarantie en vermogensgarantie van zonnepanelen is voor veel klanten onduidelijk. Ontdek hoe u beide garanties helder toelicht, onderbouwt met IEC-normen en correct verwerkt in uw offertes en adviesrapporten.',
    tags: ['Zonnepanelen', 'Garantie', 'Adviesrapport', 'Installatiebranche'],
    keyPoints: [
      'Het essentiële verschil tussen fysieke productgarantie en lineaire vermogensgarantie helder uitgelegd.',
      'Borging van kwaliteit en veiligheid via IEC 61215 en IEC 61730 normeringen in uw advies.',
      'Hoe de jaarlijkse degradatie direct invloed heeft op de meerjarige opbrengstberekening.',
      'Praktische handvatten om misverstanden over garantievoorwaarden in offertes te voorkomen.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat is het verschil tussen productgarantie en vermogensgarantie bij zonnepanelen?', answer: 'Productgarantie dekt fysieke gebreken en materiaaldefecten aan het zonnepaneel zelf (zoals delaminatie of gebroken soldeerverbindingen). Vermogensgarantie garandeert dat de module na een bepaald aantal jaren (meestal 25 tot 30 jaar) nog een minimaal percentage van het oorspronkelijke piekvermogen levert.' },
      { question: 'Welke IEC-normen borgen de kwaliteit van zonnepanelen in een offerte?', answer: 'De belangrijkste internationale normen zijn IEC 61215 (ontwerpkwalificatie en typegoedkeuring voor de mechanische en elektrische belasting) en IEC 61730 (elektrische en thermische veiligheid). Het vermelden van deze certificeringen geeft uw klant onderbouwde zekerheid.' },
      { question: 'Dekt de productgarantie van de fabrikant ook de arbeidskosten bij vervanging?', answer: 'Nee, fabrikanten vergoeden vanuit de standaard productgarantie meestal alleen de vervangende module of onderdelen. De arbeidskosten voor de de-installatie, montage en eventuele steigerhuur vallen doorgaans onder de installatiegarantie van de installateur of de aanvullende voorwaarden van de fabrikant.' },
      { question: 'Hoe verwerkt u de vermogensdegradatie correct in een rendementsberekening?', answer: 'Door in de meerjarige berekening rekening te houden met een jaarlijkse degradatiefactor (zoals 0,25% tot 0,55% verlies per jaar) en een initiële declassering in het eerste jaar. Hiermee berekent u de verwachte kilowatturen over 10 tot 25 jaar op een deterministische en verantwoorde wijze.' },
    ],
  },
  {
    slug: 'warmtepompboiler-adviseren-gasbesparing-isde',
    readingTimeMinutes: 6,
    title: 'Warmtepompboiler adviseren: hoe onderbouwt u de gasbesparing en ISDE-subsidie voor uw klant?',
    seoTitle: 'Warmtepompboiler adviseren: gasbesparing en ISDE-subsidie',
    description:
      'Warmtepompboiler adviseren aan uw klant? Lees hoe u de gasbesparing, het extra stroomverbruik en de ISDE-subsidie onderbouwt in uw adviesrapport.',
    date: '2026-07-31',
    excerpt:
      'Een warmtepompboiler is een effectieve tussenstap naar aardgasvrij wonen. Lees hoe u als installateur de gasbesparing, COP-waarde en ISDE-subsidie onderbouwt.',
    tags: ['Warmtepompboiler', 'ISDE-subsidie', 'Gasbesparing', 'Installatiebranche'],
    keyPoints: [
      'Onderbouw de gasbesparing voor warm tapwater op basis van gezinsgrootte en de COP-waarde van de boiler.',
      'Reken het extra elektriciteitsverbruik transparant door op basis van de rendementsfactor (COP).',
      'Controleer vooraf de actuele RVO-meldcodelijst om de ISDE-subsidieaanvraag voor de klant te waarborgen.',
      'Combineer een warmtepompboiler met zonnepanelen om het eigenverbruik van zonne-energie te verhogen.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoeveel gas bespaart een warmtepompboiler gemiddeld per jaar?', answer: 'Het gasverbruik voor warm tapwater bedraagt bij een gemiddeld huishouden circa 10 tot 20 procent van de totale gasvraag. Door het tapwater volledig elektrisch te verwarmen via een warmtepompboiler, vervalt dit gasverbruik voor tapwater volledig. De exacte besparing hangt af van de gezinsgrootte en het douchegedrag.' },
      { question: 'Komt elke warmtepompboiler in aanmerking voor ISDE-subsidie?', answer: 'Nee. Om in aanmerking te komen voor ISDE-subsidie moet het apparaat vermeld staan op de officiële meldcodelijst van de RVO voor warmtepompboilers. Daarnaast moet de installatie worden uitgevoerd door een bouw- of installatiebedrijf en moet de aanvraag binnen de gestelde termijn na installatie worden ingediend.' },
      { question: 'Wat is het effect van de aanzuiglucht op het rendement van een warmtepompboiler?', answer: 'Een warmtepompboiler die warme binnenlucht of ventilatieretourlucht gebruikt, behaalt over het algemeen een hogere COP-waarde dan een systeem dat koude buitenlucht aanzuigt. Wanneer binnenlucht uit een verwarmde ruimte wordt gebruikt, moet er echter rekening mee worden gehouden dat de ruimte-verwarmingsinstallatie die warmte deels moet compenseren.' },
      { question: 'Hoe kan een warmtepompboiler helpen bij het verhogen van de zelfconsumptie van zonnepanelen?', answer: 'Veel moderne warmtepompboilers beschikken over een stuurcontact (zoals SG Ready of een PV-contact). Hiermee kan het apparaat overdag, op momenten van overtollige zonnestroom, het water opwarmen tot een hogere temperatuur. Dit verhoogt het directe eigenverbruik van de zonnepaneleninstallatie.' },
    ],
  },
  {
    slug: 'verduurzamingsadvies-vve-collectief-plan',
    readingTimeMinutes: 6,
    title: 'Verduurzamingsadvies voor VvE’s: hoe onderbouwt u een collectief verduurzamingsplan?',
    seoTitle: 'Verduurzamingsadvies VvE: zo onderbouwt u een plan',
    description:
      'Hoe geeft u professioneel verduurzamingsadvies aan een VvE? Ontdek hoe u besluitvorming, draagvlak, subsidies en de terugverdientijd helder onderbouwt.',
    date: '2026-08-03',
    excerpt:
      'Het verduurzamen van een VvE vraagt om meer dan alleen een technische offerte. Ontdek hoe u met een integraal verduurzamingsadvies draagvlak creëert in de ledenvergadering en het collectieve energieprofiel onderbouwt.',
    tags: ['VvE', 'Verduurzaming', 'Adviesrapport', 'Installateurs'],
    keyPoints: [
      'Besluitvorming in een VvE vereist transparante rekenmodellen die individuele en collectieve baten helder scheiden.',
      'De verdeling van opwek en opslag over privé- en gemeenschappelijke meters vormt het belangrijkste technische knelpunt.',
      'Subsidies zoals de SVVE en de afbouw van de salderingsregeling maken een meerjarige kosten-batenanalyse noodzakelijk voor de ALV.',
      'Een integraal energieadvies op gebouwniveau verhoogt het draagvlak en verkort de besluitvormingstermijn van de ledenvergadering.',
    ],
    category: 'Subsidies',
    faq: [
      { question: 'Welke subsidies zijn beschikbaar voor het verduurzamen van een VvE?', answer: 'Via de Subsidieregeling verduurzaming voor verenigingen van eigenaars (SVVE) van de RVO kunnen VvE\'s subsidie aanvragen voor energieadvies, procesbegeleiding en concrete verduurzamingsmaatregelen zoals isolatie, warmtepompen en zonneboilers. Raadpleeg rvo.nl voor de actuele voorwaarden en vergoedingen.' },
      { question: 'Hoe onderbouwt u zonnepanelen op een gemeenschappelijk VvE-dak?', answer: 'U start met een analyse van de netaansluitingen: sluit u de installatie aan op de centrale meter voor algemene voorzieningen (zoals liften en verlichting), of op individuele slimme meters via stijgleidingen? De keuze bepaalt direct hoe het rendement verdeeld wordt over de servicekosten en het privéverbruik.' },
      { question: 'Waarom is de afbouw van de salderingsregeling extra relevant voor VvE\'s?', answer: 'Bij collectieve zonnepanelen op een algemene meter is de gelijktijdigheid tussen opwek en verbruik vaak laag. Na de afschaffing van het salderen per 2027 daalt de opbrengst van teruglevering scherp. Een advies moet daarom sturen op maximale zelfconsumptie of koppeling met laadpalen en warmtepompen.' },
      { question: 'Hoe voorkomt u overbelasting bij laadpalen op het parkeerdek van een VvE?', answer: 'Door in uw verduurzamingsadvies altijd te kiezen voor laadstations met Dynamic Load Balancing. Hiermee wordt het laadvermogen automatisch afgestemd op de resterende capaciteit van de hoofdaansluiting, zodat kostbare netuitbreidingen worden voorkomen.' },
    ],
  },
  {
    slug: 'radiatoren-geschikt-warmtepomp-lage-temperatuur',
    readingTimeMinutes: 6,
    title: 'Afgiftesysteem en warmtepomp: zo controleert u of radiatoren geschikt zijn voor lage temperatuur',
    seoTitle: 'Lage temperatuur radiatoren warmtepomp: advies',
    description:
      'Hoe controleert u of radiatoren geschikt zijn voor een warmtepomp? Lees ons lage temperatuur radiatoren warmtepomp advies voor vakprofessionals.',
    date: '2026-08-03',
    excerpt:
      'Een succesvolle warmtepomp-installatie valt of staat met het afgiftesysteem. Ontdek hoe u als installateur gecontroleerd berekent of bestaande radiatoren geschikt zijn voor lage temperatuur verwarming.',
    tags: ['Warmtepompen', 'Lage temperatuur', 'Radiatoren', 'Afgiftesysteem', 'Installatietechniek'],
    keyPoints: [
      'Herbereken het radiatorvermogen bij lage aanvoertemperaturen op basis van de exponentiële afgifte-omrekenfactor.',
      'Voer een exacte warmteverliesberekening uit per ruimte om onderdimensionering bij lagetemperatuurverwarming te voorkomen.',
      'Gebruik radiatorventilatoren, zwaardere paneelradiatoren (type 22/33) of lagetemperatuurradiatoren bij een capaciteitstekort.',
      'Zorg dat waterzijdig inregelen standaard onderdeel is van het advies om het rendement en de COP van de warmtepomp te borgen.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoeveel vermogen verliest een standaard radiator bij lage temperatuur?', answer: 'Bij een teruggang van een traditioneel regime (75/65/20 °C) naar een lagetemperatuurregime (45/35/20 °C) verliest een standaard paneelradiator gemiddeld 60 tot 70 procent van zijn nominale warmteafgifte. Een radiator die nominaal 2.000 Watt levert, geeft bij 45 °C aanvoer nog maar circa 600 tot 800 Watt af.' },
      { question: 'Wat is het verschil tussen een traditionele radiator en een lagetemperatuurradiator (LTV)?', answer: 'Een traditionele paneelradiator is ontworpen voor een hoge watertemperatuur en vertrouwt primair op natuurlijke straling en convectie. Een LTV-radiator of convector heeft een veel groter intern warmtewisselend oppervlak of maakt gebruik van geïntegreerde microventilatoren (geforceerde convectie) om bij lage watertemperaturen toch voldoende warmte aan de ruimte af te geven.' },
      { question: 'Is de 50-gradentest een betrouwbare methode om geschiktheid te testen?', answer: 'De 50-gradentest is een praktische indicatiewijze voor de woningeigenaar gedurende de wintermaanden, maar vervangt voor de installateur geen normatieve warmteverliesberekening. Een geslaagde test geeft aan dat de woning bij mild winterweer warm blijft, maar geeft geen garantie op voldoende vermogen tijdens de ontwerpbuitentemperatuur.' },
      { question: 'Waarom is waterzijdig inregelen kritiek bij lagetemperatuurverwarming?', answer: 'Bij lage aanvoertemperaturen is het temperatuurverschil (delta T) tussen aanvoer en retour kleiner. Als het cv-water ongelijkmatig door het systeem stroomt, ontstaan er grote kortsluitstromen. Dit leidt tot een te hoge retourtemperatuur naar de warmtepomp, wat het rendement (de COP) ernstig verslechtert en tot pendelgedrag leidt.' },
    ],
  },
  {
    slug: 'geintegreerd-energiesysteem-woningen',
    readingTimeMinutes: 7,
    title: 'De voordelen van een geïntegreerd energiesysteem voor woningen: zonnepanelen, warmtepompen en thuisbatterijen',
    seoTitle: 'Geïntegreerd energiesysteem: zon, batterij en warmtepomp',
    description:
      'Wat levert een geïntegreerd energiesysteem op? Lees hoe zonnepanelen, warmtepomp en thuisbatterij samen de zelfconsumptie verhogen en netbelasting',
    date: '2026-08-03',
    excerpt:
      'Ontdek hoe de integratie van zonnepanelen, warmtepompen en thuisbatterijen tot één samenhangend energiesysteem de zelfconsumptie verhoogt, terugleverkosten minimaliseert en uw klantadvies versterkt.',
    tags: ['Zonnepanelen', 'Thuisbatterijen', 'Warmtepompen', 'Energiebeheer'],
    keyPoints: [
      'Losse verduurzamingsmaatregelen lopen vast op terugleverkosten, netbelasting en de afschaffing van de salderingsregeling per 2027.',
      'Een geïntegreerd energiesysteem stemt opwek, thermische opslag en elektrische opslag dynamisch op elkaar af.',
      'Door slimme sturing via een Energiemanagementsysteem (EMS) stijgt de eigen consumptie van zonnestroom van circa 30% naar 60% tot 80%.',
      'Installateurs voorkomen \'stapelfouten\' in offertes door te rekenen met één doorlopend energieprofiel in plaats van losse productberekeningen.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Wat is een geïntegreerd energiesysteem in een woning precies?', answer: 'Een geïntegreerd energiesysteem stemt de opwek van zonnepanelen, de warmtevraag van een warmtepomp en de opslag van een thuisbatterij via een energiemanagementsysteem (EMS) dynamisch op elkaar af om lokaal verbruik te maximaliseren.' },
      { question: 'Waarom stijgt de zelfconsumptie bij een geïntegreerd energiesysteem?', answer: 'Overschotten aan zonnestroom worden direct nuttig ingezet: eerst voor directe huishoudelijke vraag en thermische opslag (warmtepomp of warmtepompboiler), en vervolgens voor het laden van de thuisbatterij. Zo vloeit er minimaal stroom terug naar het net.' },
      { question: 'Is een thuisbatterij noodzakelijk als een woning al een warmtepomp heeft?', answer: 'Een batterij is niet verplicht, maar vormt wel de schakel om de avonduren te overbruggen. De warmtepomp vraagt ook \'s avonds stroom wanneer de zonnepanelen niets meer opwekken; een batterij voorkomt dat er op dat moment netstroom ingekocht moet worden.' },
      { question: 'Hoe voorkomt een geïntegreerd systeem overbelasting van de netaansluiting?', answer: 'Het energiemanagementsysteem meet continu de P1-poort en regelt via dynamic load balancing het vermogen van grote verbruikers (zoals de laadpaal, warmtepomp en batterij) bij binnen de grenzen van de hoofdzekering.' },
    ],
  },
  
  {
    slug: 'mia-vamil-laadpaal-adviseren-zakelijk',
    readingTimeMinutes: 6,
    title: 'Zakelijke laadpalen, SPRILA en fiscale stimulering: hoe adviseert u uw klant?',
    seoTitle: 'SPRILA en MIA VAMIL laadpalen adviseren',
    description:
      'MIA/Vamil voor standaard laadpalen is vervallen. Ontdek hoe u zakelijke klanten adviseert over de SPRILA-subsidie, KIA en netaansluitingen.',
    date: '2026-08-04',
    excerpt:
      'De fiscale regels voor zakelijke laadpalen zijn ingrijpend gewijzigd. MIA/Vamil is voor reguliere auto\'s vervallen; de SPRILA-subsidie en KIA zijn nu de belangrijkste voordelen.',
    tags: ['Laadpalen', 'Subsidies', 'Zakelijk', 'Advies'],
    keyPoints: [
      'MIA/Vamil is voor standaard personenwagen-laadpalen vervallen; dit geldt alleen nog voor zwaar transport of laadkluizen.',
      'De SPRILA-subsidie is hét alternatief voor Mkb-laadpalen, met vergoedingen tot € 800 per laadstation en € 1.600 per duopaal.',
      'Houd rekening met de harde SPRILA-drempel: er moet minimaal € 2.500 subsidie per locatie worden aangevraagd.',
      'Dynamic load balancing voorkomt overbelasting van de netaansluiting binnen congestiegebieden.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Geldt de MIA/Vamil-regeling nog voor zakelijke laadpalen?', answer: 'Nee, voor standaard personenwagens is de MIA/Vamil voor laadpalen vervallen. Het geldt alleen nog voor zwaar transport (zoals e-vrachtwagens) of oplaadkluizen voor e-bikes/gereedschap. Voor gewone zakelijke laadpalen is de SPRILA-subsidie nu de aangewezen regeling.' },
      { question: 'Wat houdt de SPRILA-subsidie voor laadpalen in?', answer: 'De SPRILA-subsidie dekt een deel van de aanschaf en installatie van laadpalen op eigen terrein. Mkb\'ers ontvangen tot € 800 per laadstation of € 1.600 per duopaal, mits er per locatie minimaal € 2.500 aan subsidie wordt aangevraagd.' },
      { question: 'Hoe haalt een klant de minimale SPRILA-drempel van € 2.500?', answer: 'Door meerdere laadpalen te combineren, of door de kosten voor de basislaadinfrastructuur (bekabeling, graafwerk) mee te nemen in de aanvraag. Ook een gekoppelde stationaire batterij (min. 10 kWh) telt mee voor de SPRILA.' },
    ],
  },
  {
    slug: 'van-1-fase-naar-3-fase-verduurzaming-advies',
    readingTimeMinutes: 6,
    title: 'Van 1-fase naar 3-fase netaansluiting: hoe adviseert u uw klant over netverzwaarde verduurzaming?',
    seoTitle: '1 fase naar 3 fase verduurzaming advies voor installateurs',
    description:
      '1 fase naar 3 fase verduurzaming advies: hoe adviseert u uw klant bij netverzwaarde verduurzaming met warmtepomp, laadpaal en thuisbatterij? Lees de gids.',
    date: '2026-08-04',
    excerpt:
      'Het combineren van een warmtepomp, laadpaal en thuisbatterij vraagt vaak om een overstap van 1-fase naar 3-fase. Ontdek hoe u uw klant onderbouwd adviseert over netverzwaring.',
    tags: ['Laadpalen', 'Warmtepompen', 'Thuisbatterijen', 'Netcongestie', 'Installatietechniek'],
    keyPoints: [
      'Het verschil in continu vermogen tussen 1x35A (ca. 8,0 kW) en 3x25A (ca. 17,2 kW) inzichtelijk maken.',
      'Aanpassingen in de groepenkast volgens NEN 1010, inclusief 4-polige hoofdschakelaar en symmetrische fasebalancering.',
      'Het toepassen van dynamic load balancing via de P1-poort om overbelasting op afzonderlijke fasen te voorkomen.',
      'Een stappenplan voor het tijdig aanvragen van netverzwaring via MijnAansluiting.nl om opleververtraging te vermijden.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Wanneer is een overstap van 1-fase naar 3-fase noodzakelijk bij verduurzaming?', answer: 'Een overstap is noodzakelijk wanneer de gecombineerde gelijktijdige stroomvraag van apparaten zoals een all-electric warmtepomp, een 11 kW laadpaal en een inductiekookplaat het maximale continu vermogen van een 1-fase aansluiting (ca. 8,0 kW bij 1x35A) overschrijdt.' },
      { question: 'Wat moet er in de groepenkast worden aangepast bij verzwaring naar 3x25A?', answer: 'Er moet een 4-polige hoofdschakelaar geïnstalleerd worden, de bestaand 1-fase groepen moeten evenredig verdeeld worden over de drie fasen (L1, L2, L3) en er moeten 4-polige krachtgroepen geplaatst worden voor 3-fase verbruikers.' },
      { question: 'Is dynamic load balancing nog nodig op een 3x25A netaansluiting?', answer: 'Ja, want op een 3x25A aansluiting is de capaciteit per fase begrensd op 25A (circa 5,7 kW per fase). Een 11 kW laadpaal verbruikt al 16A per fase, waardoor overige gelijktijdige verbruikers een enkele fase alsnog kunnen overbelasten.' },
      { question: 'Wie vraagt de netverzwaring aan en hoe lang duurt dit?', answer: 'De klant vraagt de verzwaring zelf aan via MijnAansluiting.nl bij de regionale netbeheerder. De doorlooptijd varieert per regio en netbeheerder van enkele weken tot meerdere maanden.' },
    ],
  },
  {
    slug: 'r290-koudemiddel-propaan-warmtepomp-plaatsingsadvies',
    readingTimeMinutes: 3,
    title: 'R290 Koudemiddel (Propaan) in Warmtepompen: Plaatsingsadvies & Veiligheid',
    seoTitle: 'R290 Warmtepompen: Plaatsingsadvies en Veiligheid',
    description:
      'Wat betekent R290 (propaan) voor het plaatsingsadvies van monobloc warmtepompen? Lees alles over GWP, NEN-EN 378 A3-veiligheidszones en...',
    date: '2026-08-05',
    excerpt:
      'Door de F-gassenverordening wordt R290 (propaan) de norm voor monobloc warmtepompen. Ontdek de impact van de A3-veiligheidsclassificatie op het plaatsingsadvies en de buitenunit.',
    tags: ['R290', 'Propaan', 'Monobloc warmtepomp', 'Koudemiddel', 'F-gassen', 'Plaatsingsadvies', 'NEN-EN 378'],
    keyPoints: [
      'R290 heeft een extreem lage GWP van 3 vergeleken met R32 (675) en R410A (2088).',
      'Aanvoertemperaturen tot 70-75 °C zijn mogelijk zonder elektrisch bijverwarmen, ideaal voor bestaande bouw.',
      'Bij monobloc systemen bevindt het R290 koudemiddelcircuit zich volledig in de buitenunit.',
      'R290 valt in A3-veiligheidscategorie (niet-giftig, zeer ontvlambaar volgens NEN-EN 378).',
      'Plaatsing van de buitenunit vereist een veiligheidszone vrij van ontstekingsbronnen, gebouwopeningen en afvoerputten.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Waarom wordt R290 (propaan) gebruikt in warmtepompen?', answer: 'Vanwege de herziene F-gassenverordening worden koudemiddelen met een hoog GWP uitgefaseerd. R290 heeft een GWP van slechts 3 en kan hoge aanvoertemperaturen (tot 70-75 °C) leveren.' },
      { question: 'Waar moet een buitenunit met R290 koudemiddel geplaatst worden?', answer: 'De buitenunit moet geplaatst worden op een plek waar een veiligheidszone kan worden aangehouden. Deze zone moet vrij zijn van ontstekingsbronnen, gebouwopeningen (ramen/deuren) en afvoerputten.' },
      { question: 'Is R290 koudemiddel gevaarlijk binnenshuis?', answer: 'Bij monobloc systemen bevindt het R290-koudemiddel zich uitsluitend in de buitenunit. Er lopen enkel watervoerende leidingen naar de binnenruimte.' },
    ],
  },
  {
    slug: 'dc-ac-verhouding-omvormer-overdimensionering',
    readingTimeMinutes: 4,
    title: 'DC/AC-verhouding van een omvormer: hoe legt u overdimensionering uit aan uw klant?',
    seoTitle: 'DC/AC-verhouding Omvormer & Overdimensionering Uitgelegd',
    description:
      'Wat is de optimale DC/AC-verhouding voor een omvormer? Ontdek de voordelen van overdimensionering, de impact van clipping en de NEN 1010 richtlijnen.',
    date: '2026-08-06',
    excerpt:
      'Ontdek hoe overdimensionering van een omvormer werkt, wat een ideale DC/AC-verhouding is (110%-130%) en waarom opbrengstverlies door clipping minimaal is.',
    tags: ['DC/AC-verhouding', 'omvormer', 'overdimensionering', 'clipping', 'zonnepanelen', 'NEN 1010'],
    keyPoints: [
      'Een gebruikelijke DC/AC-verhouding ligt tussen de 110% en 130%.',
      'Overdimensionering zorgt voor snellere opstart en langere doorproductie bij lage instraling.',
      'Rendementsverlies door clipping is bij 120% overdimensionering meestal minder dan 1 tot 2% per jaar.',
      'Fabrieksspecificaties zoals Vdc max en Idc max mogen conform NEN 1010 niet overschreden worden.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat is de ideale DC/AC-verhouding voor een omvormer?', answer: 'Voor residentiële zonne-energiesystemen ligt een gebruikelijke en ideale DC/AC-verhouding doorgaans tussen de 110% en 130% (een verhouding van 1,1 tot 1,3).' },
      { question: 'Hoeveel opbrengstverlies treedt er op door clipping?', answer: 'Bij een DC/AC-verhouding van 120% is het rendementsverlies door clipping doorgaans nihil tot minimaal, vaak minder dan 1 tot 2% op jaarbasis. Dit wordt gecompenseerd in de randuren.' },
      { question: 'Is overdimensionering van een omvormer veilig volgens NEN 1010?', answer: 'Ja, mits het ontwerp binnen de fabrieksspecificaties van de omvormer blijft, met name de maximale ingangsspanning (Vdc max) en maximale ingangsstroom (Idc max).' },
    ],
  },
  {
    slug: 'brutomarge-berekenen-installatiebedrijf',
    readingTimeMinutes: 7,
    title: 'Brutomarge berekenen voor uw installatiebedrijf: zo onderbouwt u elke offerte',
    seoTitle: 'Brutomarge berekenen installatiebedrijf | Advies',
    description:
      'Brutomarge berekenen voor uw installatiebedrijf? Ontdek hoe u indirecte kosten, arbeid en materiaal correct opneemt in uw verduurzamingsofferte.',
    date: '2026-08-06',
    excerpt:
      'Het berekenen van een gezonde brutomarge op verduurzamingsprojecten vereist meer dan de inkoopprijs van hardware vermeerderen met een vaste opslag. Ontdek hoe u directe kosten, arbeid en risico\'s nauwkeurig onderbouwt.',
    tags: ['Bedrijfsvoering', 'Installatiebranche', 'Offerteproces'],
    keyPoints: [
      'Het verschil tussen brutomarge en nettowinst op verduurzamingsprojecten',
      'De vier verborgen kostenposten die de projectmarge ongemerkt uithollen',
      'Een stapsgewijze aanpak voor een waterdichte kostprijsberekening',
      'Hoe onderbouwde calculaties zorgen voor hogere conversie bij offertes',
    ],
    category: 'Subsidies',
    faq: [
      { question: 'Wat is het verschil tussen brutomarge en nettomarge voor een installatiebedrijf?', answer: 'De brutomarge is het verschil tussen de netto omzet van een project en de directe projectkosten (hardware, direct materiaal, onderaanneming en directe montage-uren). De nettomarge blijft over nadat ook alle indirecte bedrijfskosten, zoals bedrijfswagens, kantoorhuisvesting, softwarelicenties en algemene overhead, van de brutomarge zijn afgetrokken.' },
      { question: 'Welke directe kosten worden het vaakst vergeten bij het berekenen van de brutomarge?', answer: 'Installateurs vergeten in de calculatie frequent klein montagemateriaal, het inmeten en de technische engineering vooraf, steigerhuur of hoogwerkers, afvalafvoer, extra meters bekabeling, en een reservering voor garantie- en servicemomenten achteraf.' },
      { question: 'Hoe voorkomt u dat onvoorziene uren op de installatiedag de marge verdampen?', answer: 'Door voorafgaand aan de offerte een gestandaardiseerde inventarisatie uit te voeren van de meterkast, kabeltrajecten en daksituatie. Met duidelijke voorwaarden over stelposten en een normering op basis van eerdere projectdata voorkomt u dat extra werkuren ten laste van de brutomarge komen.' },
    ],
  },
  {
    slug: 'zonnepanelen-flats-appartementen-vve-installateurs',
    readingTimeMinutes: 4,
    title: 'Zonnepanelen op flats en appartementen: gids voor installateurs',
    seoTitle: 'Zonnepanelen op flats en VvE: NEN 1010-eisen',
    description:
      'Ontdek de technische, bouwkundige en juridische eisen voor het installeren van zonnepanelen op flats en appartementencomplexen. Inclusief NEN 1010 en...',
    date: '2026-08-07',
    excerpt:
      'Het installeren van zonnepanelen op flats en appartementen vereist specifieke kennis van VvE-besluitvorming, NEN 7250 windbelasting en NEN 1010 elektrische veiligheid.',
    tags: ['Zonnepanelen', 'VvE', 'NEN 1010', 'NEN 7250', 'Installatietechniek', 'Netcode Elektriciteit'],
    keyPoints: [
      'VvE-besluitvorming volgens de splitsingsakte en SVVE-subsidie zijn essentieel bij de projectvoorbereiding.',
      'Bouwkundige eisen conform NEN 7250 bepalen de wind- en dakbelasting op hoge gebouwen.',
      'Elektrische veiligheid volgens NEN 1010 vereist aandacht voor selectiviteit (16A / 3,68 kW), 3-fase fase-verdeling en somstromen.',
      'Saldering geldt uitsluitend per individuele kleinverbruikeraansluiting en is niet direct te verrekenen via een centrale VvE-meter.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Welke NEN-normen gelden voor zonnepanelen op flats?', answer: 'Voor de bouwkundige constructie en windbelasting geldt NEN 7250. Voor de elektrische installatie en bekabeling geldt de NEN 1010 norm voor laagspanningsinstallaties.' },
      { question: 'Hoe werkt de salderingsregeling bij een VvE?', answer: 'De wettelijke salderingsregeling geldt specifiek per individuele kleinverbruikeraansluiting achter de energiemeter. Dit kan niet zonder meer verrekend worden tussen een centrale VvE-meter en individuele appartementen.' },
      { question: 'Waarom is toetsing op somstromen belangrijk bij zonnepanelen?', answer: 'Wanneer het net én een omvormer op dezelfde groep kunnen invoeden, tellen de stromen bij elkaar op. Bij een situatie van 25A van het net en 16A van de omvormer (totaal 41A) kan een standaard 40A-aardlekschakelaar overbelast raken, wat een brandrisico vormt.' },
    ],
  },
  {
    slug: 'dynamische-energiecontracten-adviseren-sturing-batterij-warmtepomp',
    readingTimeMinutes: 4,
    title: 'Dynamisch energiecontract adviseren: slimme sturing van thuisbatterij en warmtepomp onderbouwen',
    seoTitle: 'Dynamisch Contract: Batterij en Warmtepomp Sturen',
    description:
      'Adviseer vakkundig over dynamische energiecontracten, de sturing van thuisbatterijen en warmtepompen via EMS, en NEN 1010 richtlijnen voor somstromen en...',
    date: '2026-08-07',
    excerpt:
      'Een onderbouwd advies over dynamische energiecontracten en de slimme sturing van thuisbatterijen en warmtepompen rust op kennis van uurprijzen, Energiemanagementsystemen (EMS) en installatieveiligheid conform NEN 1010.',
    tags: ['dynamisch energiecontract', 'thuisbatterij', 'warmtepomp', 'EMS', 'NEN 1010', 'netcongestie'],
    keyPoints: [
      'Uurprijzen (EPEX Spot) sturen thuisbatterij en warmtepomp via een slim Energiemanagementsysteem (EMS).',
      'Thermosche opslag in een buffer- of boilervat maakt efficiënte warmtepompsturing mogelijk bij lage stroomtarieven.',
      'Bij vermogens boven 3,68 kW / 16A is een 3-fase aansluiting vereist om fase-onbalans te voorkomen volgens de Netcode Elektriciteit.',
      'Controleer NEN 1010 normen op somstromen bij gelijktijdige invoeding om overbelasting van 40A-aardlekschakelaars te voorkomen.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Wat is nodig voor het aansturen van apparatuur op een dynamisch contract?', answer: 'Voor het aansturen van een thuisbatterij of warmtepomp op dynamische tarieven is een werkende slimme meter nodig, gecombineerd met een Energiemanagementsysteem (EMS) dat de apparaten aanstuurt op basis van de EPEX Spot- en EEX-beursprijzen.' },
      { question: 'Waar moet op worden gelet bij somstromen volgens NEN 1010?', answer: 'Bij gelijktijdige invoeding van netstroom en een omvormer/batterij op dezelfde aardlekschakelaar tellen de stromen op. Indien 25A van het net en 16A van de omvormer samenkomen (41A), kan een standaard 40A-aardlekschakelaar overbelast raken en brandgevaar opleveren.' },
    ],
  },
  
  {
    slug: 'bodemgebonden-vs-lucht-water-warmtepomp-rendement',
    readingTimeMinutes: 3,
    title: 'Bodemgebonden warmtepomp vs. lucht-water warmtepomp: Meerkosten en rendement onderbouwd',
    seoTitle: 'Bodemgebonden vs Lucht-Water Warmtepomp: Rendement en Kosten',
    description:
      'Vergelijk bodemgebonden en lucht-water warmtepompen op SCOP-rendement, boorkosten, geluidsnormen (Bbl) en ISDE-subsidie voor een onderbouwde keuze.',
    date: '2026-08-08',
    excerpt:
      'Ontdek het verschil in seizoensrendement (SCOP 4,5-5,5+ vs 3,5-4,5), investeringskosten en regelgeving tussen een bodemgebonden en lucht-water warmtepomp.',
    tags: ['bodemgebonden warmtepomp', 'lucht-water warmtepomp', 'SCOP rendement', 'ISDE subsidie', 'passieve koeling', 'Bbl geluidsnormen'],
    keyPoints: [
      'Bodemgebonden warmtepompen behalen een hogere SCOP (4,5 tot 5,5+) dan lucht-water warmtepompen (3,5 tot 4,5).',
      'De broninfrastructuur van een bodem warmtepomp gaat 30 tot 50 jaar mee; de unit zelf 15 tot 20 jaar.',
      'Bodemgebonden systemen bieden de mogelijkheid tot energiezuinige passieve koeling.',
      'Buitenunits van lucht-water warmtepompen moeten op de perceelgrens voldoen aan Bbl-geluidsnormen (max. 40 dB(A) \'s nachts / 45 dB(A) overdag).',
      'Beide typen warmtepompen komen in aanmerking voor ISDE-subsidie.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wat is het verschil in seizoensrendement (SCOP) tussen een bodem- en lucht-water warmtepomp?', answer: 'Een bodemgebonden warmtepomp behaalt gemiddeld een SCOP van 4,5 tot 5,5 of hoger. Een lucht-water warmtepomp behaalt een gemiddelde SCOP van 3,5 tot 4,5.' },
      { question: 'Hoe lang gaat een bodembron mee?', answer: 'De bodembron en de bijbehorende bronlussen hebben een verwachte levensduur van 30 tot 50 jaar. De warmtepompunit zelf gaat bij beide systemen circa 15 tot 20 jaar mee.' },
      { question: 'Welke geluidsnormen gelden voor een buitenunit van een lucht-water warmtepomp?', answer: 'Volgens het Besluit bouwwerken leefomgeving (Bbl) mag de geluidsdruk van een buitenunit op de perceelgrens maximaal 40 dB(A) bedragen tijdens de nachtperiode en maximaal 45 dB(A) overdag.' },
    ],
  },
  {
    slug: 'pvt-panelen-combineren-met-warmtepomp-rendement-eisen',
    readingTimeMinutes: 3,
    title: 'PVT-panelen combineren met een warmtepomp: Zo onderbouwt u de jaarrond efficiëntie voor uw klant',
    seoTitle: 'PVT-panelen en Warmtepomp Combineren: Rendement en Eisen',
    description:
      'Hoe onderbouwt u de efficiëntie van een PVT-paneel met warmtepomp? Ontdek de werking, NTA 8800-borging, BBL-geluidseisen, NEN 1010-inpassing en...',
    date: '2026-08-09',
    excerpt:
      'Het combineren van PVT-panelen met een water-water warmtepomp biedt een geïntegreerde oplossing voor elektriciteit en warmte. Ontdek de onderbouwing voor jaarrond efficiëntie, NTA 8800, BBL-geluidseisen en NEN 1010-richtlijnen.',
    tags: ['PVT-panelen', 'Warmtepomp', 'NTA 8800', 'NEN 1010', 'BBL geluidseisen', 'ISDE subsidie'],
    keyPoints: [
      'Jaarrond energiewinning uit zonlicht, omgevingslucht, wind en condensatiewarmte (ook \'s nachts en in de winter).',
      'Geen geluidsoverlast door ontbreken van een draaiende buitenunit met ventilator (voldoet eenvoudig aan BBL).',
      'Gestandaardiseerde rekenmethodiek binnen NTA 8800 voor BENG-indicatoren.',
      'Elektrische inpassing volgens NEN 1010 en Netcode (fase-onbalans, selectiviteit en beveiliging tegen somstromen).',
      'ISDE-subsidie mogelijk bij opname op de RVO apparatenlijst.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoe leveren PVT-panelen warmte in de winter en \'s nachts?', answer: 'PVT-panelen benutten naast direct zonlicht ook omgevingslucht, wind en condensatiewarmte als bron voor de water-water warmtepomp, waardoor ze ook zonder zonlicht en bij lage temperaturen warmte leveren.' },
      { question: 'Voldoet een PVT-warmtepompsysteem aan de BBL geluidseisen?', answer: 'Ja, doordat een PVT-systeem geen draaiende buitenunit met een ventilator heeft, veroorzaakt het geen geluidsoverlast en voldoet het doorgaans eenvoudig aan de BBL-normen.' },
      { question: 'Hoe worden de prestaties van PVT-panelen meegenomen in de BENG-berekening?', answer: 'De werking en het rendement van PVT-panelen als bron voor warmtepompen zijn gestandaardiseerd binnen de NTA 8800 rekenmethodiek voor het bepalen van de BENG-indicatoren.' },
      { question: 'Welke NEN 1010-eisen gelden voor de elektrische installatie van PVT met een warmtepomp?', answer: 'Belangrijke richtlijnen betreffen de fasering (3-fase bij warmtepompen >5 kW en omvormers >3,68 kW), selectiviteit bij afzekering, beveiliging tegen somstromen bij gelijktijdige invoeding en het eventueel toepassen van een EMS.' },
      { question: 'Is er ISDE-subsidie beschikbaar voor een warmtepomp met PVT-bron?', answer: 'Ja, warmtepompen met een PVT-bron komen in aanmerking voor de ISDE-subsidie, mits de specifieke combinatie of de warmtepomp vermeld staat op de goedgekeurde apparatenlijst van de RVO.' },
    ],
  },
  {
    slug: 'svoh-subsidie-verduurzaming-huurwoningen-advies',
    readingTimeMinutes: 2,
    title: 'SVOH-subsidie voor verduurzaming van huurwoningen: adviesgids',
    seoTitle: 'SVOH-subsidie Huurwoningen Advies & Voorwaarden',
    description:
      'Advies over de SVOH-subsidie voor verduurzaming van huurwoningen. Ontdek de voorwaarden, vergoedingen tot € 6.000 per woning en maatwerk energieadvies.',
    date: '2026-08-10',
    excerpt:
      'De Subsidie verduurzaming en onderhoud huurwoningen (SVOH) ondersteunt particuliere en zakelijke verhuurders tot en met 31 december 2029. Bekijk alle voorwaarden en vergoedingen.',
    tags: ['SVOH-subsidie', 'Verduurzaming huurwoningen', 'Energieadvies', 'Warmtepomp', 'Isolatie'],
    keyPoints: [
      'Maximaal € 6.000 subsidie per woning en € 400.000 per aanvrager',
      'Aanvragen mogelijk tot en met 31 december 2029 na uitvoering en betaling',
      'Geldt voor isolatie, hoogrendementsglas, warmtepompen en zonneboilers',
      '50% vergoeding voor maatwerk energieadvies (max. € 400 per woning)',
    ],
    category: 'Subsidies',
    faq: [
      { question: 'Wat is het maximale SVOH-subsidiebedrag per woning?', answer: 'Het subsidiebedrag bedraagt in de basis maximaal € 6.000 per huurwoning, met een totaalmaximum van € 400.000 per aanvrager.' },
      { question: 'Wanneer kan de SVOH-subsidie worden aangevraagd?', answer: 'De subsidie moet worden aangevraagd nadat de verduurzamingsmaatregelen zijn uitgevoerd en betaald. De regeling loopt tot en met 31 december 2029.' },
      { question: 'Is er ook subsidie beschikbaar voor energieadvies?', answer: 'Ja, voor een maatwerk energieadvies door een gecertificeerd adviseur wordt 50% van de advieskosten vergoed, tot een maximum van € 400 per woning.' },
    ],
  },
  {
    slug: 'omvormeruitval-253v-kabeltraject-offerte',
    readingTimeMinutes: 4,
    title: 'Spanningsopdrijving en omvormeruitval (253V): Kabeltraject onderbouwen in de offerte',
    seoTitle: 'Omvormeruitval (253V) Voorkomen: Kabeltraject Offerte',
    description:
      'Hoe voorkomt u omvormeruitval bij 253V? Ontdek NEN 1010 richtlijnen voor kabeltrajecten, aderdoorsnede en faseverdeling in uw offerte.',
    date: '2026-08-10',
    excerpt:
      'Omvormeruitval bij 253 Volt ontstaat vaak door spanningsopdrijving in het AC-kabeltraject. Lees hoe u de juiste aderdoorsnede en NEN 1010-normen onderbouwt in uw offerte.',
    tags: ['omvormeruitval', '253V', 'spanningsopdrijving', 'NEN 1010', 'kabeltraject', 'zonnepanelen'],
    keyPoints: [
      'Spanningsopdrijving binnenshuis valt onder de verantwoordelijkheid van de installateur en pandeigenaar.',
      'Omvormers schakelen volgens EN 50549-1 en de Netcode Elektriciteit uit bij meer dan 253V (230V + 10%).',
      'Conform NEN 1010 mag de spanningsstijging in het kabeltraject maximaal 1% (ca. 2,3V) bedragen.',
      'Gebruik van grotere aderdoorsnedes (zoals 4 mm² of 6 mm²) verlaagt de kabelweerstand en helpt uitval te voorkomen.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Waarom valt een omvormer uit bij 253 Volt?', answer: 'Volgens norm EN 50549-1 en de Netcode Elektriciteit moet een omvormer automatisch uitschakelen bij meer dan 253V (230V + 10%) om het net en apparatuur te beschermen.' },
      { question: 'Wie is verantwoordelijk voor spanningsopdrijving binnenshuis?', answer: 'De netbeheerder garandeert enkel de spanning tot de energiemeter (207V - 253V). Spanningsopdrijving achter de meter door kabelweerstand valt onder de verantwoordelijkheid van de installateur en pandeigenaar.' },
      { question: 'Hoeveel spanningsstijging staat NEN 1010 toe?', answer: 'NEN 1010 adviseert een maximale spanningsstijging en spanningsverlies van 1% (ongeveer 2,3V) in het kabeltraject tussen de omvormer en de meterkast.' },
    ],
  },
  {
    slug: 'infraroodverwarming-combineren-met-warmtepomp',
    readingTimeMinutes: 3,
    title: 'Infraroodverwarming combineren met warmtepompen: Een realistisch energieprofiel',
    seoTitle: 'Warmtepomp met Infrarood Combineren: Mogelijk?',
    description:
      'Is een warmtepomp combineren met infraroodpanelen verstandig? Lees alles over de COP, netbelasting, ISDE-subsidie en efficiënte bijverwarming.',
    date: '2026-08-11',
    excerpt:
      'Het combineren van een warmtepomp met infraroodpanelen past binnen een realistisch energieprofiel mits de warmtepomp dient als basisverwarming en infrarood als bijverwarming. Lees hoe dit werkt qua COP en netbelasting.',
    tags: ['warmtepomp', 'infraroodverwarming', 'energieprofiel', 'ISDE-subsidie', 'netbelasting'],
    keyPoints: [
      'Warmtepompen behalen een COP van 3 tot 5, terwijl infraroodpanelen een COP van 1 hebben.',
      'Infraroodverwarming is energetisch geschikt als bijverwarming in kortstondig gebruikte ruimtes.',
      'Elektrisch opgenomen vermogen bepaalt de netbelasting op een 3x25A-aansluiting.',
      'ISDE-subsidie is beschikbaar voor warmtepompen, maar niet voor infraroodpanelen.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Is infrarood geschikt als hoofdverwarming naast een warmtepomp?', answer: 'Nee, vanwege de COP van 1 leidt infrarood als hoofdverwarming tot een aanzienlijk hoger stroomverbruik en hogere energiekosten. Een warmtepomp (COP 3 tot 5) is energetisch veel efficiënter als basisverwarming.' },
      { question: 'Kun je ISDE-subsidie krijgen voor infraroodpanelen?', answer: 'Nee, er is geen landelijke ISDE-subsidie beschikbaar voor infraroodpanelen. Voor warmtepompen kun je wel gebruikmaken van de ISDE-subsidie.' },
      { question: 'Hoe voorkom je overbelasting van de groepenkast bij gelijktijdig gebruik?', answer: 'Door inzet van een Home Energy Management System (EMS) kan de elektrische belasting via load balancing dynamisch geregeld worden. Dit voorkomt piekstromen en het uitslaan van de hoofdzekering bij een standaard 3x25A-aansluiting.' },
    ],
  },
  {
    slug: 'ventilatiewarmtepomp-adviseren-besparing-onderbouwen',
    readingTimeMinutes: 2,
    title: 'Ventilatiewarmtepomp adviseren: onderbouw besparing en energieprestatie',
    seoTitle: 'Ventilatiewarmtepomp Advies & Besparing',
    description:
      'Ontdek hoe u de besparing van een ventilatiewarmtepomp bij type C ventilatie onderbouwt. Lees alles over NTA 8800, BENG-indicatoren en ISDE-subsidie.',
    date: '2026-08-12',
    excerpt:
      'Adviseert u over de verduurzaming van woningen met mechanische ventilatie? Een ventilatiewarmtepomp levert 200 tot 500 m³ gasbesparing per jaar op.',
    tags: ['ventilatiewarmtepomp', 'mechanische ventilatie', 'NTA 8800', 'ISDE subsidie', 'energieprestatie'],
    keyPoints: [
      'Gasbesparing van 200 tot 500 m³ aardgas per jaar in een gemiddelde eengezinswoning.',
      'BENG 2-indicator daalt en BENG 3-indicator stijgt binnen de NTA 8800 rekenmethode.',
      'Systeem benut afgevoerde lucht van circa 20 °C voor een constant hoog rendement.',
      'Voldoen aan minimaal ventilatiedebiet en vermelding op de RVO-meldcodelijst (ISDE) vereist.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoeveel gas bespaart een ventilatiewarmtepomp gemiddeld?', answer: 'In een gemiddelde eengezinswoning met mechanische ventilatie bespaart een ventilatiewarmtepomp circa 200 tot 500 m³ aardgas per jaar.' },
      { question: 'Wat is het effect van een ventilatiewarmtepomp op BENG en NTA 8800?', answer: 'Binnen de NTA 8800 rekenmethode verlaagt een ventilatiewarmtepomp de BENG 2-indicator (fossiel primair energiegebruik) en verhoogt deze de BENG 3-indicator (aandeel hernieuwbare energie).' },
      { question: 'Wanneer komt een ventilatiewarmtepomp in aanmerking voor ISDE-subsidie?', answer: 'Voor de ISDE-subsidie moet het specifieke type ventilatiewarmtepomp vermeld staan op de RVO-meldcodelijst en moet de installatie worden uitgevoerd door een deskundige installateur.' },
    ],
  },
  {
    slug: 'pv-surplus-laden-rendement-slimme-laadpaal',
    readingTimeMinutes: 3,
    title: 'Laden op zonne-energie: hoe onderbouwt u het rendement van een slimme laadpaal?',
    seoTitle: 'Rendement Slimme Laadpaal met PV-Surplus Laden',
    description:
      'Onderbouw het rendement van een slimme laadpaal met PV-surplus laden. Verhoog zelfconsumptie naar 60-70% en voorkom terugleverkosten vanaf 2027.',
    date: '2026-08-12',
    excerpt:
      'Met PV-surplus laden stijgt het lokaal verbruik van zonnestroom naar 60% tot 70%. Ontdek de technische onderbouwing, IEC 61851-1 normen en netbelasting.',
    tags: ['pv-surplus laden', 'slimme laadpaal', 'zonne-energie', 'salderingsregeling', 'dynamic load balancing', 'laadpaal installatie'],
    keyPoints: [
      'Zelfconsumptie van zonnestroom stijgt van 30% naar 60% - 70% met een slimme laadpaal',
      'Stopzetting van de salderingsregeling per 1 januari 2027 vereist meer lokaal verbruik',
      'Minimaal startvermogen voor PV-laden is 1,4 kW (1-fase, 6A) conform IEC 61851-1',
      'Automatische faseschakeling maakt opschaling naar 3-fase laden (tot 11 kW of 22 kW) mogelijk',
      'Dynamic Load Balancing en EMS voorkomen overbelasting van een 3x25A hoofdaansluiting',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Hoeveel stijgt de zelfconsumptie door slim te laden op zonnestroom?', answer: 'Door de inzet van slimme sturing op de laadpaal kan de zelfconsumptie van eigen zonnestroom stijgen van circa 30% naar 60% tot 70%.' },
      { question: 'Wat is de minimale stroomsterkte voor laden op zonnestroom?', answer: 'Conform IEC 61851-1 geldt voor een elektrisch voertuig een minimale stroomsterkte van 6 Ampère per fase, wat bij 1-fase overeenkomt met circa 1,4 kW surplus.' },
      { question: 'Waarom is dynamische sturing via de P1-poort belangrijk?', answer: 'Via de P1-poort meet de laadpaal in realtime hoeveel zonnestroom er over is, waardoor het laadvermogen direct op de actuele overproductie kan worden afgestemd.' },
    ],
  },
  {
    slug: 'zonnepanelen-installatie-uitbreiden-omvormer-regels',
    readingTimeMinutes: 4,
    title: 'Zonnepanelen-installatie uitbreiden: impact en regels',
    seoTitle: 'Zonnepanelen uitbreiden: omvormer & NEN 1010 regels',
    description:
      'Wilt u uw zonnepanelen uitbreiden? Ontdek de impact op uw omvormer, overdimensioneren, clipping en de NEN 1010 en Netcode richtlijnen.',
    date: '2026-08-13',
    excerpt:
      'Het uitbreiden van uw zonnepanelen heeft direct invloed op uw omvormer, bekabeling en groepenkast. Lees alles over overdimensioneren, clipping en NEN 1010 regels.',
    tags: ['zonnepanelen', 'omvormer', 'NEN 1010', 'clipping', 'groepenkast', 'energieleveren.nl'],
    keyPoints: [
      'Overdimensioneren van de omvormer geeft slechts 1 tot 3% jaarlijks verlies door clipping en zorgt voor snellere opstart bij lage instraling.',
      'Conform NEN 1010 mag de spanningsstijging tussen omvormer en meterkast maximaal 1% bedragen.',
      'Boven 16A (3,68 kW) is invoeding over meerdere fases verplicht via een 3-fase omvormer.',
      'Somstromen kunnen aardlekschakelaars overbelasten (bijv. 25A net + 16A omvormer = 41A op een 40A RCD).',
      'Aanmelden van de uitbreiding via energieleveren.nl is wettelijk verplicht.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat is het effect van het overdimensioneren van een omvormer?', answer: 'Overdimensioneren betekent dat het DC-vermogen van de zonnepanelen hoger is dan het nominale vermogen van de omvormer. Dit leidt op piekmomenten tot \'clipping\', wat op jaarbasis gemiddeld minder dan 1 tot 3% verlies geeft, terwijl de omvormer bij lage instraling sneller opstart.' },
      { question: 'Waarom schakelt een omvormer uit bij 253 volt?', answer: 'Volgens de Netcode moet een omvormer automatisch uitschakelen wanneer de netspanning door overproductie stijgt boven de 253 volt (230V + 10%) om de elektrische installatie te beschermen.' },
      { question: 'Wanneer is een 3-fase omvormer verplicht?', answer: 'Invoeding boven de 16A (3,68 kVA) moet volgens de Netcode over meerdere fases worden verdeeld. Vanaf een omvormervermogen groter dan circa 3,68 kW (in de praktijk vanaf 4 kW) is een 3-fase omvormer vereist.' },
      { question: 'Wat zijn somstromen en waarom vormen ze een risico?', answer: 'Wanneer netstroom en omvormerstroom samenkomen op één aardlekschakelaar (zoals 25A + 16A = 41A), kan een standaard 40A-component overbelast raken. Dit zorgt voor brandgevaar als de bedrading hier niet op berekend is.' },
      { question: 'Moet ik het uitbreiden van mijn zonnepanelen aanmelden?', answer: 'Ja, bij elke uitbreiding van de zonnepaneelinstallatie waarbij het totale omvormervermogen verandert, is registratie op energieleveren.nl wettelijk verplicht.' },
    ],
  },
  {
    slug: 'oost-west-zonnepanelen-opbrengst-zelfconsumptie',
    readingTimeMinutes: 3,
    title: 'Oost-West Zonnepanelen: Opbrengst, Zelfconsumptie en Netbelasting',
    seoTitle: 'Oost-West Zonnepanelen: Opbrengst & Voordelen',
    description:
      'Ontdek de voordelen van een oost-west opstelling van zonnepanelen: een vlakkere productiecurve, hogere zelfconsumptie en minder netbelasting.',
    date: '2026-08-14',
    excerpt:
      'Een oost-west opstelling van zonnepanelen levert een vlakkere productiecurve op en verhoogt de directe zelfconsumptie. Ontdek de technische en praktische voordelen.',
    tags: ['zonnepanelen', 'oost-west opstelling', 'zelfconsumptie', 'omvormer', 'netbelasting'],
    keyPoints: [
      'Vlakkere en bredere productiecurve over de gehele dag',
      'Hogere directe zelfconsumptie vergeleken met een zuid-opstelling',
      'Minder piekbelasting op het net en kleiner risico op omvormeruitval boven 253V',
      'Hogere dakbenutting op platte daken en mogelijke onderdimensionering van de omvormer',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Hoeveel minder opbrengst geeft een oost-west opstelling t.o.v. zuid?', answer: 'Een oost-west opstelling levert per geïnstalleerde Wattpiek op jaarbasis doorgaans circa 10 tot 20 procent minder totale elektriciteit op dan een optimale zuid-oriëntatie onder een hoek van 35 graden.' },
      { question: 'Waarom zorgt een oost-west opstelling voor meer zelfconsumptie?', answer: 'Door stroom op te wekken tijdens de ochtend- en namiddaguren sluit de opbrengst beter aan op het verbruiksprofiel van een standaard huishouden, waardoor de directe zelfconsumptie stijgt ten opzichte van een zuid-opstelling.' },
      { question: 'Kan de omvormer lichter worden uitgevoerd bij oost-west?', answer: 'Ja, doordat de twee dakvlakken niet gelijktijdig hun maximale piekvermogen bereiken, kan de omvormer worden ondergedimensioneerd ten opzichte van het totale Wattpiek-vermogen van de panelen.' },
    ],
  },
  {
    slug: 'omvormer-afschakelen-negatieve-stroomprijzen-pv-curtailment',
    readingTimeMinutes: 3,
    title: 'Omvormer afschakelen bij negatieve stroomprijzen: PV-curtailment in het adviesrapport',
    seoTitle: 'Omvormer afschakelen bij negatieve stroomprijs',
    description:
      'Hoe onderbouwt u PV-curtailment bij negatieve stroomprijzen? Ontdek de normen (NEN-EN 50549-1, NEN 1010) en technische eisen voor uw adviesrapport.',
    date: '2026-08-14',
    excerpt:
      'Bij negatieve stroomprijzen kan het afschakelen van de omvormer (PV-curtailment) financieel verstandig zijn. Ontdek hoe u dit technisch en normatief onderbouwt in uw adviesrapport.',
    tags: ['PV-curtailment', 'Omvormer afschakelen', 'Negatieve stroomprijzen', 'NEN 1010', 'Netcode Elektriciteit'],
    keyPoints: [
      'PV-curtailment voorkomt negatieve terugleververgoedingen en overbelasting van het net.',
      'Omvormers moeten voldoen aan NEN-EN 50549-1 en Netcode Elektriciteit voor vermogensregeling.',
      'Bij vermogens boven 3,68 kW (16A) is een 3-fase omvormer verplicht tegen fase-onbalans.',
      'Let op somstromen: optelling van net- en PV-stroom mag beveiligingscomponenten (zoals 40A aardlek) niet overbelasten.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat is PV-curtailment en waarom is het nodig?', answer: 'PV-curtailment is het tijdelijk verminderen of stopzetten van de stroomproductie door zonnepanelen. Dit voorkomt dat u moet betalen voor teruglevering bij negatieve dynamische stroomprijzen en beschermt het elektriciteitsnet tegen overbelasting.' },
      { question: 'Aan welke normen moet een regelbare omvormer voldoen?', answer: 'Een regelbare omvormer moet voldoen aan de NEN-EN 50549-1 en de Netcode Elektriciteit voor vermogensregeling, evenals de spanningsbeveiliging conform NEN 1010 (uitschakeling boven 253V).' },
      { question: 'Waarom is toetsing van somstromen belangrijk bij PV-installaties?', answer: 'Wanneer netstroom (bijv. 25A) en zonne-energie (bijv. 16A) op dezelfde groep invoeden, ontstaat een somstroom van 41A. Als de aardlekschakelaar slechts 40A verdraagt, ontstaat er overbelastings- en brandgevaar.' },
    ],
  },
  {
    slug: 'waterzijdig-inregelen-warmtepomp-efficientie',
    readingTimeMinutes: 2,
    title: 'Waterzijdig inregelen bij een warmtepomp: noodzaak en efficiëntiewinst',
    seoTitle: 'Waterzijdig inregelen warmtepomp: COP & besparing',
    description:
      'Is waterzijdig inregelen bij een warmtepomp verplicht? Ontdek de EPBD III eisen, voorkom pendelen, verhoog de COP en bespaar 10 tot 15% energie.',
    date: '2026-08-15',
    excerpt:
      'Waterzijdig inregelen is wettelijk verplicht onder EPBD III bij warmtepompen. Het optimaliseert debieten, verhoogt de COP en bespaart gemiddeld 10 tot 15% energie.',
    tags: ['waterzijdig inregelen', 'warmtepomp', 'EPBD III', 'COP', 'energiebesparing'],
    keyPoints: [
      'Wettelijk verplicht onder de EPBD III-richtlijnen bij installatie of vervanging van warmte-opwekkers.',
      'Voorkomt thermische onbalans tussen nabijgelegen en verstgelegen ruimtes.',
      'Maakt een lagere aanvoertemperatuur mogelijk voor een hogere COP en lager stroomverbruik.',
      'Voorkomt pendelen (frequent in- en uitschakelen) en verlengt de levensduur van de compressor.',
      'Realiseert een gemiddelde energiebesparing van 10 tot 15 procent op het verwarmingsverbruik.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Is waterzijdig inregelen verplicht bij een warmtepomp?', answer: 'Ja, bij het installeren of vervangen van een warmte-opwekker is waterzijdig inregelen wettelijk verplicht volgens de EPBD III-richtlijnen.' },
      { question: 'Hoeveel bespaar je door waterzijdig inregelen?', answer: 'Het op de juiste wijze inregelen van het afgiftesysteem levert een gemiddelde energiebesparing van 10 tot 15 procent op het verwarmingsverbruik op.' },
      { question: 'Wat gebeurt er als het systeem niet waterzijdig is ingeregeld?', answer: 'Bij een niet-ingeregeld systeem ontstaat onbalans: nabijgelegen ruimtes krijgen te veel warm water en verstgelegen ruimtes te weinig. Hierdoor moet het systeem op een onnodig hoge temperatuur draaien en kan de warmtepomp gaan pendelen.' },
    ],
  },
  {
    slug: 'nachtverlaging-warmtepomp-stroomverbruik-comfort',
    readingTimeMinutes: 3,
    title: 'Nachtverlaging bij warmtepompen: onderbouwing van stroomverbruik en comfort',
    seoTitle: 'Nachtverlaging Warmtepomp: Wel of Niet Doen?',
    description:
      'Is nachtverlaging verstandig bij een warmtepomp? Ontdek de invloed op het stroomverbruik, de COP, het comfort en het advies voor uw verwarmingssysteem.',
    date: '2026-08-15',
    excerpt:
      'Nachtverlaging bij een warmtepomp werkt anders dan bij een cv-ketel. Ontdek de invloed op het stroomverbruik, het seizoensrendement (SCOP) en het thermisch comfort.',
    tags: ['warmtepomp', 'nachtverlaging', 'stroomverbruik', 'COP', 'vloerverwarming', 'SCOP'],
    keyPoints: [
      'Houd de temperatuur dag en nacht constant of pas maximaal 1 tot 2 graden nachtverlaging toe.',
      'Grote nachtverlaging verlaagt de COP en activeert mogelijk het elektrische bijverwarmingselement.',
      'Vloerverwarming reageert traag, waardoor opwarmen na nachtverlaging uren duurt.',
      'NEN-EN-ISO 52000 / NEN 7120 gaan uit van continue verwarming voor een optimaal seizoensrendement (SCOP).',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Is nachtverlaging verstandig bij een warmtepomp?', answer: 'Nee, het wordt geadviseerd om de temperatuur dag en nacht constant te houden of een minimale nachtverlaging van maximaal 1 tot 2 graden toe te passen voor een optimaal rendement en comfort.' },
      { question: 'Waarom stijgt het stroomverbruik bij nachtverlaging?', answer: 'Om de woning \'s ochtends snel op te warmen moet de warmtepomp op een hogere frequentie en aanvoertemperatuur draaien. Ook kan het elektrische bijverwarmingselement (back-up heater) inschakelen, wat pieken in het stroomverbruik veroorzaakt.' },
      { question: 'Wat zegt de normering (NEN-EN-ISO 52000 / NEN 7120) over nachtverlaging?', answer: 'In energieprestatieberekeningen conform NEN-EN-ISO 52000 / NEN 7120 wordt voor laagtemperatuursystemen met een hoge thermische massa uitgegaan van continue verwarming om de optimale SCOP te behalen.' },
    ],
  },
  {
    slug: 'isde-meldcode-warmtepomp-controleren-rvo',
    readingTimeMinutes: 2,
    title: 'ISDE-meldcode warmtepomp opzoeken en controleren: voorkom RVO-afwijzing',
    seoTitle: 'ISDE-meldcode warmtepomp controleren & RVO eisen',
    description:
      'Voorkom afwijzing van ISDE-subsidie door de RVO. Bekijk de eisen voor de meldcode, factuur, energielabel en aanvraagtermijnen voor warmtepompen.',
    date: '2026-08-16',
    excerpt:
      'Voorkom vertraging of afwijzing van de ISDE-subsidie voor warmtepompen door de meldcode te verifiëren en te voldoen aan de RVO-factuureisen en installatievoorwaarden.',
    tags: ['ISDE subsidie', 'Warmtepomp meldcode', 'RVO apparatenlijst', 'Subsidieaanvraag', 'Installatievoorwaarden'],
    keyPoints: [
      'Verifieer de meldcode (KA-nummer) rechtstreeks in de RVO-apparatenlijst.',
      'Lucht-water en hybride warmtepompen vereisen minimaal energielabel A++ bij 55°C.',
      'Factuur moet verplicht het merk, typenummer, de installatiedatum en het adreshuisnummer bevatten.',
      'Zelfinstallatie is niet toegestaan; plaatsing door een deskundige installateur is verplicht.',
      'Aanvraagtermijn: particulieren binnen 24 maanden na installatie; zakelijk vóór de koopovereenkomst.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoe controleer ik de ISDE-meldcode van een warmtepomp?', answer: 'U kunt de meldcode (het KA-nummer) verifiëren in de officiële RVO-apparatenlijst. Doe dit vóór het definitief ondertekenen van de koop- of installatieovereenkomst.' },
      { question: 'Wat te doen als de warmtepomp niet op de apparatenlijst staat?', answer: 'Als de warmtepomp ontbreekt op de RVO-lijst, dient u testrapporten van het toestel en het energielabel mee te sturen bij de aanvraag voor een handmatige beoordeling.' },
      { question: 'Mag een consument de warmtepomp zelf installeren voor subsidie?', answer: 'Nee, zelfinstallatie is niet toegestaan. De warmtepomp moet verplicht door een deskundige installateur worden geplaatst.' },
    ],
  },
  {
    slug: 'ontdooicyclus-warmtepomp-stroompiek',
    readingTimeMinutes: 3,
    title: 'Ontdooicyclus bij lucht-water warmtepompen: verklaring voor het winterse stroompiekverbruik',
    seoTitle: 'Ontdooicyclus warmtepomp: verklaring stroompiek',
    description:
      'Waarom veroorzaakt de ontdooicyclus van een lucht-water warmtepomp een stroompiek in de winter? Ontdek de werking, invloed op de SCOP en elektrische eisen.',
    date: '2026-08-16',
    excerpt:
      'In de winterperiode zien bewoners vaak een korte stroompiek op de slimme meter. Dit wordt veroorzaakt door de ontdooicyclus van de lucht-water warmtepomp. Lees hoe dit werkt.',
    tags: ['warmtepomp', 'ontdooicyclus', 'defrost', 'stroompiek', 'SCOP', 'installatietechniek'],
    keyPoints: [
      'IJsvorming ontstaat op de verdamper bij buitentemperaturen tussen -5 °C en +7 °C met hoge luchtvochtigheid.',
      'Bij onvoldoende warmte in het cv-water schakelt de back-up heater (3 kW tot 6 kW) in tijdens de ontdooicyclus.',
      'Een ontdooicyclus duurt gemiddeld 5 tot 10 minuten en heeft een verwaarloosbare invloed op de jaarlijkse SCOP.',
      'Een 3-fase aansluiting en load balancing via een EMS voorkomen overbelasting van de hoofdzekering boven 5 kW thermisch vermogen.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Waarom veroorzaakt de warmtepomp een stroompiek in de winter?', answer: 'Dit komt door de automatische ontdooicyclus. Als het cv-water onvoldoende warmte bevat om het ijs op de buitenunit te smelten, schakelt de ingebouwde elektrische back-up heater (3 kW tot 6 kW) tijdelijk in.' },
      { question: 'Heeft de ontdooicyclus een grote invloed op het jaarverbruik?', answer: 'Nee, een ontdooicyclus duurt gemiddeld slechts 5 tot 10 minuten. De jaarlijkse SCOP van de warmtepomp blijft leidend voor de totale energie-efficiëntie.' },
      { question: 'Hoe voorkomt u het overbelasten van de hoofdzekering bij ontdooien?', answer: 'Bij warmtepompen boven 5 kW thermisch vermogen wordt een 3-fase aansluiting toegepast. Een Home Energy Management System (EMS) kan aanvullend zorgen voor dynamische load balancing.' },
    ],
  },
  {
    slug: 'klantreis-installateur-van-schouw-tot-offerte',
    readingTimeMinutes: 4,
    title: 'Van eerste opname tot getekende offerte: de klantreis van de installateur',
    seoTitle: 'Klantreis Installateur: Van Schouw tot Offerte',
    description:
      'Lees alles over de klantreis van de installateur: van NEN 1010 schouw en capaciteitsberekeningen tot ACM-richtlijnen en Energieleveren.nl.',
    date: '2026-08-19',
    excerpt:
      'Het traject van de eerste opname tot een getekende offerte vereist voor installateurs een zorgvuldige aanpak van schouw, capaciteitsberekeningen en administratie om technische risico\'s te voorkomen.',
    tags: ['installatietechniek', 'NEN 1010', 'schouw', 'offerte', 'load balancing', 'omvormers'],
    keyPoints: [
      'NEN 1010 schouw voor het bepalen van de netcapaciteit en Dynamic Load Balancing.',
      'Berekening van maximaal vermogen en fasering op 1x35A en 3x25A aansluitingen.',
      'Voorkomen van overbelasting bij somstromen op aardlekschakelaars.',
      'Voldoen aan ACM-richtlijnen, ISDE-subsidie-eisen en registratie via Energieleveren.nl.',
    ],
    category: 'Bedrijfsvoering',
    faq: [
      { question: 'Waar moet een schouw volgens NEN 1010 aan voldoen?', answer: 'Tijdens de schouw moet de netcapaciteit en de geschiktheid voor Dynamic Load Balancing vastgesteld worden volgens NEN 1010 om overbelasting en veiligheidsrisico\'s te vermijden.' },
      { question: 'Hoe bereken je het maximale vermogen bij een 3x25A aansluiting?', answer: 'Bij een 3x25A aansluiting mag met een veiligheidsmarge van factor 1,6 op maximaal 16A per fase worden afgezekerd. Dit resulteert in 3.680 Watt per fase en circa 11 kW totaal voor 3-fase apparatuur.' },
      { question: 'Waar dien je een netverzwaring of opwekinstallatie aan te melden?', answer: 'Netverzwaringen dien je in via MijnAansluiting.nl. Nieuwe opwekinstallaties (zoals zonnepanelen) meld je aan via Energieleveren.nl.' },
    ],
  },
  {
    slug: 'offertesoftware-verduurzaming-normen-eisen',
    readingTimeMinutes: 4,
    title: 'Offerte- en adviesrapport software voor verduurzaming: randvoorwaarden en normering',
    seoTitle: 'Offertesoftware Verduurzaming: Normen & Eisen',
    description:
      'Ontdek de technische randvoorwaarden, normen (NTA 8800, NEN 1010) en subsidie-eisen (ISDE) voor offerte- en adviessoftware in verduurzaming.',
    date: '2026-08-19',
    excerpt:
      'Waar moet offerte- en adviessoftware voor verduurzaming aan voldoen? Ontdek alle normeringen, van NTA 8800 en NEN 1010 tot ISDE-subsidie-eisen.',
    tags: ['offertesoftware', 'verduurzaming', 'NTA 8800', 'NEN 1010', 'ISDE subsidie'],
    keyPoints: [
      'Voldoen aan NTA 8800 voor accurate energieprestatieberekeningen.',
      'Borging van ISDE-subsidievoorwaarden (KA-codes, minimale Rd-waarde 3,5 m²K/W).',
      'Elektrische dimensionering conform NEN 1010, NEN 3140 en Netcode Elektriciteit.',
      'Correcte verdeling van vermogens en fase-onbalans preventie.',
      'Onderbouwing van opbrengsten en terugverdientijden volgens ACM- en Milieu Centraal-richtlijnen.',
    ],
    category: 'Bedrijfsvoering',
    faq: [
      { question: 'Waar moet adviessoftware aan voldoen voor ISDE-subsidie bij isolatie?', answer: 'Voor ISDE-subsidie bij isolatie moet de software rekenen met een minimale Rd-waarde van 3,5 m²K/W voor dak-, zolder- en vloerisolatie.' },
      { question: 'Wanneer is een 3-fase aansluiting of omvormer verplicht?', answer: 'Volgens de Netcode Elektriciteit dient invoeding boven de 16A (3,68 kVA) verdeeld te worden over meerdere fases. Vanaf omvormers groter dan 3,68 kW (of 4 kW in de praktijk) is een 3-fase omvormer noodzakelijk.' },
      { question: 'Met welke rekenfactor wordt gewerkt bij kabelberekeningen op een 3x25A aansluiting?', answer: 'Bij een hoofdaansluiting van 3x25A of 1x35A geldt vanwege selectiviteit een veiligheidsmarge van factor 1,6, waardoor een omvormer of laadpaal op maximaal 16A per fase (3,68 kW per fase, ~11 kW totaal 3-fase) wordt afgezekerd.' },
    ],
  },
  {
    slug: 'beta-factor-hybride-warmtepomp-omschakelpunt',
    readingTimeMinutes: 3,
    title: 'Bèta-factor van een hybride warmtepomp: het omschakelpunt tussen gas en elektriciteit',
    seoTitle: 'Bèta-factor hybride warmtepomp & omschakelpunt',
    description:
      'Wat is de bèta-factor en het bivalentiepunt van een hybride warmtepomp? Ontdek hoe het omschakelpunt tussen gas en elektriciteit werkt.',
    date: '2026-08-20',
    excerpt:
      'De bèta-factor en het bivalentiepunt bepalen het precieze omschakelmoment tussen de hybride warmtepomp en de cv-ketel voor een optimaal rendement.',
    tags: ['hybride warmtepomp', 'bèta-factor', 'bivalentiepunt', 'COP', 'omschakelpunt'],
    keyPoints: [
      'De bèta-factor (0,3 tot 0,5) dekt gemiddeld 70% tot 80% van de jaarlijkse warmtebehoefte.',
      'Het bivalentiepunt markeert de buitentemperatuur waarbij de cv-ketel moet bijspringen.',
      'Het financieel omschakelpunt wordt bepaald door de actuele COP, de elektriciteitsprijs en de gasprijs.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wat is de bèta-factor van een hybride warmtepomp?', answer: 'De bèta-factor (β-factor) is de verhouding tussen het opgesteld verwarmingsvermogen van de warmtepomp en de totale ontwerp-warmtebehoefte (het piekvermogen) van de woning.' },
      { question: 'Wat betekent het bivalentiepunt?', answer: 'Het bivalentiepunt is de buitentemperatuur waarbij het geleverde vermogen van de warmtepomp exact gelijk is aan het warmteverlies van de woning. Bij lagere buitentemperaturen springt de cv-ketel bij.' },
      { question: 'Wanneer schakelt de warmtepomp financieel het beste om naar gas?', answer: 'Het financieel optimale omschakelpunt treedt op zodra de kosten per kWh thermische warmte via de warmtepomp hoger worden dan die van de cv-ketel, afhankelijk van de actuele COP, stroomprijs en gasprijs.' },
    ],
  },
  {
    slug: 'sde-subsidie-zakelijke-pv-projecten-business-case',
    readingTimeMinutes: 3,
    title: 'SDE++ subsidie voor zakelijke PV-projecten: zo onderbouwt u de business case',
    seoTitle: 'SDE++ Subsidie Zakelijke Zon-PV: Business Case',
    description:
      'Ontdek hoe u de SDE++ subsidie voor zakelijke zon-PV projecten gebruikt om een ijzersterke business case te onderbouwen. Lees alle randvoorwaarden en...',
    date: '2026-08-20',
    excerpt:
      'De SDE++ subsidie vergoedt het verschil tussen de kostprijs van duurzame energie en de marktwaarde. Ontdek de voorwaarden en rekenregels voor een onderbouwde zakelijke zon-PV business case.',
    tags: ['SDE++', 'Zon-PV', 'Zakelijk', 'Subsidie', 'Business Case', 'Grootverbruikaansluiting'],
    keyPoints: [
      'Uitsluitend voor grootverbruikaansluitingen (>3x80A) met positieve transportindicatie en dakverklaring.',
      'Exploitatiesubsidie met een looptijd van 15 jaar en vergoeding tot max. 950 vollasturen/jaar netlevering.',
      'Banking-regeling maakt inhalen van onderproductie en overhevelen van max. 25% overproductie mogelijk.',
      'Realisatietermijn van 1,5 jaar voor projecten <1 MWp en 3 jaar voor grotere projecten.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Voor welke aansluitingen geldt de SDE++ subsidie voor zon-PV?', answer: 'De SDE++ subsidie geldt voor locaties met een grootverbruikaansluiting, wat betekent dat de aansluiting groter moet zijn dan 3x80A.' },
      { question: 'Hoeveel vollasturen worden vergoed binnen de SDE++?', answer: 'Er geldt een maximale vergoeding gebaseerd op een vooraf vastgesteld maximum van 950 vollasturen per jaar voor netlevering.' },
      { question: 'Wat is de realisatietermijn na het verkrijgen van SDE++ subsidie?', answer: 'Voor projecten kleiner dan 1 MWp geldt een realisatietermijn van 1,5 jaar na verlening. Voor grotere projecten bedraagt deze termijn 3 jaar.' },
    ],
  },
  {
    slug: 'legionellapreventie-warmtepompboiler-energieprofiel',
    readingTimeMinutes: 3,
    title: 'Legionellapreventie bij Warmtepompboilers: Invloed op het Energieprofiel',
    seoTitle: 'Warmtepompboiler & Legionella: Impact op Verbruik',
    description:
      'Ontdek hoe legionellapreventie bij warmtepompboilers werkt, hoe het elektrisch element het energieprofiel beïnvloedt en wat de impact is op NTA 8800.',
    date: '2026-08-21',
    excerpt:
      'Het periodiek verhitten van warm tapwater ter preventie van legionella heeft een directe invloed op het energieprofiel van warmtepompboilers en de NTA 8800-berekening.',
    tags: ['warmtepompboiler', 'legionellapreventie', 'NTA 8800', 'NEN 1006', 'energieprofiel'],
    keyPoints: [
      'NEN 1006 vereist periodieke verhitting tot 60 °C à 65 °C voor legionellapreventie.',
      'Warmtepompboiler-compressor verwarmt tot 50 °C - 55 °C; bijverhitting vraagt een elektrisch element van 1,2 kW tot 2,0 kW.',
      'Het elektrisch element werkt met COP 1 en veroorzaakt een tijdelijke piek in het vermogensprofiel.',
      'Extra elektriciteitsverbruik telt mee in de NTA 8800 en beïnvloedt de seizoensgebonden efficiëntie (SPF).',
      'Een EMS kan piekbelasting op de elektrische installatie via load balancing voorkomen.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Waarom is elektrische bijverwarming nodig bij een warmtepompboiler?', answer: 'De compressor van een warmtepompboiler verwarmt het water efficiënt tot circa 50 °C tot 55 °C. Om de door NEN 1006 geëiste 60 °C tot 65 °C voor legionellapreventie te bereiken, is de inzet van een elektrisch element noodzakelijk.' },
      { question: 'Welke invloed heeft de legionellacyclus op de NTA 8800-berekening?', answer: 'Het extra elektriciteitsverbruik van het bijverwarmingselement (met COP 1) wordt opgeteld bij het totale energiegebruik voor warm tapwater, wat de seizoensgebonden efficiëntie (SPF) beïnvloedt.' },
      { question: 'Hoe voorkomt u overbelasting van de netaansluiting tijdens de legionellacyclus?', answer: 'Door een Home Energy Management System (EMS) toe te passen dat via load balancing de elektrische belasting in de woning dynamisch regelt.' },
    ],
  },
  {
    slug: 'p1-meter-kwartierdata-analyseren-energieprofiel',
    readingTimeMinutes: 4,
    title: 'P1-meter kwartierdata analyseren voor een realistisch energieprofiel',
    seoTitle: 'P1-meter kwartierdata analyseren voor energieprofiel',
    description:
      'Analyseer kwartierdata uit de P1-poort voor een realistisch energieprofiel. Ontdek inzichten over piekbelasting, NEN 1010, selectiviteit en EMS.',
    date: '2026-08-23',
    excerpt:
      'Het analyseren van kwartierdata uit de P1-poort van een slimme meter vormt de basis voor een onderbouwd verduurzamingsadvies. Ontdek hoe u piekbelastingen en NEN 1010-eisen meeneemt.',
    tags: ['P1-meter', 'Kwartierdata', 'Energieprofiel', 'NEN 1010', 'Verduurzamingsadvies', 'Load balancing'],
    keyPoints: [
      'Kwartierdata uit de P1-poort geeft direct inzicht in actuele vermogens en piekbelastingen.',
      'Maakt het mogelijk om gebruikersgedrag te scheiden van gebouwgebonden energieprestaties (NTA 8800).',
      'Helpt overschrijding van gecontracteerde netcapaciteit en duurdere aansluitcategorieën te voorkomen.',
      'NEN 1010 vereist toetsing van selectiviteit (factor 1,6) en preventie van somstroom-overbelasting.',
    ],
    category: 'Bedrijfsvoering',
    faq: [
      { question: 'Wat is het voordeel van P1-kwartierdata analyseren voor energieadvies?', answer: 'Het analyseren van kwartierdata geeft exact inzicht in actuele piekbelastingen en de gelijktijdigheid van opwek en verbruik. Dit is essentieel voor het juist dimensioneren van warmtepompen, thuisbatterijen en laadpalen.' },
      { question: 'Hoeveel stroom levert de P1-poort volgens DSMR 5.0?', answer: 'Een slimme meter met DSMR 5.0 levert via de P1-poort (RJ11/RJ12) een voeding van 5V / 250mA. Dit is voldoende om de meeste P1-meters of dataloggers direct van voeding te voorzien.' },
      { question: 'Waarom mag een omvormer op 3x25A maximaal op 16A worden afgezekerd?', answer: 'Om selectiviteit ten opzichte van de hoofdzekering te waarborgen (met een veiligheidsmarge van factor 1,6 volgens NEN 1010), mag een eindgroep bij een 25A-hoofdzekering op maximaal 16A worden afgezekerd.' },
    ],
  },
  {
    slug: 'warmtepomp-slecht-geisoleerde-woning-advies-onderbouwen',
    readingTimeMinutes: 3,
    title: 'Warmtepomp bij slecht geïsoleerde woning: isolatie-advies onderbouwen',
    seoTitle: 'Warmtepomp bij slechte isolatie: advies onderbouwen',
    description:
      'Hoe onderbouwt u het isolatie-advies voor een warmtepomp bij een matig of slecht geïsoleerde woning? Bekijk de NTA 8800, 50-gradentest en ISDE-regels.',
    date: '2026-08-23',
    excerpt:
      'Bij een matig of slecht geïsoleerde woning is een heldere onderbouwing van de benodigde isolatiestappen essentieel voor een succesvol warmtepompadvies.',
    tags: ['Warmtepomp', 'Isolatie', 'NTA 8800', 'ISDE subsidie', 'Verduurzaming'],
    keyPoints: [
      'All-electric warmtepomp vraagt om uitstekende isolatie (aanvoertemperatuur ≤ 35°C tot 45°C), hybride heeft genoeg aan basisisolatie.',
      'NTA 8800 gebruikt Rc-waarden en luchtdichtheid om energiebehoefte en ontwerptemperatuur feitelijk te onderbouwen.',
      'Met de 50-gradentest kan in de praktijk worden getoetst of lage-temperatuurverwarming haalbaar is.',
      'Slechte isolatie verlaagt de SCOP (efficiëntie) en verhoogt de netbelasting en het piekvermogen.',
      'ISDE-subsidie stelt specifieke Rd-waarden en verdubbelt de m²-subsidie bij minstens twee verduurzamingsmaatregelen binnen twee jaar.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Is een warmtepomp mogelijk in een slecht geïsoleerde woning?', answer: 'In een matig tot slecht geïsoleerde woning is vaak eerst aanvullende isolatie nodig. Een hybride warmtepomp kan bij basisisolatie al functioneren, terwijl een all-electric warmtepomp uitstekende isolatie vereist om met een lage aanvoertemperatuur (≤ 35°C tot 45°C) comfortabel te verwarmen.' },
      { question: 'Wat is de 50-gradentest voor warmtepompen?', answer: 'De 50-gradentest is een praktijktest waarbij de maximale cv-aanvoertemperatuur gedurende een stookseizoen op 50°C wordt begrensd om te testen of de woning op lage temperatuur voldoende warm blijft.' },
      { question: 'Wat zijn de ISDE-isolatie-eisen voor subsidie op een warmtepomp en isolatie?', answer: 'Voor dak- en vloerisolatie geldt een minimale Rd-waarde van 3,5 m²K/W en voor spouwmuurisolatie minimaal Rd 1,1 m²K/W. Als binnen twee jaar twee verduurzamingsmaatregelen worden gecombineerd, verdubbelt het subsidiebedrag per m² voor isolatie.' },
    ],
  },
  {
    slug: 'zonnepanelen-meerdere-dakvlakken-jaaropbrengst-berekenen',
    readingTimeMinutes: 4,
    title: 'Zonnepanelen op Meerdere Dakvlakken: Jaaropbrengst Berekenen',
    seoTitle: 'Opbrengst Zonnepanelen Meerdere Dakvlakken',
    description:
      'Hoe berekent u de jaaropbrengst van zonnepanelen op verschillende dakvlakken? Ontdek de invloed van oriëntatie, MPPT en NEN 1010-eisen.',
    date: '2026-08-24',
    excerpt:
      'Ontdek hoe u de totale jaaropbrengst berekent bij zonnepanelen op meerdere dakvlakken, inclusief technische NEN 1010-eisen en netcode-richtlijnen.',
    tags: ['zonnepanelen', 'dakvlakken', 'jaaropbrengst', 'NEN 1010', 'omvormer'],
    keyPoints: [
      'Totale jaaropbrengst is de som van afzonderlijke berekeningen per dakvlak volgens NEN-normering.',
      'Zuidoriëntatie behaalt 100% instraling (30-35°), oost/west 80-85%.',
      'Gebruik gescheiden MPPT-ingangen of power optimizers om rendementsverlies te voorkomen.',
      'Aansluiting >16A (3,68 kW) vereist 3-fase omvormer om netonbalans en overbelasting volgens NEN 1010 te voorkomen.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Hoe bereken je de opbrengst van zonnepanelen op verschillende dakvlakken?', answer: 'Je berekent per dakvlak de opbrengst door de zoninstraling (kWh/m²) te vermenigvuldigen met het piekvermogen (kWp) en de systeemefficiëntie. Daarna tel je de uitkomsten van alle vlakken bij elkaar op.' },
      { question: 'Welke omvormer is geschikt bij meerdere oriëntaties?', answer: 'Kies een string-omvormer met meerdere gescheiden MPPT-ingangen (één per dakvlak) of gebruik power optimizers per paneel voor een individuele regeling.' },
      { question: 'Wanneer is een 3-fase omvormer verplicht?', answer: 'Volgens de Netcode Elektriciteit moet een invoeding boven 16A (3,68 kVA) over meerdere fases verdeeld worden. Boven 5 kW is een 3-fase aansluiting vrijwel altijd noodzakelijk.' },
    ],
  },
  {
    slug: 'capaciteitstarief-piekbelasting-zakelijk',
    readingTimeMinutes: 3,
    title: 'Capaciteitstarief en piekbelasting: Voorkom hoge netbeheerderskosten',
    seoTitle: 'Capaciteitstarief & Piekbelasting Voorkomen',
    description:
      'Voorkom kostbare overschrijdingstarieven bij zakelijke grootverbruikers. Lees hoe u kwartierpieken opvangt met EMS, peak shaving en load balancing.',
    date: '2026-08-26',
    excerpt:
      'Voorkom hoge netbeheerderskosten en overschrijdingstarieven bij zakelijke grootverbruikers door de inzet van capaciteitsanalyse, EMS-sturing en peak shaving met batterij-opslag.',
    tags: ['capaciteitstarief', 'piekbelasting', 'peak shaving', 'grootverbruik', 'EMS', 'load balancing'],
    keyPoints: [
      'Grootverbruikers (>3x80A) betalen capaciteitstarieven op basis van Gecontracteerd Vermogen (GV) en kwartierpieken.',
      'Een enkele kwartierpiek boven het GV leidt direct tot een overschrijdingstarief van de netbeheerder.',
      'Peak shaving via een EMS met batterij-opslag vangt pieken automatisch op.',
      'Let bij de installatie van omvormers/batterijen op somstromen om overbelasting van beveiligingen te voorkomen.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het verschil tussen kleinverbruik en grootverbruik bij het capaciteitstarief?', answer: 'Kleinverbruik (t/m 3x80A) betaalt een vast jaartarief op basis van de fysieke aansluitwaarde. Grootverbruik (>3x80A) betaalt op basis van het Gecontracteerd Vermogen (GV) in kW en het Maximaal Gemeten Vermogen per kwartier.' },
      { question: 'Wat gebeurt er bij een overschrijding van het Gecontracteerd Vermogen?', answer: 'Als het gemeten kwartiervermogen hoger uitvalt dan het afgesproken Gecontracteerd Vermogen, brengt de netbeheerder een overschrijdingstarief in rekening voor de extra piekcapaciteit.' },
      { question: 'Hoe helpt peak shaving met een EMS tegen hoge netbeheerderskosten?', answer: 'Een EMS gekoppeld aan een batterij detecteert wanneer het verbruik het Gecontracteerd Vermogen dreigt te overschrijden en levert direct tijdelijk vermogen bij, waardoor kostbare kwartierpieken worden voorkomen.' },
    ],
  },
  {
    slug: 'zonneboiler-of-warmtepompboiler-keuze-onderbouwen',
    readingTimeMinutes: 4,
    title: 'Zonneboiler of warmtepompboiler: hoe onderbouwt u de juiste keuze?',
    seoTitle: 'Zonneboiler of Warmtepompboiler Kiezen? Advies & Eisen',
    description:
      'Twijfelt u tussen een zonneboiler of warmtepompboiler? Ontdek de eisen voor dakoppervlak, opstellingsruimte, NEN 1010 en ISDE-subsidie voor uw...',
    date: '2026-08-26',
    excerpt:
      'Hoe onderbouwt u de keuze tussen een zonneboiler en een warmtepompboiler? Een feitelijke onderbouwing op basis van dakoppervlak, opstellingsruimte en NEN 1010 vormt de basis van een sterk adviesrapport.',
    tags: ['zonneboiler', 'warmtepompboiler', 'NEN 1010', 'ISDE subsidie', 'adviesrapport'],
    keyPoints: [
      'Een zonneboiler bespaart 40% tot 50% op het gasverbruik voor warm water, maar heeft naverwarming tot minimaal 60 °C nodig tegen legionella.',
      'Een warmtepompboiler heeft een COP van 3 tot 4 en stelt specifieke eisen aan het ruimtevolume en de ventilatie van de opstellingsruimte.',
      'Aansluitingen boven 2,2 kVA vereisen volgens NEN 1010 een afzonderlijke eindgroep in de groepenkast.',
      'ISDE-subsidie is voor beide systemen beschikbaar voor woningeigenaren.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het voordeel van een zonneboiler ten opzichte van een warmtepompboiler?', answer: 'Een zonneboiler bespaart gemiddeld 40% tot 50% op het gasverbruik voor warm water, mits er voldoende schaduwvrij dakoppervlak beschikbaar is met een gunstige oriëntatie.' },
      { question: 'Wanneer is een afzonderlijke eindgroep verplicht volgens NEN 1010?', answer: 'Volgens NEN 1010 moet een toestel of elektrisch element met een elektrisch aansluitvermogen van meer dan 2,2 kVA op een afzonderlijke eindgroep worden aangesloten.' },
      { question: 'Waarom is naverwarming tot 60 °C nodig bij een zonneboiler?', answer: 'Op bewolkte dagen of in de winter levert de zon onvoldoende warmte. Naverwarming tot minimaal 60 °C is noodzakelijk ter preventie van legionella.' },
    ],
  },
  {
    slug: 'aanvoertemperatuur-warmtepomp-cop-vloerverwarming',
    readingTimeMinutes: 3,
    title: 'Aanvoertemperatuur Warmtepomp & Vloerverwarming Optimaliseren',
    seoTitle: 'Warmtepomp Aanvoertemperatuur & COP Verbeteren',
    description:
      'Ontdek hoe 1°C lagere aanvoertemperatuur de COP van een warmtepomp met 2-3% verhoogt en waarom een pomploze verdeler vereist is bij vloerverwarming.',
    date: '2026-08-27',
    excerpt:
      'Het verlagen van de aanvoertemperatuur met 1°C verhoogt de COP van een warmtepomp met 2 tot 3%. Waarom is een pomploze verdeler hierbij essentieel?',
    tags: ['Warmtepomp', 'COP', 'Vloerverwarming', 'Aanvoertemperatuur', 'Mengverdeler', 'Waterzijdig Inregelen'],
    keyPoints: [
      '1°C lagere aanvoertemperatuur levert circa 2 tot 3 procent COP-verbetering op.',
      'Traditionele mengverdelers koelen het aanvoerwater ongewenst af en veroorzaken hydraulische conflicten.',
      'Een pomploze LTV-verdeler is noodzakelijk bij een directe aansluiting op de warmtepomp.',
      'Lage temperatuurverwarming vereist een grotere volumestroom en nauwkeurig waterzijdig inregelen.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoeveel stijgt de COP bij een lagere aanvoertemperatuur?', answer: 'Elke graad dat de aanvoertemperatuur wordt verlaagd, levert een rendementverbetering (COP) op van circa 2 tot 3 procent.' },
      { question: 'Waarom is een traditionele mengverdeler ongeschikt voor warmtepompen?', answer: 'Een traditionele mengverdeler mengt aanvoerwater met retourwater, waardoor de aanvoertemperatuur te laag wordt voor effectieve verwarming. Bovendien kunnen de pompen van de verdeler en de warmtepomp elkaar hydraulisch tegenwerken.' },
      { question: 'Waarom is waterzijdig inregelen nodig bij lage temperatuurverwarming?', answer: 'Bij een lage aanvoertemperatuur is een grotere volumestroom nodig. Waterzijdig inregelen zorgt voor de juiste debietverdeling over alle lussen, wat energieverspilling voorkomt en comfort garandeert.' },
    ],
  },
  {
    slug: 'somstromen-nen-1010-scios-scope-12-pv-installaties',
    readingTimeMinutes: 4,
    title: '41A door een 40A-beveiliging? Zo voorkom je fouten met somstromen bij PV-installaties',
    seoTitle: 'Somstromen bij PV: 41A op 40A voorkomen',
    description:
      'Praktische uitleg voor installateurs: hoe somstromen bij PV-installaties ontstaan, wat u moet controleren, en wat Scope 12 hiermee te maken heeft.',
    date: '2026-08-28',
    excerpt:
      'Een 16A-omvormer op een bestaande 25A-aansluiting kan 41A door een 40A-aardlekschakelaar sturen. Zo herkent en beoordeelt u somstromen vóór u de offerte verstuurt.',
    tags: ['NEN 1010', 'SciOS Scope 12', 'Somstromen', 'PV-installatie', 'Zonnepanelen', 'Selectiviteit'],
    keyPoints: [
      'Een combinatie van 25A netvoeding en 16A PV-invoeding kan 41A op een 40A-aardlekschakelaar geven — controleer dit per installatie, niet als vuistregel.',
      'Voor invoeding boven circa 3,68 kW (16A) enkelfase eist de netbeheerder doorgaans verdeling over 3 fasen — check de aansluitvoorwaarden van de klant.',
      'SciOS Scope 12 en NEN-EN-IEC 62446 zijn relevant voor de verzekerbaarheid van zakelijke PV-installaties, maar zijn geen garantie op zichzelf.',
      'Technische onderbouwing in de offerte maakt risico’s vooraf zichtbaar in plaats van achteraf.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat is een somstroom bij een PV-installatie?', answer: 'Een somstroom is de gecombineerde stroom die ontstaat wanneer meerdere stroombronnen — bijvoorbeeld het net en de omvormer — gelijktijdig bijdragen aan hetzelfde circuit of dezelfde beveiliging. De som kan hoger zijn dan de nominale stroom van die beveiliging.' },
      { question: 'Waarom moet je meerdere stroombronnen samen beoordelen?', answer: 'Een beveiliging is berekend op de stroom die er doorheen loopt, ongeacht de bron. Netvoeding en PV-invoeding tellen op als ze dezelfde aardlekschakelaar delen — beoordeel je ze los, dan mis je een reële overbelastingssituatie.' },
      { question: 'Wanneer is faseverdeling relevant?', answer: 'Bij invoeding boven circa 3,68 kW (16A) enkelfase eisen netbeheerders doorgaans verdeling over meerdere fasen, om fase-onbalans op het net te beperken. De exacte grens en eis staan in de aansluitvoorwaarden van de netbeheerder van de klant.' },
      { question: 'Wat is de relatie tussen technische onderbouwing en Scope 12?', answer: 'Scope 12 is een inspectieschema dat (met name bestaande) PV-installaties beoordeelt op brandrisico. Een goed onderbouwd ontwerp en oplevering maken die inspectie makkelijker te doorstaan, maar vervangen die inspectie niet.' },
    ],
  },
  {
    slug: 'netverzwaring-3x25a-doorlooptijd-eisen',
    readingTimeMinutes: 5,
    title: 'Netverzwaring naar 3x25A: Doorlooptijden, NEN 1010 Eisen en Praktijkadvies',
    seoTitle: 'Netverzwaring naar 3x25A: Doorlooptijd & Eisen',
    description:
      'Alles over netverzwaring van 1x35A naar 3x25A: actuele doorlooptijden, NEN 1010 eisen aan de meterkast en overbrugging met een EMS.',
    date: '2026-08-28',
    excerpt:
      'Een netverzwaring van 1x35A naar 3x25A duurt in de praktijk 6 tot 9 maanden. Lees waar de meterkast aan moet voldoen en hoe u vertraging voorkomt.',
    tags: ['netverzwaring', '3x25A', 'meterkast', 'NEN 1010', 'laadpaal', 'warmtepomp', 'MijnAansluiting'],
    keyPoints: [
      'Wettelijke doorlooptijd is 18 weken, maar Liander adviseert 6 tot 9 maanden aan te houden.',
      'Meterkast moet voldoen aan NEN 1010 en een goedgekeurde hoofdschakelaar bevatten.',
      'Maximaal afzekerbaar vermogen per fase is 16A (3,68 kW) vanwege selectiviteit (factor 1.6).',
      'Een EMS met dynamische load balancing biedt een tijdelijke oplossing bij lange wachttijden.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoe lang duurt een netverzwaring van 1x35A naar 3x25A?', answer: 'De wettelijke termijn is volgens de Elektriciteitswet 18 weken, maar door netcongestie adviseren netbeheerders zoals Liander rekening te houden met een doorlooptijd van 6 tot 9 maanden.' },
      { question: 'Waar moet de meterkast aan voldoen volgens NEN 1010?', answer: 'De binneninstallatie moet geschikt zijn en beschikken over een goedgekeurde hoofdschakelaar. Ook moet gecontroleerd worden op fase-verdeling bij omvormers boven 3,68 kW en beveiliging tegen overbelasting door somstromen op aardlekschakelaars.' },
      { question: 'Hoeveel vermogen levert een 3x25A aansluiting?', answer: 'Een 3x25A aansluiting biedt een continu netvermogen van 17,25 kW. Om selectiviteit te waarborgen mag een individuele eindgroep op maximaal 16A worden afgezekerd (3,68 kW per fase, circa 11 kW op 3-fase).' },
      { question: 'Wat te doen als een netverzwaring lang op zich laat wachten?', answer: 'Een Home Energy Management System (EMS) kan worden toegepast om de belasting via load balancing dynamisch te regelen. Dit opvangt piekstromen op en voorkomt het afschakelen van de hoofdzekering.' },
    ],
  },
  {
    slug: 'stooklijn-weersafhankelijke-regeling-warmtepomp-rendement',
    readingTimeMinutes: 4,
    title: 'Stooklijn en Weersafhankelijke Regeling van de Warmtepomp',
    seoTitle: 'Stooklijn Warmtepomp: Invloed op COP en Verbruik',
    description:
      'Ontdek hoe de stooklijn en weersafhankelijke regeling van een warmtepomp het stroomverbruik en de COP beïnvloeden. Optimaliseer de aanvoertemperatuur.',
    date: '2026-08-30',
    excerpt:
      'Een verhoging van de aanvoertemperatuur met 1 °C verlaagt de COP van een warmtepomp met 2% tot 2,5%. Ontdek hoe een goed ingestelde stooklijn stroom bespaart.',
    tags: ['warmtepomp', 'stooklijn', 'weersafhankelijke regeling', 'COP', 'rendement', 'installatietechniek'],
    keyPoints: [
      '1 °C hogere aanvoertemperatuur verlaagt de COP met 2% tot 2,5%',
      'Een verkeerd ingestelde stooklijn kan leiden tot pendelen en een kortere levensduur',
      'Volledig elektrische warmtepompen verbruiken gemiddeld 2.500 tot 3.500 kWh per jaar',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het effect van een te hoge stooklijn op de warmtepomp?', answer: 'Bij een te hoge stooklijn is de aanvoertemperatuur onnodig hoog. Elke stijging van 1 °C verlaagt de COP met circa 2% tot 2,5%, wat leidt tot een aanzienlijk hoger stroomverbruik.' },
      { question: 'Wat is pendelen bij een warmtepomp?', answer: 'Pendelen is het frequent in- en uitschakelen van de compressor door een onjuiste afstemming van de stooklijn en het afgiftesysteem. Dit verhoogt het stroomverbruik en verkort de levensduur van de installatie.' },
      { question: 'Hoeveel stroom verbruikt een volledig elektrische warmtepomp gemiddeld per jaar?', answer: 'In een goed geïsoleerde eengezinswoning ligt het gemiddelde elektriciteitsverbruik voor ruimteverwarming en warm tapwater tussen de 2.500 kWh en 3.500 kWh per jaar.' },
    ],
  },
  {
    slug: 'dumava-subsidie-maatschappelijk-vastgoed-onderbouwen',
    readingTimeMinutes: 3,
    title: 'DUMAVA-subsidie voor maatschappelijk vastgoed: zo onderbouwt u de verduurzamingsaanvraag',
    seoTitle: 'DUMAVA-subsidie Aanvragen & Onderbouwen',
    description:
      'Ontdek de voorwaarden en eisen voor de DUMAVA-subsidie voor maatschappelijk vastgoed. Bekijk subsidiebedragen, rekenvoorbeelden en advieseisen.',
    date: '2026-08-30',
    excerpt:
      'Een DUMAVA-aanvraag levert tot 30% subsidie op voor het verduurzamen van maatschappelijk vastgoed. Lees de exacte voorwaarden, eisen en rekenvoorbeelden.',
    tags: ['DUMAVA', 'Subsidie', 'Maatschappelijk Vastgoed', 'Energieadvies', 'Verduurzaming'],
    keyPoints: [
      'Tot 30% subsidie op verduurzamingsmaatregelen en het energieadvies',
      'Subsidiebedragen variëren van € 5.000 tot € 2,5 miljoen per aanvraag',
      'Het energieadvies mag maximaal 36 maanden oud zijn bij indiening',
      'Aanvragen worden behandeld op volgorde van binnenkomst (first come, first served)',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoeveel DUMAVA-subsidie kan ik aanvragen?', answer: 'Het subsidiepercentage is 30% van de subsidiabele kosten. Het minimale subsidiebedrag is € 5.000. Het maximum is € 1,5 miljoen voor losse maatregelen en € 2,5 miljoen voor integrale projecten.' },
      { question: 'Hoe oud mag het energieadvies voor DUMAVA maximaal zijn?', answer: 'Het bijgevoegde energieadvies mag op het moment van indienen van de DUMAVA-aanvraag maximaal 36 maanden oud zijn.' },
      { question: 'Wat is de realisatietermijn na toekenning van de subsidie?', answer: 'Na subsidieverlening geldt voor maatregelenprojecten een realisatietermijn van maximaal 2 jaar en voor integrale projecten maximaal 3 jaar.' },
    ],
  },
  {
    slug: 'douche-wtw-warmtepomp-rendement-nta-8800',
    readingTimeMinutes: 3,
    title: 'Douche-WTW in Combinatie met een Warmtepomp: Rendement en NTA 8800',
    seoTitle: 'Douche-WTW en Warmtepomp: Besparing & NTA 8800',
    description:
      'Ontdek hoe een douche-WTW in combinatie met een warmtepomp het energieverbruik voor warm water met 35% tot 50% verlaagt en de BENG-score verbetert.',
    date: '2026-08-31',
    excerpt:
      'Het combineren van een douche-WTW met een warmtepomp verlaagt de energievraag voor warm water gemiddeld met 35% tot 50%. Ontdek de impact op de NTA 8800 en de installatie.',
    tags: ['douche-wtw', 'warmtepomp', 'NTA 8800', 'BENG', 'energiebesparing', 'installatietechniek'],
    keyPoints: [
      'Energiebesparing op warm douchewater van 35% tot 50% door voorverwarming naar 20-25°C.',
      'Gecontroleerd rendement tussen 50% en 65% bij een normdebiet van 9,2 l/min.',
      'Aansluitwijze Optie A biedt de hoogste theoretische besparing en BENG-score in NTA 8800.',
      'Maakt een kleiner boilervolume of lager opgesteld thermisch vermogen mogelijk.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoeveel energie bespaart een douche-WTW bij een warmtepomp?', answer: 'Een douche-WTW verlaagt de energievraag voor de bereiding van warm douchewater gemiddeld met 35% tot 50% door inkomend leidingwater voor te verwarmen met afvoerwater.' },
      { question: 'Wat is het gecontroleerde rendement van een douche-WTW?', answer: 'Bij een normdebiet van 9,2 liter per minuut ligt het gecontroleerde rendement van een douche-WTW (pijp of goot) gemiddeld tussen de 50% en 65% volgens NEN-normen.' },
      { question: 'Welke aansluitwijze van een douche-WTW geeft het hoogste BENG-rendement?', answer: 'Aansluitwijze Optie A levert volgens de NTA 8800 in veel gevallen de hoogste theoretische besparing op, omdat het voorverwarmde water naar zowel de mengkraan als het opwekkingstoestel stroomt.' },
    ],
  },
  {
    slug: 'iso-15118-20-v2x-laadpaal-advies',
    readingTimeMinutes: 4,
    title: 'ISO 15118-20 en V2X: De gids voor een toekomstbestendig laadpaal-advies',
    seoTitle: 'ISO 15118-20 & V2X: Gids voor Laadpaal-Advies',
    description:
      'Hoe bereidt u een laadpaal-advies voor op ISO 15118-20 en V2X? Lees alles over hardware, OCPP 2.0.1, PKI-beveiliging en NEN 1010 somstromen.',
    date: '2026-09-01',
    excerpt:
      'ISO 15118-20 en V2X vragen om specifieke hardware, netbeveiliging en elektrotechnische aanpassingen in de meterkast. Ontdek hoe u uw laadpaal-advies toekomstbestendig maakt.',
    tags: ['ISO 15118-20', 'V2X', 'V2G', 'OCPP 2.0.1', 'Laadpaal advies', 'NEN 1010', 'Dynamic Load Balancing'],
    keyPoints: [
      'ISO 15118-20 maakt bidirectioneel laden (V2X/V2G) en Plug & Charge (PnC) mogelijk voor AC- en DC-laadsystemen.',
      'De combinatie van ISO 15118-20 en OCPP 2.0.1 borgen interoperabiliteit, cyberbeveiliging (PKI/TLS) en netveiligheid.',
      'Dynamic Load Balancing is essentieel op een 3x25A aansluiting bij 11 kW laden om het overschrijden van de 9A restcapaciteit te voorkomen.',
      'Let volgens NEN 1010 strikt op somstromen (bijv. 25A net + 16A V2X = 41A) om overbelasting van 40A-aardlekschakelaars te vermijden.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het verschil tussen ISO 15118-20 en oudere laadstandaarden?', answer: 'ISO 15118-20 ondersteunt expliciet bidirectioneel laden (V2X/V2G) voor zowel AC- als DC-laadsystemen, evenals automatische autorisatie via Plug & Charge (PnC) met beveiliging via PKI-certificaten en TLS-encryptie.' },
      { question: 'Waarom is Dynamic Load Balancing nodig bij V2X en 11 kW laden?', answer: 'Bij 11 kW laden trekt een 3-fase lader 16A per fase. Op een standaard 3x25A huisaansluiting blijft er slechts 9A per fase over voor het huishouden. Dynamic Load Balancing voorkomt dat de hoofdzekering uitschakelt bij gelijktijdig stroomverbruik.' },
      { question: 'Waarom moet u letten op somstromen bij V2X-installaties volgens NEN 1010?', answer: 'Bij bidirectioneel laden tellen de stromen uit het net en de auto bij elkaar op (bijv. 25A net + 16A V2X = 41A). Dit kan een standaard 40A-aardlekschakelaar overbelasten en brandgevaar veroorzaken.' },
    ],
  },
  {
    slug: 'nen-7250-dakbelasting-zonnepanelen-offerte',
    readingTimeMinutes: 3,
    title: 'NEN 7250 en Dakbelasting Zonnepanelen in de Offerte',
    seoTitle: 'NEN 7250 & Dakbelasting Zonnepanelen Onderbouwen',
    description:
      'Hoe onderbouwt u NEN 7250 en dakbelasting voor zonnepanelen in uw offerte? Ontdek de eisen uit het BBL, Eurocodes en ballastberekening op platte daken.',
    date: '2026-09-01',
    excerpt:
      'Volgens het BBL moet elke aanpassing aan een dakconstructie voldoen aan de eisen voor constructieve veiligheid. NEN 7250 biedt de rekenregels voor wind- en sneeuwbelasting van zonne-energiesystemen.',
    tags: ['NEN 7250', 'Dakbelasting', 'Zonnepanelen', 'BBL', 'Constructieve veiligheid', 'Ballastberekening'],
    keyPoints: [
      'NEN 7250 biedt rekenregels voor wind- en sneeuwbelasting op PV- en PVT-systemen.',
      'Constructieve veiligheid is verplicht conform het Besluit bouwwerken leefomgeving (BBL).',
      'NEN 7250 is gekoppeld aan Eurocodes NEN-EN 1991-1-3 (sneeuw) en NEN-EN 1991-1-4 (wind).',
      'Een bouwkundige controle toetst het totaalgewicht van panelen, montagemateriaal en ballast.',
      'Exacte ballastberekening voorkomt afschuiven of opwaaien op platte daken zonder de daksterkte te overschrijden.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat regelt de norm NEN 7250 voor zonnepanelen?', answer: 'De norm NEN 7250 geeft specifieke rekenregels voor het bepalen van de wind- en sneeuwbelasting op zonne-energiesystemen (zowel PV als PVT) op schuine en platte daken.' },
      { question: 'Hoe verhoudt NEN 7250 zich tot het BBL en Eurocodes?', answer: 'Het BBL verplicht dat de constructieve veiligheid van daken gewaarborgd blijft. NEN 7250 stemt dit af op de Europese Eurocodes NEN-EN 1991-1-4 (wind) en NEN-EN 1991-1-3 (sneeuw).' },
      { question: 'Waarom is een ballastberekening op een plat dak noodzakelijk?', answer: 'Een ballastberekening conform NEN 7250 zorgt ervoor dat het systeem stormvast ligt zonder op te waaien of af te schuiven, terwijl de maximale draagkracht van de dakconstructie niet wordt overschreden.' },
    ],
  },
  {
    slug: '3x25a-aansluiting-all-electric-woning-nen-1010',
    readingTimeMinutes: 4,
    title: '3x25A Aansluiting bij All-Electric: Is Verzwaring Nodig?',
    seoTitle: '3x25A Aansluiting bij All-Electric Woning | NEN 1010',
    description:
      'Is een 3x25A-aansluiting voldoende voor een all-electric woning? Ontdek de NEN 1010 gelijktijdigheidsfactor, Dynamic Load Balancing en selectiviteit.',
    date: '2026-09-02',
    excerpt:
      'Een 3x25A-aansluiting levert circa 17,25 kW continu vermogen. Met de juiste gelijktijdigheidsfactor, Dynamic Load Balancing en NEN 1010-onderbouwing is verzwaring naar 3x35A in veel gevallen overbodig.',
    tags: ['3x25A', 'NEN 1010', 'All-Electric', 'Dynamic Load Balancing', 'Warmtepomp', 'Netbeheer'],
    keyPoints: [
      'Een 3x25A-aansluiting levert maximaal 17,25 kW continu vermogen (3 x 230V x 25A).',
      'Volgens NEN 1010 mag een gelijktijdigheidsfactor < 1,0 worden toegepast voor de vermogensberekening.',
      'Dynamic Load Balancing en HEMS voorkomen dat de 3x25A hoofdzekering overbelast raakt bij gelijktijdig laden en verwarmen.',
      'Maximale afzekering van omvormers/laadpalen is 16A vanwege de selectiviteitsfactor 1,6 ten opzichte van 25A.',
      'Let op somstromen: 25A netstroom + 16A omvormerstroom geeft 41A, wat een 40A-aardlekschakelaar kan overbelasten.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Is een 3x25A-aansluiting voldoende voor een all-electric woning?', answer: 'Ja, in veel situaties volstaat een 3x25A-aansluiting (maximaal ~17,25 kW). Door het toepassen van de gelijktijdigheidsfactor volgens NEN 1010 en het inzetten van Dynamic Load Balancing kunnen piekbelastingen effectief worden opgevangen.' },
      { question: 'Wat zijn de risico\'s van somstromen bij zonnepanelen op een 3x25A-aansluiting?', answer: 'Wanneer de netstroom (25A) en de invoedingsstroom van een omvormer (bijv. 16A) samenkomen op dezelfde beveiliging, kan er een somstroom van 41A ontstaan. Een standaard 40A-aardlekschakelaar raakt hierdoor overbelast. Toetsing van gedeelde beveiligingen is daarom noodzakelijk.' },
      { question: 'Waarom geldt een maximale afzekering van 16A voor groepen bij 3x25A?', answer: 'Om selectiviteit te waarborgen ten opzichte van de 3x25A-hoofdzekering (met een factor 1,6 volgens NEN 1010), mag een eindgroep voor bijvoorbeeld een laadpaal of omvormer op maximaal 16A worden afgezekerd.' },
    ],
  },
  {
    slug: 'aardlekbeveiliging-type-b-nen-1010-laadpaal-omvormer',
    readingTimeMinutes: 4,
    title: 'Aardlekbeveiliging Type B bij omvormers en laadpalen: onderbouwing NEN 1010',
    seoTitle: 'Type B Aardlekschakelaar NEN 1010: Laadpaal & PV',
    description:
      'Wanneer is een Type B aardlekschakelaar verplicht volgens NEN 1010 bij laadpalen en zonnepanelen? Voorkom blindering en onderbouw meerkosten in de offerte.',
    date: '2026-09-02',
    excerpt:
      'Een verkeerd gekozen aardlekschakelaar bij een laadpaal of PV-omvormer kan de reguliere beveiliging blind maken. Onderbouw de NEN 1010-eisen helder in uw offerte.',
    tags: ['NEN 1010', 'Aardlekbeveiliging', 'Type B aardlekschakelaar', 'Laadpaal', 'PV-omvormer', 'DC-lekstroom'],
    keyPoints: [
      'NEN 1010 vereist Type B beveiliging of geïntegreerde 6 mA DC-detectie (RDC-DD/RCMU) bij laadpaal en PV-omvormer.',
      'DC-foutstromen boven 6 mA veroorzaken blindering van reguliere Type A aardlekschakelaars.',
      'Bij ingebouwde DC-detectie volstaat een standaard Type A aardlekschakelaar in de verdeelkast.',
      'Niet-conforme installaties kunnen leiden tot afwijzing van schadeclaims door opstallen- en brandverzekeraars.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wanneer is een Type B aardlekschakelaar verplicht bij een laadpaal?', answer: 'Een Type B aardlekschakelaar is verplicht volgens NEN 1010 rubriek 722, tenzij het oplaadpunt beschikt over een geïntegreerde 6 mA DC-lekstroomdetectie (RDC-DD conform IEC 62955).' },
      { question: 'Wat is het risico van blindering bij een Type A aardlekschakelaar?', answer: 'DC-lekstromen boven 6 mA verzadigen de spoelkern van een Type A aardlekschakelaar. Hierdoor raakt het mechanisme geblokkeerd en schakelt het niet meer uit bij een gevaarlijk AC-lekstroomlek elders in het pand.' },
      { question: 'Is een Type B aardlekschakelaar altijd verplicht bij PV-omvormers?', answer: 'Nee, als de omvormer beschikt over een galvanische scheiding of als de fabrikant schriftelijk verklaart dat DC-foutstromen naar de AC-zijde maximaal 6 mA bedragen (IEC 62109), volstaat een standaard Type A beveiliging.' },
    ],
  },
  {
    slug: 'buffervat-warmtepomp-inhoud-berekenen',
    readingTimeMinutes: 4,
    title: 'Buffervat bij een warmtepomp: Inhoud Berekenen & Pendelen Voorkomen',
    seoTitle: 'Buffervat Warmtepomp: Inhoud Berekenen & Pendelgedrag',
    description:
      'Hoe berekent u de inhoud van een buffervat bij een warmtepomp? Ontdek de vuistregels per kW, het verschil tussen serieel en parallel en voorkom pendelen.',
    date: '2026-09-02',
    excerpt:
      'Ontdek hoe u de minimale inhoud van een buffervat berekent, het verschil tussen serieel en parallel geschakelde buffervaten, en hoe u pendelgedrag van de compressor voorkomt.',
    tags: ['buffervat', 'warmtepomp', 'pendelgedrag', 'berekening', 'installatietechniek'],
    keyPoints: [
      'Inhoud berekenen: 10-20 l/kW voor modulerende en 30-50 l/kW voor aan/uit warmtepompen',
      'Voorkom pendelgedrag en verminder mechanische slijtage aan de compressor',
      'Verschil tussen seriele volumevergroting en parallelle hydraulische ontkoppeling',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoe bereken je de inhoud van een buffervat voor een warmtepomp?', answer: 'Vermenigvuldig het thermisch vermogen van de warmtepomp met de vuistregel (10-20 l/kW voor modulerend, 30-50 l/kW voor aan/uit) en trek daar het al aanwezige cv-watervolume vanaf.' },
      { question: 'Wat is het voordeel van een parallel geschakeld buffervat?', answer: 'Een parallel buffervat dient als hydraulische ontkoppeling. Dit waarborgt de minimale volumestroom voor de warmtepomp, zelfs wanneer naregelingen of thermostaatkranen de afgiftezijde dichtsturen.' },
      { question: 'Waarom helpt een buffervat bij de defrost-cyclus?', answer: 'Tijdens het ontdooien onttrekt een lucht/water-warmtepomp warmte aan het cv-water. Een buffervat levert deze energie direct zonder dat het interieur merkbaar afkoelt.' },
    ],
  },
  {
    slug: 'buffervat-warmtepomp-inhoud-berekenen-pendelgedrag',
    readingTimeMinutes: 4,
    title: 'Buffervat bij een warmtepomp: inhoud berekenen en pendelgedrag voorkomen',
    seoTitle: 'Buffervat Warmtepomp: Inhoud Berekenen & Pendelgedrag',
    description:
      'Hoe berekent u de inhoud van een buffervat bij een warmtepomp? Ontdek vuistregels (10-20 l/kW), voorkom pendelgedrag en onderbouw de offerte helder.',
    date: '2026-09-02',
    excerpt:
      'Een juist gedimensioneerd buffervat voorkomt pendelgedrag, beschermt de compressor en borgt het seizoensrendement van een warmtepomp. Ontdek vuistregels voor de inhoudsberekening en hydraulische inpassing.',
    tags: ['buffervat', 'warmtepomp', 'pendelgedrag', 'ISSO 72', 'hydraulische inpassing'],
    keyPoints: [
      'Voorkom pendelgedrag en verleng de levensduur van de warmtepompcompressor',
      'Vuistregel buffervat parallel: 10 tot 20 liter per kW geïnstalleerd vermogen',
      'Borg het minimale waterbedrijfsvolume en de benodigde ontdooi-energie',
      'Onderbouw de meerwaarde van een buffervat transparant in de offerte',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoeveel liter buffervat per kW warmtepomp is nodig?', answer: 'Voor een parallel geschakeld buffervat geldt als gangbare vuistregel 10 tot 20 liter inhoud per kW geïnstalleerd warmtepompvermogen.' },
      { question: 'Wat is de minimale compressor-run-time van een warmtepomp?', answer: 'Om onnodige slijtage te voorkomen en een goede olieretour te garanderen, wordt in het ontwerp gestreefd naar een minimale ononderbroken compressor-run-time van 10 tot 15 minuten per start.' },
      { question: 'Wat is het verschil tussen een serieel en parallel geschakeld buffervat?', answer: 'Een serieel geschakeld buffervat verhoogt uitsluitend het totale waterinhoudsvolume van het systeem, terwijl een parallel geschakeld buffervat dient als hydraulische scheiding tussen de primaire en secundaire volumestroom.' },
    ],
  },
  {
    slug: 'buffervat-berekenen-8-kw-warmtepomp',
    readingTimeMinutes: 3,
    title: 'Buffervat Berekenen voor een 8 kW Warmtepomp: Inhoud en Vuistregels',
    seoTitle: 'Buffervat Warmtepomp 8 kW Berekenen: Inhoud & Regels',
    description:
      'Hoe bereken je de inhoud van een buffervat voor een 8 kW warmtepomp? Ontdek vuistregels, volumeberekeningen en wanneer een buffervat noodzakelijk is.',
    date: '2026-09-02',
    excerpt:
      'Het juiste volume van een buffervat voorkomt pendelen en storingen tijdens de ontdooicyclus van een warmtepomp. Ontdek hoe je de benodigde inhoud voor 8 kW vermogen berekent.',
    tags: ['Warmtepomp', 'Buffervat', 'Installatietechniek', 'Duurzaam Verwarmen', 'Systeemontwerp'],
    keyPoints: [
      'Een 8 kW warmtepomp heeft minimaal 80 tot 120 liter actief circulatievolume nodig voor de ontdooicyclus (10-15 l/kW).',
      'Voor een parallel geschakeld buffervat geldt een vuistregel van 20 tot 30 liter per kW (160 tot 240 liter bij 8 kW).',
      'Een te klein buffervat veroorzaakt pendelen en storingen, terwijl een te groot vat tot hogere stilstandsverliezen leidt.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoeveel liter buffervat is nodig voor een 8 kW warmtepomp?', answer: 'Voor een 8 kW warmtepomp varieert het benodigde volume tussen de 80 en 240 liter, afhankelijk van het type opstelling. Voor de defrost-functie is 80 tot 120 liter (10-15 l/kW) vereist, terwijl een parallel geschakeld vat 160 tot 240 liter (20-30 l/kW) vraagt.' },
      { question: 'Waarom is een buffervat belangrijk bij een warmtepomp?', answer: 'Een buffervat garandeert voldoende waterinhoud en doorstroming in het cv-systeem. Dit voorkomt pendelen (frequent in- en uitschakelen), voorkomt storingen tijdens de ontdooicyclus en beperkt slijtage aan de compressor.' },
      { question: 'Wanneer is een buffervat niet nodig bij een warmtepomp?', answer: 'Een buffervat is niet altijd vereist wanneer de installatie beschikt over voldoende waterinhoud en een gegarandeerde volumestroom, bijvoorbeeld bij een vloerverwarmingssysteem waarvan minimaal één grote zone altijd openstaat.' },
      { question: 'Wat zijn de nadelen van een te groot buffervat?', answer: 'Een te groot buffervat zorgt voor meer stilstandsverliezen door warmteverlies, verlaagt het seizoensrendement (SCOP), brengt hogere aanschafkosten met zich mee en neemt onnodig veel ruimte in beslag.' },
    ],
  },
  {
    slug: 'buffervat-hybride-warmtepomp-vloerverwarming',
    readingTimeMinutes: 3,
    title: 'Buffervat hybride warmtepomp met vloerverwarming: Dimensionering en inhoud',
    seoTitle: 'Buffervat hybride warmtepomp berekenen | Inhoud & advies',
    description:
      'Is een buffervat nodig bij een hybride warmtepomp met vloerverwarming? Lees hoe u de juiste waterinhoud berekent voor seriële en parallelle opstellingen.',
    date: '2026-09-02',
    excerpt:
      'Een hybride warmtepomp en vloerverwarming zijn een prima combinatie, maar zonder de juiste waterinhoud ontstaan pendelproblemen of defrost-storingen. Ontdek hoe u een buffervat correct dimensioneert.',
    tags: ['Hybride warmtepomp', 'Vloerverwarming', 'Buffervat', 'Dimensionering', 'Hydraulisch schema'],
    keyPoints: [
      'Minimale runtime van 10 tot 15 minuten voorkomt schadelijk pendelen van de warmtepomp.',
      'Defrost-cyclus vereist een gegarandeerde waterinhoud van 10 tot 15 liter per kW vermogen.',
      'Serieel buffervat vult het tekort aan open systeeminhoud aan; parallel buffervat ontkoppelt de stromingen.',
      'Zone-naregelingen verminderen het beschikbare volume, waardoor een buffervat noodzakelijk wordt.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Is een buffervat altijd verplicht bij een hybride warmtepomp met vloerverwarming?', answer: 'Nee, een buffervat is niet in elke situatie noodzakelijk, mits er continu voldoende onbelemmerde waterinhoud en doorstroming gegarandeerd is, zoals bij een open zone zonder dichtsturende thermostaatkranen.' },
      { question: 'Hoeveel waterinhoud heeft een lucht-water warmtepomp nodig voor de ontdooicyclus?', answer: 'Tijdens de ontdooicyclus (defrost) is kortstondig een minimale waterinhoud van circa 10 tot 15 liter per kW vermogen nodig om de benodigde verdampingswarmte te leveren.' },
      { question: 'Wat is het verschil tussen een serieel en een parallel aangesloten buffervat?', answer: 'Een serieel vat staat in-line in de retourleiding en vult enkel het ontbrekende watervolume aan. Een parallel vat fungeert als hydraulische scheiding met secundaire pomp en vereist een grotere inhoud (richtwaarde 15 tot 20 liter per kW).' },
      { question: 'Hoe bereken je de waterinhoud van vloerverwarmingsslangen?', answer: 'Vloerverwarmingsslangen van 16x2 mm bevatten circa 0,113 liter water per strekkende meter. Bij een hart-op-hart afstand van 10 cm komt dit neer op ongeveer 1,13 liter water per m² vloeroppervlak.' },
    ],
  },
  {
    slug: 'zakelijke-verrekening-laadstroom-cpo-backoffice',
    readingTimeMinutes: 3,
    title: 'Automatische zakelijke verrekening laadstroom: CPO & backoffice gids',
    seoTitle: 'Zakelijke verrekening laadstroom: CPO-gids',
    description:
      'Adviesgids voor het inrichten van automatische zakelijke verrekening van laadstroom (split-billing) met MID-meters, CPO-koppelingen en...',
    date: '2026-09-03',
    excerpt:
      'Ontdek hoe u zakelijke klanten adviseert over geautomatiseerde laadstroomverrekening (split-billing), inclusief CPO-koppelingen, MID-meters en fiscale spelregels bij dynamische energiecontracten.',
    tags: ['Zakelijk laden', 'Split-billing', 'CPO', 'OCPP', 'Backoffice abonnement', 'MID-meter'],
    keyPoints: [
      'Vergoeding boven de werkelijke stroomkosten wordt door de Belastingdienst aangemerkt als belast loon.',
      'Een MID-gecertificeerde kWh-meter en open protocollen (OCPP/OCPI) zijn noodzakelijk voor een fiscaal goedgekeurde verrekening.',
      'Bij dynamische energiecontracten koppelt het CPO-platform laadsessies op uurniveau aan EPEX Spot-marktprijzen.',
      'Hardware-agnostische CPO-platforms zorgen voor optimale flexibiliteit binnen een gemengd zakelijk wagenpark.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Waarom is een MID-gecertificeerde meter verplicht bij zakelijke verrekening van laadstroom?', answer: 'Een MID-gecertificeerde kWh-meter waarborgt de nauwkeurigheid van de meting. Dit is een vereiste van de Belastingdienst om te bewijzen dat uitsluitend de werkelijk verbruikte elektriciteit onbelast wordt vergoed.' },
      { question: 'Hoe werkt geautomatiseerde verrekening (split-billing) bij een dynamisch energiecontract?', answer: 'Bij een dynamisch contract koppelt het CPO-platform de laadsessie-data op tijds- of uurniveau rechtstreeks aan de op dat moment geldende EPEX Spot-marktprijzen. Hierdoor wordt de werkelijke stroomprijs per uur exact berekend en vergoed.' },
      { question: 'Welke rol spelen OCPP en OCPI bij automatische laadstroomverrekening?', answer: 'OCPP (zoals 1.6J of 2.0.1) zorgt voor de communicatie tussen de laadpaal en het CPO-beheerplatform. OCPI maakt gegevensuitwisseling en automatische verrekening (roaming) mogelijk tussen de CPO en de Mobility Service Provider (MSP).' },
      { question: 'Wat is het fiscale risico van een vast fictief kWh-tarief?', answer: 'Als het vaste fictieve tarief hoger ligt dan de werkelijke energiekosten van de werknemer, merkt de Belastingdienst de bovenmatige vergoeding aan als belast loon.' },
    ],
  },
  {
    slug: 'seer-scop-waarde-airco-verbruik-berekenen',
    readingTimeMinutes: 3,
    title: 'SEER- en SCOP-waarde van een airco: Jaarlijks verbruik berekenen',
    seoTitle: 'SEER en SCOP airco: Jaarlijks verbruik berekenen',
    description:
      'Hoe bereken je het jaarlijkse stroomverbruik van een airco of warmtepomp met SEER en SCOP volgens NEN-EN 14825? Ontdek de formules en rekenvoorbeelden.',
    date: '2026-09-04',
    excerpt:
      'Met seizoensrendementen SEER en SCOP berekent u als installateur het verwachte stroomverbruik van een airco of lucht-lucht warmtepomp in kWh realistisch onderbouwd door.',
    tags: ['SEER', 'SCOP', 'Airco verbruik', 'Warmtepomp', 'NEN-EN 14825', 'Stroomverbruik'],
    keyPoints: [
      'SEER en SCOP berekenen het gemiddelde seizoensrendement over een heel jaar inclusief deellast.',
      'NEN-EN 14825 hanteert 350 vollasturen voor koelen en 1400 vollasturen voor verwarmen.',
      'Formule koelverbruik: (Pdesignc × 350 vollasturen) / SEER = jaarverbruik in kWh.',
      'Formule verwarmingsverbruik: (Pdesignh × 1400 vollasturen) / SCOP = jaarverbruik in kWh.',
      'Praktijkverbruik varieert door isolatie, temperatuurinstelling, buitentemperatuur en inverter-dimensionering.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het verschil tussen COP/EER en SCOP/SEER?', answer: 'COP en EER tonen het rendement op één specifiek testpunt bij nominale vollast. SCOP en SEER berekenen het gemiddelde seizoensrendement over een heel jaar, waarbij deellast, opstartverliezen en temperatuurschommelingen zijn meegenomen.' },
      { question: 'Met hoeveel vollasturen wordt gerekend volgens NEN-EN 14825?', answer: 'Voor de gemiddelde Europese klimaatzone hanteert NEN-EN 14825 exact 350 vollasturen per jaar voor koelen en 1400 vollasturen per jaar voor verwarmen.' },
      { question: 'Hoe bereken je het jaarlijkse elektriciteitsverbruik voor koelen?', answer: 'Vermenigvuldig de ontwerplast koelen (Pdesignc in kW) met 350 vollasturen en deel de uitkomst door de SEER-waarde. Bijvoorbeeld: (3,5 kW × 350) / 8,5 = 144,12 kWh per jaar.' },
      { question: 'Welke factoren beïnvloeden het werkelijke praktijkverbruik van een airco?', answer: 'Het praktijkverbruik wordt beïnvloed door de isolatiegraad van de woning, het gebruiksgedrag en de gewenste binnentemperatuur, het verloop van de buitentemperatuur en de toepassing van invertertechnologie in combinatie met de juiste dimensionering.' },
    ],
  },
  {
    slug: 'single-split-vs-multi-split-airco',
    readingTimeMinutes: 4,
    title: 'Single-split of Multi-split Airco Kiezen: Technisch Advies',
    seoTitle: 'Single-split vs Multi-split Airco: Keuze & SEER',
    description:
      'Vergelijk single-split en multi-split airco\'s op deellastrendement (SEER), geluidseisen (BBL) en leidinglengte. Lees het technisch advies voor...',
    date: '2026-09-11',
    excerpt:
      'Kiest u voor meerdere single-split airco\'s of één multi-split buitenunit? Lees de technische onderbouwing op basis van koellast, SEER bij deellast en BBL-geluidsnormen.',
    tags: ['airconditioning', 'single-split', 'multi-split', 'SEER', 'koellast'],
    keyPoints: [
      'Koellast berekenen via vuistregel 30-50 W/m³ of exacte NEN/ISSO-normen',
      'Gelijktijdigheidsfactor tot 120%-130% toepasbaar bij multi-split systemen',
      'Single-split presteert vaak gunstiger in deellast bij wisselend gebruik per ruimte',
      'BBL stelt geluidseisen van max. 45 dB(A) overdag en 40 dB(A) \'s nachts op de perceelgrens',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het verschil in deellastrendement tussen single-split en multi-split airco\'s?', answer: 'Een single-split unit heeft een eigen inverter-buitenunit met een lage minimale modulatiegrens en draait bij een lichte koelvraag erg efficiënt. Een zwaardere multi-split buitenunit moet bij koeling van slechts één kleine zone snel pendelen (aan/uit-gedrag), wat het deellastrendement (SEER) kan verlagen.' },
      { question: 'Welke geluidseisen gelden er voor airco-buitenunits volgens het BBL?', answer: 'Volgens het Besluit bouwwerken leefomgeving (BBL) mag een buitenunit op de perceelgrens of gevel van buren maximaal 45 dB(A) overdag en maximaal 40 dB(A) \'s nachts (23:00–07:00 uur) produceren.' },
      { question: 'Hoe werkt de gelijktijdigheidsfactor bij een multi-split airco?', answer: 'Omdat de maximale koellast van verschillende ruimtes (zoals een woonkamer overdag en slaapkamers \'s nachts) niet gelijktijdig optreedt, kan de som van de binnencapaciteiten 120% tot 130% van het nominale vermogen van de buitenunit bedragen.' },
      { question: 'Wanneer is een single-split opstelling energiezuiniger dan een multi-split?', answer: 'Wanneer ruimtes voornamelijk los van elkaar of incidenteel gekoeld worden, zoals overdag enkel de woonkamer en \'s nachts enkel een slaapkamer, behalen losse single-split units een beter seizoensrendement.' },
    ],
  },
  {
    slug: 'kabelberekening-laadpaal-spanningsverlies-lange-afstand',
    readingTimeMinutes: 4,
    title: 'Kabelberekening voor laadpalen bij lange afstanden: onderbouw het spanningsverlies in uw offerte',
    seoTitle: 'Kabelberekening laadpaal: spanningsverlies berekenen',
    description:
      'Hoe bereken je het spanningsverlies bij laadpalen op lange afstanden volgens NEN 1010? Bekijk de formules, kabeldiameters en offerte-onderbouwing.',
    date: '2026-09-15',
    excerpt:
      'Een laadpaal op lange afstand aansluiten vereist de juiste kabelberekening om spanningsverlies en storingen te voorkomen. Ontdek de NEN 1010-normen, formules en adviezen per afstand.',
    tags: ['Kabelberekening', 'Laadpalen', 'Spanningsverlies', 'NEN 1010', 'EV Infrastructuur'],
    keyPoints: [
      'Volgens NEN 1010 geldt een maximaal spanningsverlies van 5%, maar fabrikanten adviseren 2% tot 3%.',
      'Voor 11 kW op 60 tot 75 meter is 6 mm² koper aanbevolen om laadstoringen te voorkomen.',
      'Formules voor 1-fase en 3-fase houden rekening met stroomsterkte, kabellengte, geleidbaarheid en aderdoorsnede.',
      'Onderbouw meerkosten in de offerte op basis van laadzekerheid, beveiliging en energiebesparing.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoeveel spanningsverlies is maximaal toegestaan bij een laadpaal?', answer: 'Volgens NEN 1010 bepaling 525 geldt een maximale spanningsval van 5% tussen de meterkast en de lader. Veel fabrikanten zoals Alfen en Zaptec adviseren echter een strengere grens van 2% tot 3% om communicatiestoringen en uitval te voorkomen.' },
      { question: 'Welke kabeldiameter is nodig voor 11 kW laadpalen bij afstanden tot 75 meter?', answer: 'Bij een afstand van 60 tot 75 meter voor een 11 kW (16A) laadpaal is een kabeldiameter van 6 mm² geadviseerd. Bij 2,5 mm² loopt de spanningsval op naar 3,2% tot 3,7%, wat tot storingen kan leiden.' },
      { question: 'Welke formule gebruikt u voor het berekenen van het 3-fase spanningsverlies?', answer: 'Voor 3-fase wisselstroom (400V) gebruikt u ΔU = (√3 × I × L × cos(φ)) / (γ × A). Hierin is I de stroomsterkte, L de enkele kabellengte, cos(φ) de vermogensfactor, γ de geleidbaarheid (koper = 56) en A de aderdoorsnede in mm².' },
      { question: 'Hoe onderbouwt u een dikkere kabel aan een klant in de offerte?', answer: 'Verwijs naar de laadzekerheid (geen afgebroken laadsessies), naleving van de NEN 1010 normen (veilige uitschakeling bij kortsluitstroom) en het beperken van onnodig energieverlies door warmteontwikkeling.' },
    ],
  },
  {
    slug: 'nta-8800-energie-index-rekenmethodiek',
    readingTimeMinutes: 3,
    title: 'NTA 8800 en Energie-Index: Wat betekent deze rekenmethodiek voor uw verduurzamingsadvies?',
    seoTitle: 'NTA 8800 & Energie-Index: BENG Rekenmethodiek',
    description:
      'Hoe werkt de NTA 8800-rekenmethodiek t.o.v. de oude Energie-Index? Ontdek de impact van BENG 1, 2, 3 en TOjuli op uw verduurzamingsadvies.',
    date: '2026-09-22',
    excerpt:
      'Sinds 1 januari 2021 bepaalt de NTA 8800-rekenmethodiek de energieprestatie van gebouwen in kWh/m².jaar. Ontdek hoe BENG 2 het energielabel en verduurzamingsadvies stuurt.',
    tags: ['NTA 8800', 'Energie-Index', 'BENG', 'Energielabel', 'Verduurzamingsadvies'],
    keyPoints: [
      'NTA 8800 drukt de energieprestatie uit in fysische eenheden (kWh/m².jaar) i.p.v. een dimensieloze Energie-Index.',
      'BENG 2 (primair fossiel energiegebruik) is de enige bepalende factor voor het definitieve energielabel.',
      'Gebouwschil (BENG 1) en installatietechniek (BENG 2) zijn in de NTA 8800 strikt gescheiden.',
      'EP-W/EP-U-diploma en BRL 9500-certificering zijn verplicht voor het opstellen en registreren van NTA 8800-labels.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het verschil tussen de oude Energie-Index en de NTA 8800?', answer: 'De oude Energie-Index werkte met een dimensieloos getal, terwijl de NTA 8800 de energieprestatie van een gebouw uitdrukt in kWh/m².jaar volgens BENG-indicatoren.' },
      { question: 'Welke BENG-indicator bepaalt het uiteindelijke energielabel?', answer: 'Het energielabel (van A+++++ tot G) wordt uitsluitend bepaald door de BENG 2-score, die het primaire fossiele energiegebruik in kWh/m².jaar meet.' },
      { question: 'Hebben zonnepanelen invloed op de BENG 1-score?', answer: 'Nee, zonnepanelen verlagen de BENG 2-score en verhogen het BENG 3-percentage, maar hebben geen enkele invloed op de BENG 1-score van de gebouwschil.' },
      { question: 'Welke certificeringen zijn vereist om een NTA 8800 energielabel te registreren?', answer: 'Adviseurs moeten beschikken over een EP-W (woningen) of EP-U (utiliteit) vakbekwaamheidsdiploma en werkzaam zijn onder een BRL 9500-certificering.' },
    ],
  },
  {
    slug: 'sg-ready-en-eebus-bij-warmtepompen-slimme-netsturing',
    readingTimeMinutes: 3,
    title: 'SG Ready en EEBUS bij warmtepompen: slimme netsturing in uw advies',
    seoTitle: 'SG Ready en EEBUS bij warmtepompen | Slimme Netsturing',
    description:
      'Ontdek hoe SG Ready en EEBUS slimme netsturing en energiemanagement bij warmtepompen mogelijk maken. Adviseer klanten optimaal over HEMS en netcongestie.',
    date: '2026-10-01',
    excerpt:
      'Met een SG Ready en EEBUS warmtepomp biedt u een concrete oplossing voor slimme netsturing, netcongestie en geavanceerd energiemanagement via een HEMS.',
    tags: ['SG Ready', 'EEBUS', 'Warmtepompen', 'HEMS', 'Slimme netsturing', 'Netcongestie'],
    keyPoints: [
      'SG Ready gebruikt twee binaire contacten voor vier specifieke bedrijfstoestanden.',
      'EEBUS is een open IP-protocol dat gedetailleerde twee-richtingsdatacommunicatie mogelijk maakt.',
      'Slimme sturing via een HEMS voorkomt netcongestie en optimaliseert eigenverbruik van zonne-energie.',
      'Warmtepompen boven 5 kW thermisch vermogen vragen vaak een 3-fase aansluiting voor fasebalans.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is het SG Ready-label bij warmtepompen?', answer: 'Het SG Ready-label geeft aan dat een warmtepomp via twee digitale potentiaalvrije contacten kan reageren op net- of PV-signalen om het energieverbruik slim af te stemmen op het aanbod.' },
      { question: 'Wat is het verschil tussen SG Ready en EEBUS?', answer: 'SG Ready werkt op basis van twee binaire contacten met 4 vastgestelde bedrijfstoestanden. EEBUS is een open IP-protocol op basis van NEN-EN 50631 dat gedetailleerde twee-richtingsdatacommunicatie over vermogen, verbruik en planning uitwisselt met een HEMS.' },
      { question: 'Welke vier bedrijfstoestanden kent SG Ready?', answer: '1. Sperrzeit (maximaal 2 uur pauze bij piekbelasting), 2. Standaardbedrijf, 3. Inschakeladvies (extra warmte/water opslaan bij zonne-overschot of lage tarieven), en 4. Definitief inschakelcommando (geforceerd opwarmen tot maximumtemperatuur).' },
      { question: 'Hoe helpt een HEMS bij het voorkomen van netcongestie?', answer: 'Een HEMS stuurt de warmtepomp automatisch aan op basis van stroomopwek en dynamische energietarieven, en voorkomt overbelasting van de hoofdaansluiting via dynamische load balancing.' },
    ],
  },
  {
    slug: 'faillissement-zonnepanelenfabrikant-garantierisico',
    readingTimeMinutes: 3,
    title: 'Faillissement zonnepanelenfabrikant: Garantierisico\'s voor installateurs',
    seoTitle: 'Faillissement fabrikant zonnepanelen: Garantierisico',
    description:
      'Wat gebeurt er bij een faillissement van een zonnepanelenfabrikant? Lees hoe wettelijke aansprakelijkheid en garanties werken voor installateurs.',
    date: '2026-10-06',
    excerpt:
      'Wanneer een zonnepanelenfabrikant failliet gaat, vervalt de fabrieksgarantie in veel gevallen direct — maar de wettelijke aansprakelijkheid van de installateur blijft bestaan. Ontdek hoe u uw installatiebedrijf beschermt.',
    tags: ['zonnepanelen', 'garantie', 'faillissement', 'installateurs', 'wetgeving'],
    keyPoints: [
      'Wettelijke aansprakelijkheid van de installateur blijft bestaan bij faillissement van de fabrikant.',
      'Commerciële fabrieksgarantie vervalt doorgaans, tenzij deze extern herverzekerd is.',
      'Installateurs zijn wettelijk niet verplicht de fabrieksgarantie over te nemen, wel te zorgen voor een deugdelijk product.',
      'Herverzekerde garanties en duidelijke offertevoorwaarden beperken het financiële risico.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat gebeurt er met de fabrieksgarantie als een zonnepanelenfabrikant failliet gaat?', answer: 'In veel gevallen vervalt de commerciële fabrieksgarantie direct bij een faillissement, tenzij deze extern is herverzekerd of ondergebracht in een onafhankelijke entiteit.' },
      { question: 'Blijft de installateur aansprakelijk na het faillissement van de producent?', answer: 'Ja, op grond van het Burgerlijk Wetboek (conformiteitsvereiste) blijft de installateur tegenover de consument aansprakelijk voor het leveren van een deugdelijk product, ongeacht het voortbestaan van de fabrikant.' },
      { question: 'Is een installateur verplicht om de fabrieksgarantie over te nemen bij insolventie?', answer: 'Nee, de installateur is wettelijk niet gehouden om de specifieke fabrieksgarantie over te nemen. Wel blijft de installateur aansprakelijk voor kosten van herstel of vervanging als het product binnen de verwachte levensduur niet aan de overeenkomst voldoet.' },
      { question: 'Hoe bieden herverzekerde garanties bescherming bij merkfaillissementen?', answer: 'Herverzekerde garanties en garantiefondsen borgen garantieclaims via een onafhankelijke verzekerings- of borgstellingsstructuur. Bij een faillissement van de producent blijft de garantie via deze externe entiteit gedekt.' },
    ],
  },
  {
    slug: 'isde-subsidie-airco-verwarming-rvo-regels',
    readingTimeMinutes: 3,
    title: 'ISDE-subsidie en airco als verwarming: RVO-regels uitgelegd',
    seoTitle: 'ISDE-subsidie airco als verwarming: RVO regels',
    description:
      'Komen airco\'s in aanmerking voor ISDE-subsidie? Lees de RVO-regels voor lucht-luchtwarmtepompen en voorkom misverstanden in uw offertetraject.',
    date: '2026-10-08',
    excerpt:
      'Krijgt uw klant ISDE-subsidie voor een airco als verwarming? Ontdek de RVO-regels voor lucht-luchtwarmtepompen en onderbouw uw advies op feitelijke gronden.',
    tags: ['ISDE-subsidie', 'Airco verwarming', 'RVO', 'Lucht-luchtwarmtepomp', 'EIA'],
    keyPoints: [
      'Lucht-luchtwarmtepompen (airco\'s) zijn voor particulieren uitgesloten van ISDE-subsidie.',
      'Alleen watergedragen warmtepompen en warmtepompboilers op de RVO-meldcodelijst zijn subsidiabel.',
      'ISDE-aanvragen moeten binnen 24 maanden na installatie door een erkend bedrijf worden ingediend.',
      'Zakelijke klanten kunnen mogelijk aanspraak maken op de Energie-investeringsaftrek (EIA).',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Krijgt een particulier ISDE-subsidie voor een airco die kan verwarmen?', answer: 'Nee, lucht-luchtwarmtepompen (zoals airconditioners met een verwarmingsfunctie) zijn voor particuliere woningeigenaren uitgesloten van ISDE-subsidie.' },
      { question: 'Welke warmtepompen komen wel in aanmerking voor ISDE-subsidie?', answer: 'Watergedragen warmtepompen (gekoppeld aan cv-water of een watergedragen distributiesysteem) en warmtepompboilers (voor warm tapwater) komen in aanmerking, mits ze op de RVO-meldcodelijst staan.' },
      { question: 'Kunnen zakelijke klanten wel fiscaal voordeel krijgen voor een airco?', answer: 'Ja, zakelijke aanvragers kunnen onder specifieke voorwaarden gebruikmaken van de Energie-investeringsaftrek (EIA) voor lucht-luchtwarmtepompen bij zakelijk vastgoed.' },
      { question: 'Wat moet er verplicht op de installatiefactuur staan voor de ISDE-aanvraag?', answer: 'Op de factuur moeten het merk, het precieze type, de RVO-meldcode, de installatiedatum en het installatieadres vermeld staan.' },
    ],
  },
  {
    slug: 'fase-ongelijkheid-scheefbelasting-voorkomen-3-fasen',
    readingTimeMinutes: 4,
    title: 'Fase-ongelijkheid en scheefbelasting voorkomen: verdeling over 3 fasen',
    seoTitle: 'Scheefbelasting voorkomen: 1-fase op 3 fasen',
    description:
      'Hoe voorkomt u scheefbelasting bij 1-fase omvormers en laadpalen op een 3x25A aansluiting? Lees de normen volgens NEN 1010 en praktische oplossingen.',
    date: '2026-10-11',
    excerpt:
      'Voorkom overbelasting en uitval van uw 3x25A aansluiting door 1-fase omvormers en laadpalen optimaal te verdelen over L1, L2 en L3 met Dynamic Load Balancing.',
    tags: ['scheefbelasting', 'fase-ongelijkheid', '3x25A', 'Dynamic Load Balancing', 'NEN 1010', 'laadpalen', 'omvormers'],
    keyPoints: [
      'Fysisch roteren van 1-fase apparaten over L1, L2 en L3 voorkomt scheefbelasting.',
      'Maximale enkelfasige invoeding volgens Netcode is 16A (3,68 kW).',
      'Dynamic Load Balancing (DLB) meet per fase en voorkomt overbelasting van de hoofdzekering.',
      'Somstromen op de verdelerrail vereisen aandacht voor kabel- en beveiligingsdimensionering.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Wat is de maximale capaciteit voor 1-fase invoeding volgens de Netcode?', answer: 'Volgens de Netcode Elektriciteit geldt voor 1-fase invoeding door zonnepanelen een maximum van 16 Ampère (circa 3,68 kW / kVA) per fase op kleinverbruikaansluitingen.' },
      { question: 'Hoe voorkomt u overbelasting bij een 3x25A aansluiting met 1-fase apparaten?', answer: 'Overbelasting voorkomt u door grote 1-fase vermogens fysiek te roteren over L1, L2 en L3, gecombineerd met actieve sturing via Dynamic Load Balancing (DLB).' },
      { question: 'Wat zijn de risico\'s van langdurige scheefbelasting?', answer: 'Langdurige scheefbelasting leidt tot een hoge nulstroom, onnodige opwarming van schakelapparatuur, het uitschakelen van hoofdzekeringen en risico op overbelasting door somstromen.' },
      { question: 'Wanneer moet er overgestapt worden op een 3-fase omvormer?', answer: 'Zodra het vermogen van een zonnepaneelinstallatie de 3,68 kW (16A) overstijgt, dient een overstap gemaakt te worden naar een 3-fase omvormer om fase-onbalans te vermijden.' },
    ],
  },
  {
    slug: 'verplichte-registratie-laadpalen-warmtepompen',
    readingTimeMinutes: 2,
    title: 'Verplichte registratie van laadpalen en warmtepompen op komst',
    seoTitle: 'Verplichte registratie laadpaal en warmtepomp op komst',
    description:
      'Netbeheer Nederland pleit voor verplichte registratie van laadpalen en warmtepompen. Ontdek wat dit betekent voor huiseigenaren en installateurs.',
    date: '2026-10-13',
    excerpt:
      'Netbeheer Nederland roept op tot een wettelijk verplichte registratie van laadpalen en warmtepompen tot 55 kW om netoverbelasting gericht te voorkomen.',
    tags: ['Nieuws', 'netbeheer', 'laadpalen', 'warmtepompen', 'netoverbelasting', 'registratie'],
    keyPoints: [
      'Netbeheer Nederland pleit voor verplichte registratie van laadpalen en warmtepompen tot 55 kW.',
      'Aansturing via slimme meters helpt wijkstroomstoringen en netoverbelasting te voorkomen.',
      'Mijnaansluiting.nl en energieleveren.nl blijven de centrale portalen voor aanvragen en meldingen.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Waarom willen netbeheerders een verplichte registratie?', answer: 'Netbeheerders hebben momenteel onvoldoende inzicht in locaties en vermogens van laadpalen en warmtepompen op adresniveau. Registratie helpt overbelasting van het stroomnet te voorkomen door gericht sturen op afstand.' },
      { question: 'Wie is verantwoordelijk voor het aanmelden van apparatuur?', answer: 'De juridische verantwoordelijkheid ligt bij de aansluithouder of huiseigenaar. In de praktijk verzorgt de installateur vaak de technische melding bij de oplevering.' },
      { question: 'Waar meld je aanwezige zonnepanelen of thuisbatterijen aan?', answer: 'Zonnepanelen en thuisbatterijen meld je aan via energieleveren.nl. Het aanvragen of verzwaren van een netaansluiting verloopt via Mijnaansluiting.nl.' },
    ],
  },
  {
    slug: 'peak-shaving-zakelijke-laadpalen-ems',
    readingTimeMinutes: 2,
    title: 'Peak shaving bij zakelijke laadpalen en grootverbruik',
    seoTitle: 'Peak shaving voor zakelijke laadpalen en EMS',
    description:
      'Voorkom piekboetes op de zakelijke grootverbruikaansluiting met peak shaving. Ontdek hoe EMS, laadpalen en opslag netcongestie oplossen.',
    date: '2026-10-15',
    excerpt:
      'Een zakelijke klant met een grootverbruikaansluiting betaalt flink extra door één enkel piekkwartier. Met peak shaving voorkom je vermogenspieken met EMS en batterij-opslag.',
    tags: ['Peak shaving', 'EMS', 'Laadpalen', 'Grootverbruik', 'Netcongestie'],
    keyPoints: [
      'Peak shaving voorkomt overschrijdingsboetes op grootverbruikaansluitingen',
      'EMS stuurt laadpalen, zonnepanelen en batterijen aan via Modbus en OCPP',
      'Fail-safe (safe state) voorkomt doorgeslagen zekeringen bij netwerkuitval',
      'Fiscale stimulering mogelijk via MIA en VAMIL',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Wat is peak shaving bij zakelijke laadpalen?', answer: 'Peak shaving is het opvangen van pieken in het stroomverbruik met slimme sturing en batterij-opslag. Hiermee voorkom je overschrijding van het gecontracteerd vermogen en hoge netboetes.' },
      { question: 'Wat gebeurt er als de netwerkverbinding of het EMS uitvalt?', answer: 'Bij een storing schakelen de laadpalen via een fail-safe automatisch terug naar een ingesteld minimaal vermogen. Dit voorkomt dat hoofdzekeringen doorslaan of contractgrenzen worden overschreden.' },
      { question: 'Zijn er fiscale subsidies voor slimme laadsteuring en EMS?', answer: 'Ja, investeringen in een energiemanagementsysteem (EMS), laadinfrastructuur en bijbehorende apparatuur komen vaak in aanmerking voor MIA en VAMIL.' },
    ],
  },
  {
    slug: 'airco-slimme-aansturing-thermische-batterij',
    readingTimeMinutes: 2,
    title: 'Slimme airco-aansturing benut woning als thermische batterij',
    seoTitle: 'Airco als thermische batterij: slim verwarmen met zon',
    description:
      'Benut de beton- en steenmassa van je woning als thermische warmtebatterij met slimme airco-aansturing, zonnestroom en dynamische energietarieven.',
    date: '2026-10-20',
    excerpt:
      'Door slimme aansturing van je airco kun je de massa van muren en vloeren inzetten als thermische warmtebatterij. Zo bespaar je op energiekosten met zonnestroom.',
    tags: ['Nieuws', 'airco', 'thermische batterij', 'zonnepanelen', 'energiebesparing', 'dynamische tarieven'],
    keyPoints: [
      'Slimme airco-aansturing via EMS benut muren en vloeren als thermische batterij',
      'Jaarlijkse besparing van circa 275 euro bij dynamische energietarieven',
      'Voorverwarmen geeft 20 procent extra energieverlies, maar is voordelig bij grote tariefverschillen',
      'Eenvoudige aansturing via infrarood en de P1-poort van de slimme meter',
    ],
    category: 'Airco',
    faq: [
      { question: 'Hoe werkt het inzetten van een woning als thermische batterij?', answer: 'Een Energiemanagementsysteem (EMS) stuurt je airco overdag aan met overtollige zonnestroom om muren en vloeren op te warmen. Deze opgeslagen warmte komt in de avonduren geleidelijk weer vrij.' },
      { question: 'Hoeveel kun je besparen met slimme airco-aansturing?', answer: 'Voor een gemiddelde tussenwoning met airco, zonnepanelen en een dynamisch stroomtarief bedraagt de berekende besparing circa 275 euro per jaar.' },
      { question: 'Is het voorverwarmen van muren en vloeren altijd rendabel?', answer: 'Nee, voorverwarmen veroorzaakt gemiddeld 20 procent extra energieverlies. Het levert alleen financieel voordeel op als het prijsverschil tussen middag- en avondtarieven groot genoeg is.' },
    ],
  },
  {
    slug: 'offerte-hybride-warmtepomp-opvolgen',
    readingTimeMinutes: 2,
    title: 'Offerte opvolgen voor hybride warmtepomp: zo versnel je de beslissing',
    seoTitle: 'Offerte hybride warmtepomp opvolgen: zo doe je dat',
    description:
      'Ontdek hoe je als installateur het opvolgproces van warmtepomp-offertes stroomlijnt. Neem technische bezwaren over isolatie en subsidie proactief weg.',
    date: '2026-10-22',
    excerpt:
      'Een offerte voor een hybride warmtepomp blijft vaak weken liggen. Door je opvolgproces strak in te richten en technische drempels proactief weg te nemen, verkort je de beslissingstijd van de klant direct.',
    tags: ['Warmtepompen', 'Offerte opvolging', 'ISDE-subsidie', 'Netverzwaring', 'CRM'],
    keyPoints: [
      'Neem binnen enkele dagen contact op om isolatie en terugverdientijd te bespreken.',
      'Gebruik CRM-automatisering voor termijnen rond MijnAansluiting.nl en ISDE-subsidie.',
      'Neem NEN 1010-normen en Dynamic Load Balancing proactief op in het advies.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wanneer neem je het beste contact op na een offerte?', answer: 'Neem binnen enkele dagen na verzending contact op met de klant. Zo kun je vragen over isolatie, de terugverdientijd en de netverzwaring direct beantwoorden.' },
      { question: 'Waarom twijfelen klanten over een hybride warmtepomp?', answer: 'Twijfels ontstaan meestal door onzekerheid over de isolatiegraad, de totale investering en de doorlooptijd van een eventuele netverzwaring.' },
      { question: 'Hoe helpt CRM-software bij het opvolgen van offertes?', answer: 'CRM-software ondersteunt het proces met automatische herinneringen voor opvolgmomenten, de ISDE-subsidietermijn van 24 maanden en aanvragen via MijnAansluiting.nl.' },
    ],
  },
  {
    slug: 'consumentenbond-voorstel-nieuwe-zonnestroomsubsidie',
    readingTimeMinutes: 2,
    title: 'Consumentenbond stelt nieuwe zonnestroomsubsidie van 10 cent voor',
    seoTitle: 'Consumentenbond wil nieuwe subsidie zonnepanelen',
    description:
      'De Consumentenbond stelt een subsidie van 10 cent per kWh voor om het verdwijnen van de salderingsregeling na 2027 op te vangen. Lees wat dit betekent.',
    date: '2026-10-27',
    excerpt:
      'De Consumentenbond wil een nieuwe zonnestroomsubsidie van 10 eurocent per teruggeleverde kWh voor 15 jaar om de afschaffing van de salderingsregeling op te vangen.',
    tags: ['Nieuws', 'Zonnepanelen', 'Salderingsregeling', 'Subsidie', 'Consumentenbond', 'Terugleverkosten'],
    keyPoints: [
      'Consumentenbond stelt een subsidie van 10 cent per kWh voor gedurende 15 jaar (max. 3.000 kWh/jaar).',
      'De wettelijke salderingsregeling voor zonnepanelen stopt definitief op 1 januari 2027.',
      'Met de nieuwe subsidie kan de gemiddelde terugverdientijd dalen van 25 naar ongeveer 9 jaar.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Wat houdt het subsidievoorstel van de Consumentenbond in?', answer: 'De Consumentenbond stelt een subsidie van 10 eurocent per kWh teruggeleverde stroom voor gedurende 15 jaar, met een maximum van 3.000 kWh per jaar.' },
      { question: 'Wanneer stopt de salderingsregeling precies?', answer: 'De wettelijke salderingsregeling voor zonnepanelen stopt definitief op 1 januari 2027. Vanaf dan mag opgewekte stroom niet meer verrekend worden met afgenomen stroom.' },
      { question: 'Wat betekent deze subsidie voor de terugverdientijd van zonnepanelen?', answer: 'Volgens berekeningen van Bureau Berenschot kan de gemiddelde terugverdientijd met dit subsidievoorstel dalen van 25 jaar naar circa 9 jaar.' },
    ],
  },
  {
    slug: 'warmtepomp-onderhoud-stroomverbruik-rendement',
    readingTimeMinutes: 2,
    title: 'Warmtepomp onderhoud: voorkom tot 20% extra stroomverbruik',
    seoTitle: 'Warmtepomp onderhoud: voorkom 20% extra stroomverbruik',
    description:
      'Een vervuilde warmtepomp verbruikt tot 20% meer stroom. Lees hoe regelmatig onderhoud de SCOP behoudt en de energierekening laag houdt.',
    date: '2026-10-29',
    excerpt:
      'Een vervuilde warmtepomp kan tot 20% meer stroom verbruiken. Regelmatig onderhoud voorkomt dit rendementsverlies en houdt de energierekening laag.',
    tags: ['warmtepomp onderhoud', 'SCOP warmtepomp', 'stroomverbruik warmtepomp', 'F-gassenverordening'],
    keyPoints: [
      'Vervuiling kan het stroomverbruik van een warmtepomp met 10% tot 20% verhogen',
      'Slecht onderhoud verlaagt de Seizoensgebonden Prestatiecoëfficiënt (SCOP)',
      'Professioneel onderhoud is elke 1 tot 2 jaar nodig, filterreiniging 1 tot 2 keer per jaar',
      'Lekcontrole is wettelijk verplicht vanaf 5 ton CO2-equivalent (10 ton bij hermetische systemen)',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoe vaak heeft een warmtepomp onderhoud nodig?', answer: 'Een warmtepomp heeft doorgaans eens per 1 tot 2 jaar een professionele onderhoudsbeurt nodig. Filters moeten minimaal 1 tot 2 keer per jaar gereinigd of vervangen worden.' },
      { question: 'Hoeveel meer stroom verbruikt een vervuilde warmtepomp?', answer: 'Achterstallig onderhoud en vervuilde onderdelen kunnen het stroomverbruik met 10% tot 20% verhogen door een verminderde SCOP en doordraaiende compressor.' },
      { question: 'Is een lekcontrole voor een warmtepomp wettelijk verplicht?', answer: 'Ja, volgens de Europese F-gassenverordening geldt een periodieke lekcontrole bij koudemiddelvullingen vanaf 5 ton CO2-equivalent, of vanaf 10 ton bij hermetisch gesloten systemen.' },
    ],
  },
  {
    slug: 'omvormer-begrenzen-overspanning-253v',
    readingTimeMinutes: 2,
    title: 'Omvormer begrenzen bij overspanning: voorkomen van 253V-uitval',
    seoTitle: 'Omvormer begrenzen bij 253V overspanning',
    description:
      'Lees hoe je uitschakeling van je omvormer door 253V overspanning voorkomt met statisch of dynamisch begrenzen en juiste kabeldimensionering.',
    date: '2026-11-05',
    excerpt:
      'Bij een netspanning boven 253V schakelt een omvormer automatisch uit. Ontdek hoe kabeldimensionering, statisch aftoppen en dynamisch begrenzen uitval door overspanning voorkomen.',
    tags: ['omvormer', 'zonnepanelen', 'netcongestie', 'overspanning', '253V'],
    keyPoints: [
      'NEN-EN 50549-1 verplicht omvormer-uitschakeling bij meer dan 253V op het net.',
      'Juiste kabeldimensionering volgens NEN 1010 voorkomt lokale spanningsstijging.',
      'Statisch en dynamisch begrenzen voorkomen dat de zonne-installatie volledig uitvalt.',
      'Het opbrengstverlies bij statisch aftoppen op 70% bedraagt slechts 2% tot 5% per jaar.',
    ],
    category: 'Zonnepanelen',
    faq: [
      { question: 'Waarom schakelt de omvormer uit bij 253 Volt?', answer: 'Volgens de NEN-EN 50549-1 norm schakelt een omvormer bij 253V (110% van 230V) automatisch uit om overbelasting van het elektriciteitsnet te voorkomen.' },
      { question: 'Wat is het verschil tussen statisch aftoppen en dynamisch begrenzen?', answer: 'Statisch aftoppen stelt een vast maximaal AC-vermogen in, terwijl dynamisch begrenzen het vermogen continu in realtime aanpast aan de actuele netspanning of energievraag.' },
      { question: 'Hoeveel opbrengstverlies geeft het aftoppen van een omvormer?', answer: 'Het statisch aftoppen op 70% van het piekvermogen leidt in Nederland tot een beperkt opbrengstverlies van gemiddeld 2% tot 5% per jaar.' },
    ],
  },
  {
    slug: 'warmtepomp-slim-aanstuurbaar-2028-nta-8171',
    readingTimeMinutes: 2,
    title: 'Warmtepomp verplicht slim aanstuurbaar vanaf 2028',
    seoTitle: 'Warmtepomp slim aanstuurbaar vanaf 2028: de regels',
    description:
      'Nieuwe warmtepompen moeten vanaf 2028 slim aanstuurbaar zijn via NTA 8171. Ontdek wat de Slimme Warmtepompen-deal betekent voor consumenten en…',
    date: '2026-11-10',
    excerpt:
      'Vanaf 2028 worden nieuw geproduceerde warmtepompen standaard technisch slim aanstuurbaar volgens de NTA 8171-standaard om netoverbelasting te voorkomen.',
    tags: ['Nieuws', 'warmtepomp', 'slimme sturing', 'NTA 8171', 'energietransitie', 'netbeheer'],
    keyPoints: [
      'Nieuwe warmtepompen vanaf 2028 standaard slim aanstuurbaar volgens NTA 8171',
      'Aansturing vindt plaats binnen de door de gebruiker ingestelde comfortgrenzen',
      'Geen automatische verplichting voor reeds geïnstalleerde warmtepompen',
      'Warmtepompen met vermogen boven 5 kW vereisen vaak een 3-fase aansluiting',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Zijn bestaande warmtepompen ook verplicht slim aanstuurbaar?', answer: 'Nee, de afspraak geldt alleen voor nieuw geproduceerde toestellen vanaf 2028. Sommige bestaande warmtepompen kunnen eventueel via een software-update achteraf geschikt worden gemaakt.' },
      { question: 'Bepaalt de netbeheerder straks de temperatuur in huis?', answer: 'Nee, de automatische sturing vindt altijd plaats binnen de comfortgrenzen die je zelf vooraf instelt. Je behoudt dus altijd de controle over je wooncomfort.' },
      { question: 'Wat is de NTA 8171-standaard?', answer: 'NTA 8171 is de technische afspraak waarin de eisen en communicatieprotocollen zijn vastgelegd voor het slim aansturen van warmtepompen.' },
    ],
  },
  {
    slug: 'geluid-warmtepomp-erfgrens-berekenen',
    readingTimeMinutes: 3,
    title: 'Geluidsnormen en berekening voor warmtepompen op de erfgrens',
    seoTitle: 'Warmtepomp geluid op de erfgrens: normen en berekening',
    description:
      'Hoeveel geluid mag een warmtepomp maken op de erfgrens? Lees alles over de Bbl-normen van 40 dB(A) en de berekening van geluidsdruk.',
    date: '2026-11-12',
    excerpt:
      '\'s Nachts mag een warmtepomp op de erfgrens maximaal 40 dB(A) geluidsdruk veroorzaken. Ontdek hoe je de geluidsbelasting berekent met afstand en reflecties.',
    tags: ['warmtepomp', 'geluidsnormen', 'erfgrens', 'Bbl', 'geluidsberekening'],
    keyPoints: [
      'Maximale geluidsbelasting \'s nachts is 40 dB(A) op de erfgrens conform het Bbl.',
      'Overdag tussen 07:00 en 23:00 uur geldt een grens van maximaal 45 dB(A).',
      'Elk reflecterend hard vlak (richtfactor Q) verhoogt de geluidsdruk met circa 3 dB(A).',
      'Gemeenten eisen een onderbouwing via de officiële Rekentool Geluid Warmtepompen of NEN 5077.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Hoeveel dB(A) mag een warmtepomp \'s nachts maken op de erfgrens?', answer: '\'s Nachts geldt volgens het Besluit bouwwerken leefomgeving (Bbl) een maximale geluidsbelasting van 40 dB(A) op de erfgrens. Overdag tussen 07:00 en 23:00 uur ligt deze grens op 45 dB(A).' },
      { question: 'Hoe bereken je de geluidsdruk van een warmtepomp?', answer: 'Je berekent het geluidsdrukniveau met de formule Lp = Lw + 10 * log10(Q / (4 * pi * r^2)) - demping. Hierbij houd je rekening met de afstand, richtfactor Q en het invoegverlies van de omkasting.' },
      { question: 'Welke documentatie accepteert de gemeente voor geluidseisen?', answer: 'Gemeenten accepteren een uitvoer van de officiële Rekentool Geluid Warmtepompen van de Rijksoverheid of een akoestisch rapport conform NEN 5077.' },
    ],
  },
  {
    slug: 'nctv-cyberrisicos-thuisbatterijen-omvormers',
    readingTimeMinutes: 2,
    title: 'NCTV waarschuwt voor cyberrisico\'s bij thuisbatterijen en omvormers',
    seoTitle: 'NCTV waarschuwt voor cyberrisico\'s bij thuisbatterijen',
    description:
      'De NCTV waarschuwt voor cyberaanvallen op thuisbatterijen en omvormers. Lees wat de risico\'s zijn voor het stroomnet en hoe je je installatie…',
    date: '2026-11-17',
    excerpt:
      'De NCTV en RDI waarschuwen dat gecoördineerde cyberaanvallen op thuisbatterijen en omvormers netinstabiliteit kunnen veroorzaken. Wat betekent dit voor de beveiliging van je installatie?',
    tags: ['Nieuws', 'thuisbatterij', 'omvormers', 'cybersecurity', 'NCTV', 'netinstabiliteit'],
    keyPoints: [
      'Gecoördineerde hacks op thuisbatterijen kunnen tot 3 GW aan vermogen laten wegvallen.',
      'Beveiligingsrisico\'s bedreigen de netfrequentie buiten de veilige marge van 49,99 tot 50,01 Hz.',
      'Nieuwe EU-wetgeving zoals RED 3.3 en de Cyber Resilience Act (CRA) stelt scherpere beveiligingseisen.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Waarom vormen thuisbatterijen en omvormers een cyberrisico?', answer: 'Thuisbatterijen en omvormers vallen onder \'high-power IoT\' en zijn vaak gekoppeld aan cloudplatforms. Bij een gecoördineerde hack kan een groot vermogen ineens wegvallen of inschakelen, wat het stroomnet ontregelt.' },
      { question: 'Welke Europese wetgeving geldt er voor de cyberveiligheid van omvormers?', answer: 'Sinds 1 augustus 2025 stelt de RED 3.3-richtlijn eisen aan draadloze omvormers. Daarnaast geldt onder de Cyber Resilience Act (CRA) vanaf september 2026 een meldplicht voor kwetsbaarheden, gevolgd door CE-eisen in december 2027.' },
      { question: 'Hoe beveiligt u een thuisbatterij tegen hacks?', answer: 'Schakel automatische firmware-updates in, vervang fabriekswachtwoorden door sterke, unieke wachtwoorden en sluit de installatie aan op een gescheiden netwerk zoals een gastnetwerk.' },
    ],
  },
  {
    slug: 'airco-draaien-op-zonnepanelen-eigen-verbruik-verhogen',
    readingTimeMinutes: 2,
    title: 'Airco laten draaien op zonnepanelen: verhoog je eigen verbruik',
    seoTitle: 'Airco op zonnepanelen: verhoog je eigen verbruik',
    description:
      'Ontdek hoe een airco op zonnestroom je directe eigen verbruik verhoogt naar 50% tot 70% op zonnige zomerdagen en terugleverkosten helpt voorkomen.',
    date: '2026-11-19',
    excerpt:
      'Door een airco te laten draaien op het piekmoment van je zonnepanelen, stijgt het directe eigen verbruik van zonnestroom fors naar 50% tot 70% op zonnige zomerdagen.',
    tags: ['airco', 'zonnepanelen', 'eigen verbruik', 'salderingsregeling'],
    keyPoints: [
      'Het eigen verbruik van zonnestroom stijgt van gemiddeld 30% naar 50% tot 70% door koelen met een airco op zonnige dagen.',
      'Zonnepanelen dekken 50% tot meer dan 80% van de totale koellast direct af.',
      'Na het afschaffen van de salderingsregeling in 2027 voorkomt direct eigen verbruik terugleverheffingen en netkosten.',
    ],
    category: 'Airco',
    faq: [
      { question: 'Hoeveel van de koellast van een airco dekken zonnepanelen direct?', answer: 'Op zonnige zomerdagen kunnen zonnepanelen 50% tot meer dan 80% van de totale koellast van een inverter-airco direct afdekken.' },
      { question: 'Hoeveel stijgt het eigen verbruik van zonnestroom met een airco?', answer: 'Het directe eigen verbruik van zonnestroom stijgt van gemiddeld 30% naar 50% tot 70% op zonnige zomerdagen.' },
      { question: 'Hoe schakelt een airco automatisch in bij een zonne-overschot?', answer: 'Een Energy Management Systeem (EMS) of slimme omvormer stuurt de airco aan via protocollen zoals Modbus, droge contacten of fabrieks-API\'s.' },
    ],
  },
  {
    slug: 'dynamisch-netbewust-publiek-laden-dnpl',
    readingTimeMinutes: 2,
    title: 'Dynamisch netbewust publiek laden gestart in Midden-Nederland',
    seoTitle: 'Dynamisch netbewust laden (DNPL) uitgelegd',
    description:
      'Alles over Dynamisch Netbewust Publiek Laden (DNPL) in Utrecht, Gelderland en Flevoland. Ontdek de invloed op laadtijden en oplossingen voor thuis.',
    date: '2026-11-24',
    excerpt:
      'Sinds 12 november 2026 passen netbeheerders het laadvermogen van openbare laadpalen aan tijdens piekmomenten. Wat betekent DNPL voor jouw elektrische auto?',
    tags: ['Nieuws', 'DNPL', 'Laadpalen', 'Smart Charging', 'Netcongestie', 'Elektrisch rijden'],
    keyPoints: [
      'Netbeheerders knijpen openbare laders tijdens piekuren om overbelasting van het stroomnet te voorkomen.',
      'Beperkingen gelden tussen 06.00-11.00 uur en 15.00-22.00 uur in Utrecht, Gelderland en Flevoland.',
      'Gebruikers kunnen de vermogensbeperking handmatig overschrijven via een opt-out in de laad-app.',
      'Een thuislaadpaal met dynamische load balancing biedt volledige laadzekerheid op eigen terrein.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Wat is Dynamisch Netbewust Publiek Laden (DNPL)?', answer: 'DNPL is het tijdelijk verlagen of pauzeren van het laadvermogen bij openbare laadpalen tijdens piekmomenten van netdrukte. Zodra de piek voorbij is, laadt de paal automatisch weer op normaal vermogen.' },
      { question: 'Wanneer worden openbare laadpalen geknepen?', answer: 'Vermogensbeperkingen vinden plaats binnen twee vaste tijdvakken: tussen 06.00 en 11.00 uur (ochtendpiek) en tussen 15.00 en 22.00 uur (avondpiek).' },
      { question: 'Kan ik een beperkte laadsessie overschrijven?', answer: 'Ja, bij de meeste deelnemende laadpalen kun je de vermogensbeperking handmatig overschrijven via een opt-out functie in je laad-app.' },
    ],
  },
  {
    slug: 'calculatiefouten-voorkomen-duurzame-installaties',
    readingTimeMinutes: 3,
    title: 'Calculatiefouten voorkomen bij duurzame installatieprojecten',
    seoTitle: 'Calculatiefouten voorkomen bij verduurzamingsprojecten',
    description:
      'Voorkom kostbare calculatiefouten bij zonnepanelen, warmtepompen en laadpalen. Lees tips over kabeldimensionering, NEN-normen en subsidie-eisen.',
    date: '2026-11-26',
    excerpt:
      'Een vergeten kabel of een te dunne AC-kabel kost direct marge. Ontdek hoe je calculatiefouten bij zonnepanelen, laadpalen en warmtepompen voorkomt.',
    tags: ['calculatie', 'laadpalen', 'zonnepanelen', 'warmtepompen', 'NEN 1010'],
    keyPoints: [
      'Voorkom faalkosten door Load Balancing-componenten en P1-kabels vooraf mee te rekenen.',
      'Houd rekening met NEN 1010 voor kabeldimensionering en voorkom spanningsval of omvormeruitval bij 253V.',
      'Borg NEN-EN 12831 warmteverliesberekeningen en RVO-meldcodes voor behoud van de winstmarge en subsidie.',
    ],
    category: 'Kennisbank',
    faq: [
      { question: 'Hoe voorkom je spanningsval bij lange kabeltrajecten?', answer: 'Door bij afstanden vanaf 35 tot 40 meter te kiezen voor grotere kabeldiameters zoals 4 mm² of 6 mm², voorkom je spanningsverlies en laadstoringen volgens NEN 1010.' },
      { question: 'Mag een installateur materiaalprijzen achteraf doorberekenen?', answer: 'Volgens de ACM mag dit alleen als er vooraf een uitdrukkelijke en transparante nacalculatieclausule in de voorwaarden is opgenomen.' },
      { question: 'Waarom is een exacte RVO-meldcode belangrijk bij warmtepomp-offertes?', answer: 'De RVO eist dat de meldcode op de offerte exact overeenkomt met de fysiek geleverde warmtepomp. Bij een afwijking wordt de subsidieaanvraag afgewezen.' },
    ],
  },
  {
    slug: 'geen-dubbele-energiebelasting-thuisbatterij-2027',
    readingTimeMinutes: 2,
    title: 'Geen dubbele energiebelasting op thuisbatterijen vanaf 2027',
    seoTitle: 'Dubbele belasting thuisbatterij vervalt in 2027',
    description:
      'Energieleveranciers kunnen vanaf 1 januari 2027 dubbele energiebelasting bij thuisbatterijen voorkomen. Ontdek wat dit betekent voor de terugverdientijd.',
    date: '2026-12-08',
    excerpt:
      'Vanaf 1 januari 2027 kunnen energieleveranciers dubbele energiebelasting bij thuisbatterijen voorkomen. Dit besluit beschermt het rendement en de terugverdientijd van thuisaccu\'s.',
    tags: ['Nieuws', 'thuisbatterij', 'energiebelasting', 'salderingsregeling 2027', 'dynamisch contract', 'energie-opslag'],
    keyPoints: [
      'Geen dubbele heffing van energiebelasting op teruggeleverde batterijstroom vanaf 1 januari 2027.',
      'Verrekening vindt plaats via een slimme meter en een goedgekeurd administratief rekenmodel.',
      'Vrijstelling geldt uitsluitend voor teruglevering aan het net; eigen verbruik blijft normaal belast.',
      'Energieleveranciers zijn niet verplicht de regeling direct per 1 januari 2027 door te voeren.',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Wanneer vervalt de dubbele energiebelasting voor thuisbatterijen?', answer: 'Vanaf 1 januari 2027 kunnen energieleveranciers via een goedgekeurde rekenmethode voorkomen dat er dubbele energiebelasting wordt geheven op opgeslagen stroom.' },
      { question: 'Geldt de belastingvrijstelling ook voor eigen stroomverbruik?', answer: 'Nee, de vrijstelling geldt alleen voor ingekochte stroom die in de thuisbatterij wordt opgeslagen en later weer op het net wordt teruggeleverd. Zelf verbruikte stroom blijft belast.' },
      { question: 'Is elke energieleverancier verplicht dit per 2027 toe te passen?', answer: 'Nee, energieleveranciers zijn niet verplicht om de reken- en meetmethode direct per 1 januari 2027 in te voeren. Zij kunnen dit ook later implementeren.' },
    ],
  },
  {
    slug: 'warmtepomp-plat-dak-geluidseisen-trillingsdemping',
    readingTimeMinutes: 2,
    title: 'Warmtepomp op een plat dak: geluidseisen en trillingsdemping',
    seoTitle: 'Warmtepomp op plat dak: geluidseisen & trillingsdemping',
    description:
      'Ontdek hoe je voldoet aan de BBL-geluidseisen van 40 dB(A) bij een warmtepomp op een plat dak via trillingsdemping, betonplaten en flexibele leidingen.',
    date: '2026-12-10',
    excerpt:
      'Sinds het BBL geldt een strikte geluidsnorm van maximaal 40 dB(A) \'s nachts. Ontdek hoe je trillingen en het klankbordeffect op een plat dak voorkomt.',
    tags: ['Warmtepomp', 'Geluidseisen', 'Trillingsdemping', 'BBL', 'Plat dak'],
    keyPoints: [
      'Nachtnorm van maximaal 40 dB(A) geluid op de perceelsgrens op grond van het BBL',
      'Voorkom klankbordeffecten op houten daken met massa, veerelementen en polyurethaan-dempers',
      'Ontkoppel leidingwerk met flexibele compensatoren en rubberen inlagen',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Wat zijn de wettelijke geluidseisen voor een warmtepomp op een plat dak?', answer: 'Volgens het Besluit bouwwerken leefomgeving (BBL) mag een buiten opgestelde warmtepomp \'s nachts (23:00-07:00) maximaal 40 dB(A) geluid veroorzaken op de perceelsgrens of bij ramen van buren. Overdag geldt een maximale grens van 45 dB(A).' },
      { question: 'Hoe voorkom je een klankbordeffect bij een warmtepomp op een houten plat dak?', answer: 'Plaats stalen veerelementen of polyurethaan-dempers in plaats van standaard rubberen balken, en voeg extra massa toe met een zware betonplaat op dempingsmatten.' },
      { question: 'Hoe ontkoppel je het leidingwerk van een warmtepomp trillingsvrij?', answer: 'Monteer direct achter de buiteneenheid flexibele leidingen of RVS-compensatoren. Gebruik bij dak- en muurdoorvoeren leidingbeugels met een rubberen inlaag en monteer leidingen contactvrij met isolatie.' },
    ],
  },
  {
    slug: 'hybride-warmtepomp-aansluiten-op-bestaande-cv-ketel',
    readingTimeMinutes: 3,
    title: 'Hybride warmtepomp op bestaande cv-ketel aansluiten: waar let je op?',
    seoTitle: 'Hybride warmtepomp op bestaande cv-ketel aansluiten?',
    description:
      'Kun je een hybride warmtepomp aansluiten op een bestaande cv-ketel? Ontdek de voorwaarden, risico\'s bij ketels ouder dan 10 jaar en installatietips.',
    date: '2026-12-17',
    excerpt:
      'Een hybride warmtepomp op een bestaande cv-ketel aansluiten kan mits de ketel in goede staat is en jonger dan 10 tot 12 jaar. Lees hier alle aandachtspunten en risico\'s.',
    tags: ['hybride warmtepomp', 'cv-ketel', 'installatie', 'verwarming'],
    keyPoints: [
      'Aansluiten op een bestaande cv-ketel kan als deze technisch goed functioneert en jonger is dan 10-12 jaar.',
      'Oudere cv-ketels verhogen het risico op storingen, rendementsverlies en extra installatiekosten achteraf.',
      'Het grondig doorspoelen van het cv-circuit voorkomt schade aan de warmtepomp door magnetiet en vuil.',
    ],
    category: 'Warmtepompen',
    faq: [
      { question: 'Kan een hybride warmtepomp op elke bestaande cv-ketel?', answer: 'Nee, de cv-ketel moet technisch in goede staat zijn en bij voorkeur een HR107-ketel betreffen die niet ouder is dan 10 tot 12 jaar.' },
      { question: 'Waarom een oude cv-ketel vervangen bij aanschaf van een hybride warmtepomp?', answer: 'Het voorkomt dubbele installatiekosten achteraf en beschermt de nieuwe warmtepomp tegen vuilschade uit het oude cv-circuit.' },
      { question: 'Wat gebeurt er als een oude cv-ketel uitvalt bij een hybride systeem?', answer: 'De warmtepomp blijft het huis grotendeels verwarmen, maar je zit zonder warm tapwater en mist bijverwarming bij extreme kou.' },
    ],
  },
  {
    slug: 'rendement-airco-bij-vorst',
    readingTimeMinutes: 2,
    title: 'Rendement van een airco bij vorst: zo presteert de COP',
    seoTitle: 'Airco verwarmen bij vorst: rendement en COP',
    description:
      'Ontdek hoe het rendement en de COP van een inverter-airco veranderen bij vorst, hoe de ontdooicyclus werkt en hoe je energie bespaart.',
    date: '2026-12-24',
    excerpt:
      'Bij +7°C levert een inverter-airco 4 tot 5 kWh warmte per kWh stroom. Zakt het kwik onder het vriespunt, dan verandert de COP en vraagt de ontdooicyclus extra energie.',
    tags: ['airco verwarmen', 'COP rendement', 'ontdooicyclus', 'lucht-lucht warmtepomp', 'energiebesparing'],
    keyPoints: [
      'Bij +7°C behalen inverter-airco\'s een COP van 4,0 tot 5,0, wat bij lichte vorst zakt naar 2,5 tot 3,0.',
      'Zelfs bij -15°C blijft een COP van 1,5 tot 2,0 behouden, wat twee keer zo efficiënt is als een elektrische radiatorkachel.',
      'De ontdooicyclus (defrost) treedt op bij -5°C tot +5°C bij hoge luchtvochtigheid en zorgt voor een kortstondige stroompiek.',
      'Beperk nachtverlaging tot maximaal 1 à 2°C om een inefficiënte opwarmfase te voorkomen.',
    ],
    category: 'Airco',
    faq: [
      { question: 'Wat is de COP van een airco bij vorst?', answer: 'Bij buitentemperaturen van 0°C tot -7°C zakt de COP van een inverter-airco naar gemiddeld 2,5 tot 3,0. Bij extreme vrieskou van -15°C blijft een COP van circa 1,5 tot 2,0 behouden.' },
      { question: 'Waarom verbruikt een airco extra stroom tijdens de ontdooicyclus?', answer: 'Bij temperaturen rond het vriespunt vriest luchtvochtigheid vast op de buitenunit. De airco keert zijn werking tijdelijk om om het ijs te smelten, wat zorgt voor een kortstondig hoger piekverbruik.' },
      { question: 'Hoeveel nachtverlaging wordt aangeraden bij een verwarmende airco?', answer: 'Het is raadzaam om de nachtverlaging te beperken tot maximaal 1 à 2°C. Een afgekoelde ruimte opwarmen kost bij vrieskou relatief veel energie en leidt tot een inefficiënte piek in het verbruik.' },
    ],
  },
  {
    slug: 'netbeheerders-zetten-slimme-apparaten-in-tegen-netcongestie',
    readingTimeMinutes: 2,
    title: 'Netbeheerders zetten 16.000 slimme apparaten in tegen netcongestie',
    seoTitle: 'Netbeheerders sturen slimme apparaten aan tegen netcongestie',
    description:
      'Netbeheerders sturen 16.000 thuisbatterijen, warmtepompen en laadpalen slim aan tegen netcongestie. Ontdek wat dit betekent voor jouw vergoeding.',
    date: '2026-12-29',
    excerpt:
      'Netbeheerders en energieleveranciers zetten geautomatiseerd slimme thuisbatterijen, laadpalen en warmtepompen in om de piekbelasting op het stroomnet op te vangen.',
    tags: ['Nieuws', 'Netcongestie', 'Thuisbatterij', 'Warmtepomp', 'Laadpaal', 'HEMS', 'Energienet'],
    keyPoints: [
      '16.000 slimme apparaten leverden 86 MW flexibel vermogen tijdens de avondpiek.',
      'Samenwerking tussen netbeheerders (o.a. Liander, Stedin, TenneT) en energieleveranciers via GOPACS en EDSN.',
      'Huiseigenaren kunnen een vergoeding ontvangen van 60 tot 120 euro per kW per jaar via de leverancier.',
      'Apparatuur dient voorbereid te zijn op aansturing via een Home Energy Management System (HEMS).',
    ],
    category: 'Thuisbatterijen',
    faq: [
      { question: 'Hoeveel vergoeding kun je krijgen voor het ontlasten van het stroomnet?', answer: 'Netbeheerders vergoeden marktpartijen 60 tot 120 euro per kilowatt per jaar. Het precieze bedrag dat je als huiseigenaar ontvangt, verschilt per energieleverancier.' },
      { question: 'Welke apparaten kunnen worden ingezet tegen netcongestie?', answer: 'Slimme thuisbatterijen, laadpalen en warmtepompen die geschikt zijn voor externe aansturing en gekoppeld kunnen worden aan een HEMS.' },
      { question: 'Merk je iets van de geautomatiseerde sturing in huis?', answer: 'Nee, tijdens piekmomenten draaien warmtepompen en laadpalen tijdelijk op een lager vermogen met behoud van comfort, terwijl batterijen stroom terugleveren.' },
    ],
  },
  {
    slug: 'vaste-kabel-of-socket-laadpaal',
    readingTimeMinutes: 3,
    title: 'Vaste kabel of socket laadpaal: wat is de beste keuze thuis?',
    seoTitle: 'Vaste kabel of socket laadpaal: wat is beter?',
    description:
      'Twijfel je tussen een vaste kabel of socket laadpaal? Vergelijk gebruiksgemak, slijtage, flexibiliteit en installatie-eisen voor thuis laden.',
    date: '2026-12-31',
    excerpt:
      'Kies je bij een laadpaal thuis voor het comfort van een vaste kabel of voor de flexibiliteit en nette gevel van een socket laadpaal? Ontdek de belangrijkste verschillen.',
    tags: ['Laadpalen', 'Vaste kabel', 'Socket laadpaal', 'Type 2 stekker', 'Dynamic Load Balancing'],
    keyPoints: [
      'Een vaste kabel biedt maximaal dagelijks gemak, maar is gevoeliger voor weersinvloeden en UV-straling.',
      'Met een socket laadpaal kun je zowel Type 1 als Type 2 voertuigen laden door een losse kabel te gebruiken.',
      'Losse laadkabels kunnen via moderne laders (zoals Easee, Zaptec en Wallbox) digitaal worden vergrendeld tegen diefstal.',
      'Dynamic Load Balancing en de juiste kabeldiameter zijn essentieel om overbelasting en spanningsverlies te voorkomen.',
    ],
    category: 'Laadpalen',
    faq: [
      { question: 'Wat is het voordeel van een laadpaal met vaste kabel?', answer: 'Een vaste kabel biedt direct laadgemak omdat je niet telkens een losse kabel uit de auto hoeft te halen. Je kunt meteen inpluggen bij aankomst.' },
      { question: 'Wanneer kies je beter voor een socket laadpaal?', answer: 'Een socket laadpaal is de beste keuze als je een strakke gevel wilt zonder opgerolde kabel en flexibiliteit wenst om ook Type 1 auto\'s of vervangende kabels te gebruiken.' },
      { question: 'Kan een losse laadkabel uit een socket laadpaal gestolen worden?', answer: 'Nee, de meeste moderne socket laadpalen bieden een functie via de app waarmee je de losse laadkabel permanent in de socket kunt vergrendelen.' },
    ],
  },
];
