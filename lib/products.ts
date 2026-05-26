export interface ProductFeature {
  title: string
  description: string
  icon: string
}

export interface ProductData {
  slug: string
  name: string
  price: string
  tagline: string
  heroImage: string
  descriptionTitle: string
  descriptionText: string
  descriptionImage: string
  features: ProductFeature[]
  gallery: string[]
  seoTitle: string
  seoDescription: string
}

export const products: Record<string, ProductData> = {
  verandas: {
    slug: 'verandas',
    name: "Veranda's",
    price: 'Vanaf €1.179',
    tagline: 'Uw buitenruimte, het hele jaar door beschermd',
    heroImage:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Een veranda voor elk seizoen',
    descriptionText:
      'Met een veranda van AH/Systems geniet u het hele jaar door van uw tuin — beschermd tegen regen, wind en felle zon. Onze veranda\'s worden volledig op maat gemaakt en naadloos geïntegreerd met uw woning. Van klassiek aluminium tot moderne glazen dakoverstekken: wij maken uw droomveranda werkelijkheid.\n\nElke veranda wordt vakkundig gemonteerd door ons ervaren team en voldoet aan de hoogste kwaliteitsnormen. De aluminium profielen zijn gepoedercoat in elke gewenste kleur, roestvrij en onderhoudsvriendelijk. Kies uit een groot assortiment dakopties: polycarbonaat, glas of massief panelen.',
    descriptionImage:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Jaarrond buiten',
        description: 'Volledig beschermd tegen zon, regen en wind — ook in de winter',
        icon: '☀️',
      },
      {
        title: 'Op maat gemaakt',
        description: 'Afgestemd op uw woning, elk formaat en elke stijl mogelijk',
        icon: '📐',
      },
      {
        title: '10 jaar garantie',
        description: 'Kwaliteitsgarantie op constructie en materiaal',
        icon: '✓',
      },
      {
        title: 'Snelle plaatsing',
        description: 'Professionele montage in doorgaans 1 tot 2 dagen',
        icon: '⚡',
      },
      {
        title: 'Kleurkeuze',
        description: 'Poedercoating in elke gewenste RAL-kleur',
        icon: '🎨',
      },
      {
        title: 'Onderhoudsvriendelijk',
        description: 'Roestvrij aluminium, nooit schilderen of behandelen',
        icon: '✨',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: "Luxe Veranda's op Maat | AH/Systems",
    seoDescription:
      "Ontdek onze op maat gemaakte veranda's. Beschermd genieten van uw tuin het hele jaar door. Vanaf €1.179 — vraag nu uw vrijblijvende offerte aan.",
  },

  tuinkamer: {
    slug: 'tuinkamer',
    name: 'Tuinkamer',
    price: 'Prijs op aanvraag',
    tagline: 'De ultieme uitbreiding van uw leefruimte',
    heroImage:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Wonen in het groen',
    descriptionText:
      'Een tuinkamer van AH/Systems is meer dan een serre — het is een volwaardige leefruimte die uw huis naadloos verbindt met de tuin. Met vloer-tot-plafond glas, hoogwaardige thermische isolatie en geïntegreerde ventilatie creëert u een lichte, comfortabele ruimte die het hele jaar door aangenaam is.\n\nOnze tuinkamers zijn verkrijgbaar in diverse stijlen: van strak modern tot warm klassiek. Elke tuinkamer wordt op maat ontworpen door onze adviseurs en vakkundig geplaatst door ons eigen montageteam. De aluminium constructie is duurzaam, onderhoudsarm en verkrijgbaar in elke RAL-kleur.',
    descriptionImage:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Volwaardige leefruimte',
        description: 'Gebruik als woonkamer, kantoor, eetkamer of hobbyruimte',
        icon: '🏠',
      },
      {
        title: 'Thermische isolatie',
        description: 'Hoog isolerende beglazing voor optimaal comfort',
        icon: '🌡️',
      },
      {
        title: 'Vloer-tot-plafond glas',
        description: 'Maximale lichtinval en onbelemmerd uitzicht op de tuin',
        icon: '🔆',
      },
      {
        title: 'Maatwerk ontwerp',
        description: 'Persoonlijk advies en ontwerp op maat van uw woning',
        icon: '📐',
      },
      {
        title: 'Geïntegreerde ventilatie',
        description: 'Slim ventilatiesysteem voor aangenaam binnenklimaat',
        icon: '🌬️',
      },
      {
        title: 'Vergunningsvrij',
        description: 'In de meeste gevallen geen bouwvergunning nodig',
        icon: '✓',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Tuinkamer op Maat | AH/Systems',
    seoDescription:
      'Een tuinkamer van AH/Systems is de ultieme verbinding tussen uw woning en tuin. Volledig op maat, met thermisch isolerende beglazing. Vraag vrijblijvend een offerte aan.',
  },

  pergolas: {
    slug: 'pergolas',
    name: "Pergola's",
    price: 'Prijs op aanvraag',
    tagline: 'Architecturale schoonheid voor uw tuin',
    heroImage:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Design en functie in één',
    descriptionText:
      'Een pergola van AH/Systems is het middelpunt van uw tuin: stijlvol, functioneel en duurzaam. Of u nu kiest voor een vaste dakbedekking of een open lattenstructuur — onze pergola\'s zijn een architecturaal statement dat uw buitenruimte verheft.\n\nGemaakt van hoogwaardig aluminium zijn onze pergola\'s bestand tegen alle weersomstandigheden en vereisen ze vrijwel geen onderhoud. Combineer uw pergola met zijwanden, ledverlichting, verwarming of een lamellendak voor de ultieme buitenervaring.',
    descriptionImage:
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Architecturaal design',
        description: 'Strakke lijnen en premium afwerking voor elk tuinstijl',
        icon: '🏛️',
      },
      {
        title: 'Modulair systeem',
        description: 'Eenvoudig uit te breiden met zijwanden, verlichting en verwarming',
        icon: '🔧',
      },
      {
        title: 'Weerbestendig',
        description: 'Aluminium constructie bestand tegen storm, regen en vorst',
        icon: '💪',
      },
      {
        title: 'LED verlichting',
        description: 'Geïntegreerde sfeerverlichting voor avonden buiten',
        icon: '💡',
      },
      {
        title: 'RAL kleurkeuze',
        description: 'Verkrijgbaar in elke gewenste kleur via poedercoating',
        icon: '🎨',
      },
      {
        title: 'Vrijstaand of aangebouwd',
        description: 'Flexibele plaatsingsopties in elke tuin',
        icon: '📍',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: "Aluminium Pergola's op Maat | AH/Systems",
    seoDescription:
      "Ontdek onze stijlvolle aluminium pergola's. Op maat gemaakt, weerbestendig en onderhoudsvriendelijk. Vraag nu uw offerte aan.",
  },

  lamellendaken: {
    slug: 'lamellendaken',
    name: 'Lamellendaken',
    price: 'Prijs op aanvraag',
    tagline: 'Intelligente dakoplossing voor maximale flexibiliteit',
    heroImage:
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Licht en lucht op uw commando',
    descriptionText:
      'Het lamellendak van AH/Systems is de meest geavanceerde dakoplossing voor uw buitenruimte. De draaibare aluminium lamellen laten u in één beweging kiezen tussen volledig open voor zon en frisse lucht, of volledig gesloten voor bescherming tegen regen.\n\nMet geïntegreerde regensensor opent het dak automatisch bij mooi weer en sluit het bij regen. Combineer met LED-verlichting in de lamellen voor een unieke sfeer na zonsondergang. Het systeem is stil, betrouwbaar en vraagt minimaal onderhoud.',
    descriptionImage:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Draaibare lamellen',
        description: 'Instelbaar van 0° tot 90° voor optimale licht- en luchtregulatie',
        icon: '🔄',
      },
      {
        title: 'Automatische sluiting',
        description: 'Geïntegreerde regensensor sluit automatisch bij neerslag',
        icon: '🌧️',
      },
      {
        title: 'LED in lamellen',
        description: 'Sfeervolle verlichting geïntegreerd in het dakprofiel',
        icon: '💡',
      },
      {
        title: 'Motorische bediening',
        description: 'Bedienbaar via afstandsbediening of smartphone-app',
        icon: '📱',
      },
      {
        title: 'Waterafvoer',
        description: 'Intern waterafvoersysteem in de kolommen verwerkt',
        icon: '💧',
      },
      {
        title: 'Stille motor',
        description: 'Fluisterstille aandrijving voor optimaal comfort',
        icon: '🔇',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Lamellendaken op Maat | AH/Systems',
    seoDescription:
      'Motorische lamellendaken met automatische regensensor. Maximale controle over uw buitenruimte. Vraag nu een vrijblijvende offerte aan bij AH/Systems.',
  },

  zonwering: {
    slug: 'zonwering',
    name: 'Zonwering',
    price: 'Prijs op aanvraag',
    tagline: 'Stijlvolle bescherming tegen zon en hitte',
    heroImage:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Koel, comfortabel en stijlvol',
    descriptionText:
      'De zonwering van AH/Systems combineert maximale bescherming met strakke esthetiek. Of u kiest voor een klassieke knikarmscherm, een verticale screen of een pergola-zonwering — wij leveren altijd een oplossing die perfect past bij uw architectuur en levensstijl.\n\nAlle zonweringssystemen zijn verkrijgbaar met motor en eventueel wind- en zonsensor voor automatische bediening. De stoffen zijn UV-bestendig, weerbestendig en verkrijgbaar in tientallen kleuren en patronen.',
    descriptionImage:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'UV-bescherming',
        description: 'Blokkeert tot 95% van schadelijke UV-straling',
        icon: '🌞',
      },
      {
        title: 'Windsensor',
        description: 'Automatische intrekking bij te hoge windsnelheid',
        icon: '💨',
      },
      {
        title: 'Motorische bediening',
        description: 'Bedienbaar via afstandsbediening of domotica',
        icon: '📱',
      },
      {
        title: 'Breed assortiment',
        description: 'Knikarm, cassette, verticaal, screen — voor elke situatie',
        icon: '🎯',
      },
      {
        title: 'Kleurvast doek',
        description: 'Premium stoffen die jaren lang fris en strak blijven',
        icon: '✨',
      },
      {
        title: 'Maatwerk',
        description: 'Op maat voor elke gevel, raam of terras',
        icon: '📐',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Zonwering op Maat | AH/Systems',
    seoDescription:
      'Stijlvolle en functionele zonwering voor uw teras, veranda of gevel. Motorisch en met sensoren. Vraag een vrijblijvende offerte aan bij AH/Systems.',
  },

  binnendeuren: {
    slug: 'binnendeuren',
    name: 'Binnendeuren',
    price: 'Vanaf €875',
    tagline: 'Karakter en kwaliteit voor elk interieur',
    heroImage:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'De details die het verschil maken',
    descriptionText:
      'Een binnendeur is meer dan een doorgang — het is een designelement dat de sfeer van uw interieur bepaalt. AH/Systems levert binnendeuren van topkwaliteit: van strak moderne panelen tot klassieke houten opdeurlijsten, in elke maat en uitvoering.\n\nOnze binnendeuren zijn beschikbaar in aluminium, hout en MDF, met diverse glasopties voor lichtdoorval. Alle deuren worden op maat gemaakt en inclusief hang- en sluitwerk geleverd. Vraag onze adviseur naar de mogelijkheden voor uw renovatie of nieuwbouwproject.',
    descriptionImage:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Maatwerk formaat',
        description: 'Elke gewenste hoogte en breedte, ook voor bijzondere openingen',
        icon: '📐',
      },
      {
        title: 'Materiaalvarianten',
        description: 'Aluminium, massief hout, MDF of combinaties',
        icon: '🪵',
      },
      {
        title: 'Glasopties',
        description: 'Helder, mat, gehard of gelaagd glas naar wens',
        icon: '🔆',
      },
      {
        title: 'Hang & sluitwerk',
        description: 'Complete levering inclusief kwalitatief beslag',
        icon: '🔑',
      },
      {
        title: 'Akoestisch comfort',
        description: 'Geluidsdempende uitvoeringen voor slaapkamers en kantoren',
        icon: '🔇',
      },
      {
        title: 'Brandwerende opties',
        description: 'Gecertificeerde brandwerende deuren op aanvraag',
        icon: '🛡️',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Binnendeuren op Maat | AH/Systems — Vanaf €875',
    seoDescription:
      'Kwalitatieve binnendeuren in aluminium, hout of MDF — op maat voor elk interieur. Inclusief hang- en sluitwerk. Vraag een offerte aan bij AH/Systems.',
  },

  'aluminium-kozijnen': {
    slug: 'aluminium-kozijnen',
    name: 'Aluminium Kozijnen',
    price: 'Vanaf €385',
    tagline: 'Tijdloze stijl, maximale duurzaamheid',
    heroImage:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Energie-efficiënt en onderhoudsvriendelijk',
    descriptionText:
      'Aluminium kozijnen van AH/Systems zijn de perfecte combinatie van esthetiek, duurzaamheid en energie-efficiëntie. In tegenstelling tot houten kozijnen vragen aluminium varianten nauwelijks onderhoud en behouden ze hun uitstraling decennia lang.\n\nDankzij thermische onderbreking voldoen onze kozijnen ruimschoots aan de moderne isolatie-eisen (Rc ≥ 3,5). Combineer met HR++ of triple glas voor maximale energiebesparing. Leverbaar in elk RAL-kleur, in poeder- of natlakcoating.',
    descriptionImage:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Thermische isolatie',
        description: 'Thermische onderbreking voor optimale warmte-isolatie',
        icon: '🌡️',
      },
      {
        title: 'HR++ beglazing',
        description: 'Combineerbaar met HR++, triple glas of zonwerend glas',
        icon: '🔆',
      },
      {
        title: 'Onderhoudsvriendelijk',
        description: 'Nooit schilderen — alleen jaarlijks reinigen',
        icon: '✨',
      },
      {
        title: 'RAL kleurkeuze',
        description: 'Elke kleur via poedercoating, ook tweekleurig',
        icon: '🎨',
      },
      {
        title: '30 jaar levensduur',
        description: 'Aluminium gaat mee voor het leven van uw woning',
        icon: '🏆',
      },
      {
        title: 'Maatwerk profielen',
        description: 'Smalle profielen voor maximale lichtinval',
        icon: '📐',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Aluminium Kozijnen op Maat | AH/Systems — Vanaf €385',
    seoDescription:
      'Duurzame aluminium kozijnen met thermische onderbreking en HR++ beglazing. Onderhoudsvriendelijk en tijdloos. Vraag nu een offerte aan.',
  },

  'glazen-schuifwanden': {
    slug: 'glazen-schuifwanden',
    name: 'Glazen Schuifwanden',
    price: 'Vanaf €495',
    tagline: 'Open uw huis naar de buitenwereld',
    heroImage:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'De grens tussen binnen en buiten verdwijnt',
    descriptionText:
      'Met glazen schuifwanden van AH/Systems creëert u een naadloze verbinding tussen uw woon- of eetkamer en het terras. De slanke aluminium profielen verdwijnen volledig weg en laten u genieten van een panoramisch uitzicht en maximale lichtinval.\n\nOnze schuifwanden zijn verkrijgbaar als hefschuifsysteem (minimalistische profielen) of als stapelbaar systeem (tot 100% open). Veiligheidsglas is standaard, gecombineerd met hoogwaartige dichting voor uitstekende thermische en akoestische prestaties.',
    descriptionImage:
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Slanke profielen',
        description: 'Minimale zichtlijnen voor maximaal panoramisch uitzicht',
        icon: '👁️',
      },
      {
        title: 'Hefschuifsysteem',
        description: 'Soepel en lichtgewicht beweegbaar, zelfs bij grote panelen',
        icon: '↔️',
      },
      {
        title: 'Veiligheidsglas',
        description: 'Gelaagd of gehard glas is standaard inbegrepen',
        icon: '🛡️',
      },
      {
        title: 'Tot 100% open',
        description: 'Stapelbaar systeem schuift volledig open voor maximale opening',
        icon: '🌬️',
      },
      {
        title: 'Warmte-isolerend',
        description: 'Uitstekende thermische prestaties ook in winter',
        icon: '🌡️',
      },
      {
        title: 'Stille geleiders',
        description: 'Fluisterstille loopwerken voor comfortabel gebruik',
        icon: '🔇',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Glazen Schuifwanden op Maat | AH/Systems — Vanaf €495',
    seoDescription:
      'Glazen schuifwanden voor naadloze verbinding tussen binnen en buiten. Slanke profielen, veiligheidsglas, perfect isolerend. Vraag nu uw offerte aan.',
  },

  carport: {
    slug: 'carport',
    name: 'Carport',
    price: 'Prijs op aanvraag',
    tagline: 'Bescherm uw voertuig in stijl',
    heroImage:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1920&h=1080&fit=crop&q=85',
    descriptionTitle: 'Modern, duurzaam en op maat',
    descriptionText:
      'Een carport van AH/Systems biedt uw auto bescherming tegen regen, hagel en UV-straling — en dat in een strak, modern design dat uw woning verfraaiert. Onze carports zijn gemaakt van hoogwaardig aluminium en verkrijgbaar als vrijstaand model of aangebouwd aan uw gevel.\n\nKies uit polycarbonaat, glas of aluminium dakpanelen. Alle modellen zijn uitbreidbaar met zijwanden, bergruimte of elektrische oplaadpunten. Wij verzorgen het volledige traject: van ontwerp en vergunning tot en met plaatsing.',
    descriptionImage:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&h=700&fit=crop&q=85',
    features: [
      {
        title: 'Aluminium constructie',
        description: 'Robuust, roestvrij en onderhoudsarm voor decennia lang gebruik',
        icon: '🏗️',
      },
      {
        title: 'Diverse dakopties',
        description: 'Polycarbonaat, veiligheidsglas of aluminium sandwichpanelen',
        icon: '🏠',
      },
      {
        title: 'Vrijstaand of aangebouwd',
        description: 'Flexibele plaatsing in elke tuin of op elke oprit',
        icon: '📍',
      },
      {
        title: 'Vergunningsbegeleiding',
        description: 'Wij begeleiden het vergunningsproces van A tot Z',
        icon: '📋',
      },
      {
        title: 'Laadpunt optie',
        description: 'Uitbreidbaar met geïntegreerd elektrisch laadpunt',
        icon: '⚡',
      },
      {
        title: 'RAL kleurkeuze',
        description: 'Passend bij uw woning in elke gewenste kleur',
        icon: '🎨',
      },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop&q=80',
    ],
    seoTitle: 'Carport op Maat | AH/Systems',
    seoDescription:
      'Stijlvolle aluminium carports op maat. Vrijstaand of aangebouwd, met diverse dakopties. Vraag nu een vrijblijvende offerte aan bij AH/Systems.',
  },
}

export const productList = [
  { name: "Veranda's", price: 'Vanaf €1.179', slug: 'verandas', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop&q=80' },
  { name: 'Tuinkamer', price: 'Prijs op aanvraag', slug: 'tuinkamer', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80' },
  { name: "Pergola's", price: 'Prijs op aanvraag', slug: 'pergolas', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop&q=80' },
  { name: 'Lamellendaken', price: 'Prijs op aanvraag', slug: 'lamellendaken', image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=600&fit=crop&q=80' },
  { name: 'Zonwering', price: 'Prijs op aanvraag', slug: 'zonwering', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop&q=80' },
  { name: 'Binnendeuren', price: 'Vanaf €875', slug: 'binnendeuren', image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop&q=80' },
  { name: 'Aluminium Kozijnen', price: 'Vanaf €385', slug: 'aluminium-kozijnen', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80' },
  { name: 'Glazen Schuifwanden', price: 'Vanaf €495', slug: 'glazen-schuifwanden', image: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&h=600&fit=crop&q=80' },
  { name: 'Carport', price: 'Prijs op aanvraag', slug: 'carport', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop&q=80' },
]
