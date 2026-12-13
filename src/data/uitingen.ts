// De collectie. Eén regel per uiting: hieruit worden de collectiepagina
// en de eigen pagina van elke uiting automatisch gemaakt.

export type Sector = 'overheid' | 'zorg' | 'welzijn';
export type Soort = 'Poster' | 'Flyer' | 'Brief';
export type Icoon =
  | 'bak' | 'huis' | 'melding' | 'agenda' | 'tas' | 'pil'
  | 'prik' | 'geld' | 'praat' | 'hart' | 'mensen';

export interface Uiting {
  slug: string;
  naam: string;            // naam in de collectie
  sector: Sector;
  soort: Soort;
  nieuw?: boolean;
  pakket?: boolean;        // ook als themapakket (poster + flyer + brief)
  omschrijving: string;
  kop: string;             // de grote tekst op de uiting
  regels: string[];        // lijstje of stappen
  icoon?: Icoon;
  achtergrond?: 'limoen' | 'wit' | 'zwart';
  aanhef?: string;         // alleen bij brieven
  kern?: string;           // alleen bij brieven: de belangrijkste zin
}

export const SECTOREN: Record<Sector, string> = {
  overheid: 'Overheid',
  zorg: 'Zorg',
  welzijn: 'Welzijn',
};

export const PRIJS = { uiting: 95, pakket: 225, eigenTekst: 35 };

export const uitingen: Uiting[] = [
  // ---------- Overheid ----------
  {
    slug: 'afval-scheiden', naam: 'Afval scheiden', sector: 'overheid', soort: 'Poster', nieuw: true, pakket: true,
    omschrijving: 'Een poster die in één oogopslag laat zien welk afval in welke bak hoort.',
    kop: 'Afval scheiden', regels: ['Groen: groente en fruit', 'Blauw: papier en karton', 'Oranje: plastic en blik'],
    icoon: 'bak', achtergrond: 'limoen',
  },
  {
    slug: 'uw-huurtoeslag', naam: 'Uw huurtoeslag', sector: 'overheid', soort: 'Brief',
    omschrijving: 'Een brief die in gewone woorden uitlegt wat er verandert aan de huurtoeslag.',
    kop: 'Uw huurtoeslag verandert', aanhef: 'Beste meneer De Vries,', kern: 'U krijgt vanaf 1 maart €18 minder per maand.',
    regels: ['Wat verandert er?', 'Wat moet u doen?', 'Heeft u vragen?'],
  },
  {
    slug: 'verhuizen-doorgeven', naam: 'Verhuizen doorgeven', sector: 'overheid', soort: 'Flyer',
    omschrijving: 'Een flyer met de drie stappen om een verhuizing op tijd door te geven.',
    kop: 'Gaat u verhuizen?', regels: ['Geef uw nieuwe adres door', 'Doe dit binnen 5 dagen', 'Kijk op de site of bel ons'],
    icoon: 'huis',
  },
  {
    slug: 'melding-doen', naam: 'Melding doen', sector: 'overheid', soort: 'Poster',
    omschrijving: 'Een poster die bewoners vraagt om kapotte dingen in de buurt te melden.',
    kop: 'Ziet u iets kapot?', regels: ['Een kapotte lamp of stoep?', 'Meld het bij ons.', 'Wij lossen het op.'],
    icoon: 'melding', achtergrond: 'wit',
  },
  {
    slug: 'paspoort-aanvragen', naam: 'Paspoort aanvragen', sector: 'overheid', soort: 'Flyer', nieuw: true,
    omschrijving: 'Een flyer die stap voor stap uitlegt hoe u een nieuw paspoort aanvraagt.',
    kop: 'Nieuw paspoort nodig?', regels: ['Maak een afspraak', 'Neem een pasfoto mee', 'Na 1 week ophalen'],
    icoon: 'agenda',
  },
  {
    slug: 'ophaaldag-verandert', naam: 'Ophaaldag verandert', sector: 'overheid', soort: 'Brief',
    omschrijving: 'Een brief die bewoners laat weten dat de ophaaldag van hun afval verandert.',
    kop: 'Uw ophaaldag verandert', aanhef: 'Beste bewoner,', kern: 'Vanaf 1 april halen we plastic op dinsdag op.',
    regels: ['Wat verandert er?', 'Wat moet u doen?', 'Heeft u vragen?'],
  },

  // ---------- Zorg ----------
  {
    slug: 'uw-afspraak', naam: 'Uw afspraak', sector: 'zorg', soort: 'Brief', nieuw: true,
    omschrijving: 'Een afspraakbrief waarin de datum en tijd meteen opvallen.',
    kop: 'Uw afspraak bij de huisarts', aanhef: 'Beste mevrouw Jansen,', kern: 'Dinsdag 14 januari om 10.00 uur.',
    regels: ['Waar moet u zijn?', 'Wat neemt u mee?', 'Kunt u niet komen?'],
  },
  {
    slug: 'wat-neemt-u-mee', naam: 'Wat neemt u mee?', sector: 'zorg', soort: 'Poster',
    omschrijving: 'Een poster voor de wachtkamer: wat neemt u mee naar uw afspraak?',
    kop: 'Wat neemt u mee?', regels: ['Uw pas of paspoort', 'Uw medicijnen', 'Uw vragen op papier'],
    icoon: 'tas', achtergrond: 'wit',
  },
  {
    slug: 'medicijnen-goed-gebruiken', naam: 'Medicijnen goed gebruiken', sector: 'zorg', soort: 'Flyer',
    omschrijving: 'Een flyer met drie simpele regels om medicijnen goed te gebruiken.',
    kop: 'Medicijnen goed gebruiken', regels: ['Neem ze elke dag', 'Op dezelfde tijd', 'Twijfel? Bel de apotheek'],
    icoon: 'pil',
  },
  {
    slug: 'de-griepprik', naam: 'De griepprik', sector: 'zorg', soort: 'Poster', pakket: true,
    omschrijving: 'Een poster die uitnodigt om de griepprik te halen.',
    kop: 'Haal uw griepprik', regels: ['Gratis vanaf 60 jaar.', 'Het duurt maar even.', 'U krijgt een brief.'],
    icoon: 'prik', achtergrond: 'zwart',
  },
  {
    slug: 'huisarts-of-112', naam: 'Huisarts of 112?', sector: 'zorg', soort: 'Flyer', nieuw: true,
    omschrijving: 'Een flyer die uitlegt wie u belt: de huisarts, de huisartsenpost of 112.',
    kop: 'Wie belt u?', regels: ['Gewone vraag: huisarts', 'Avond of weekend: huisartsenpost', 'Gevaar: 112'],
    icoon: 'melding',
  },
  {
    slug: 'na-uw-operatie', naam: 'Na uw operatie', sector: 'zorg', soort: 'Brief',
    omschrijving: 'Een brief met de belangrijkste afspraken voor thuis na een operatie.',
    kop: 'Na uw operatie', aanhef: 'Beste meneer Bakker,', kern: 'Neem 2 weken rust. Til niets zwaars.',
    regels: ['Wat mag wel?', 'Wat mag niet?', 'Wanneer belt u ons?'],
  },

  // ---------- Welzijn ----------
  {
    slug: 'hulp-bij-geldzaken', naam: 'Hulp bij geldzaken', sector: 'welzijn', soort: 'Flyer', nieuw: true, pakket: true,
    omschrijving: 'Een flyer die drempels wegneemt om hulp te vragen bij geldzorgen.',
    kop: 'Zorgen om geld?', regels: ['Bel of mail ons', 'We maken een afspraak', 'Samen zoeken we een oplossing'],
    icoon: 'geld',
  },
  {
    slug: 'het-taalcafe', naam: 'Het taalcafé', sector: 'welzijn', soort: 'Poster',
    omschrijving: 'Een poster die uitnodigt voor het taalcafé.',
    kop: 'Kom naar het taalcafé', regels: ['Elke woensdag, 14.00 uur', 'Samen Nederlands praten', 'Gratis, met koffie'],
    icoon: 'praat', achtergrond: 'limoen',
  },
  {
    slug: 'vrijwilliger-worden', naam: 'Vrijwilliger worden', sector: 'welzijn', soort: 'Poster',
    omschrijving: 'Een poster die buurtbewoners vraagt om vrijwilliger te worden.',
    kop: 'Help je buren', regels: ['Een uur per week is genoeg.', 'Doe mee als vrijwilliger.'],
    icoon: 'hart', achtergrond: 'zwart',
  },
  {
    slug: 'niet-alleen', naam: 'Niet alleen', sector: 'welzijn', soort: 'Brief',
    omschrijving: 'Een uitnodigende brief voor wie zich alleen voelt.',
    kop: 'Er is altijd iemand', aanhef: 'Beste buurtbewoner,', kern: 'Elke dinsdag om 10.00 uur koffie in het buurthuis.',
    regels: ['Waar is het?', 'Wie komen er?', 'Hoe meldt u zich aan?'],
  },
  {
    slug: 'hulp-bij-formulieren', naam: 'Hulp bij formulieren', sector: 'welzijn', soort: 'Poster',
    omschrijving: 'Een poster voor het spreekuur waar mensen hulp krijgen met formulieren.',
    kop: 'Hulp bij formulieren', regels: ['Elke maandag in de bibliotheek', 'Neem uw post mee', 'Gratis'],
    icoon: 'tas', achtergrond: 'wit',
  },
  {
    slug: 'samen-eten', naam: 'Samen eten', sector: 'welzijn', soort: 'Flyer',
    omschrijving: 'Een flyer die uitnodigt om samen te eten in de buurt.',
    kop: 'Samen eten', regels: ['Elke vrijdag om 17.30 uur', '€3,50 per persoon', 'Aanmelden bij de balie'],
    icoon: 'mensen',
  },
];

export const telWoorden = (u: Uiting) =>
  [u.kop, ...(u.aanhef ? [u.aanhef] : []), ...(u.kern ? [u.kern] : []), ...u.regels]
    .join(' ').split(/\s+/).filter(Boolean).length;
