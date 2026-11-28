import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft,
  ChevronRight, Flower2, Heart, Instagram, LockKeyhole, Menu, MessageCircle,
  Sparkles, X,
} from "lucide-react";

const products = [
  {
    id: "candle-collection",
    name: "Les essentiels parfumés",
    subtitle: "Une collection de bougies parfumées",
    category: "parfumees",
    categoryLabel: "Bougies parfumées",
    image: `${import.meta.env.BASE_URL}images/candles-clean.jpg`,
    imageClass: "image-crop-candles",
    alt: "Trois bougies parfumées ArtMonie dans des pots en verre, avec leurs coffrets",
    story: "Texte éditorial de démonstration — à remplacer par l’histoire validée par ArtMonie. Une création pensée pour accompagner les instants calmes et laisser un souvenir délicat dans la maison.",
    options: ["Couleur", "Parfum", "Nom", "Dédicace", "Emballage"],
  },
  {
    id: "bougie-florale",
    name: "Fleurs de mémoire",
    subtitle: "Une création florale personnalisée",
    category: "florales",
    categoryLabel: "Bougies florales",
    image: `${import.meta.env.BASE_URL}images/floral-clean.jpg`,
    imageClass: "image-crop-floral",
    alt: "Détail d’une création florale personnalisée, décorée de fleurs et d’un ruban",
    story: "Texte éditorial de démonstration — à remplacer par l’histoire validée par ArtMonie. Les fleurs, les couleurs et les détails deviennent le point de départ d’une attention imaginée pour une occasion qui compte.",
    options: ["Couleur", "Parfum", "Nom", "Dédicace", "Date", "Emballage"],
  },
  {
    id: "cadeau-invite",
    name: "Un souvenir à partager",
    subtitle: "Coffrets pour mariages et cérémonies",
    category: "ceremonies",
    categoryLabel: "Mariages & cérémonies",
    image: `${import.meta.env.BASE_URL}images/favors-clean.jpg`,
    imageClass: "image-crop-coffrets",
    alt: "Coffrets individuels préparés pour des cadeaux de cérémonie",
    story: "Texte éditorial de démonstration — à remplacer par l’histoire validée par ArtMonie. Un petit format peut porter un prénom, une date ou quelques mots, pour prolonger l’émotion d’un jour partagé.",
    options: ["Couleur", "Parfum", "Prénoms", "Date", "Dédicace", "Emballage"],
  },
  {
    id: "bougie-sur-mesure",
    name: "Votre histoire, en lumière",
    subtitle: "Un cadeau imaginé sur mesure",
    category: "cadeaux",
    categoryLabel: "Cadeaux personnalisés",
    image: `${import.meta.env.BASE_URL}images/floral-clean.jpg`,
    imageClass: "image-crop-floral",
    alt: "Création personnalisée ArtMonie aux détails floraux délicats",
    story: "Texte éditorial de démonstration — à remplacer par l’histoire validée par ArtMonie. Racontez l’attention que vous souhaitez offrir : cette première idée guidera la création d’une bougie singulière.",
    options: ["Couleur", "Parfum", "Nom", "Dédicace", "Date", "Emballage"],
  },
];

const productTranslations = {
  it: {
    "candle-collection": {
      name: "Gli essenziali profumati", subtitle: "Una collezione di candele profumate", categoryLabel: "Candele profumate",
      alt: "Tre candele profumate ArtMonie in vasetti di vetro con le rispettive confezioni",
      story: "Testo dimostrativo — da sostituire con la storia approvata da ArtMonie. Una creazione pensata per accompagnare i momenti di tranquillità e lasciare un ricordo delicato in casa.",
      options: ["Colore", "Profumo", "Nome", "Dedica", "Confezione"],
    },
    "bougie-florale": {
      name: "Fiori di memoria", subtitle: "Una creazione floreale personalizzata", categoryLabel: "Candele floreali",
      alt: "Dettaglio di una creazione floreale personalizzata con fiori e un nastro",
      story: "Testo dimostrativo — da sostituire con la storia approvata da ArtMonie. Fiori, colori e dettagli diventano il punto di partenza di un pensiero creato per un’occasione speciale.",
      options: ["Colore", "Profumo", "Nome", "Dedica", "Data", "Confezione"],
    },
    "cadeau-invite": {
      name: "Un ricordo da condividere", subtitle: "Confezioni per matrimoni e cerimonie", categoryLabel: "Matrimoni e cerimonie",
      alt: "Confezioni individuali preparate come omaggi per una cerimonia",
      story: "Testo dimostrativo — da sostituire con la storia approvata da ArtMonie. Un piccolo formato può portare un nome, una data o poche parole, per prolungare l’emozione di un giorno condiviso.",
      options: ["Colore", "Profumo", "Nomi", "Data", "Dedica", "Confezione"],
    },
    "bougie-sur-mesure": {
      name: "La tua storia, in luce", subtitle: "Un regalo ideato su misura", categoryLabel: "Regali personalizzati",
      alt: "Creazione personalizzata ArtMonie con delicati dettagli floreali",
      story: "Testo dimostrativo — da sostituire con la storia approvata da ArtMonie. Raccontaci il pensiero che desideri regalare: sarà il punto di partenza per immaginare una candela speciale.",
      options: ["Colore", "Profumo", "Nome", "Dedica", "Data", "Confezione"],
    },
  },
  es: {
    "candle-collection": {
      name: "Esenciales aromáticos", subtitle: "Una colección de velas aromáticas", categoryLabel: "Velas aromáticas",
      alt: "Tres velas aromáticas ArtMonie en tarros de cristal con sus cajas",
      story: "Texto de ejemplo — sustituir por la historia aprobada por ArtMonie. Una creación pensada para acompañar momentos tranquilos y dejar un recuerdo delicado en el hogar.",
      options: ["Color", "Aroma", "Nombre", "Dedicatoria", "Presentación"],
    },
    "bougie-florale": {
      name: "Flores de recuerdo", subtitle: "Una creación floral personalizada", categoryLabel: "Velas florales",
      alt: "Detalle de una creación floral personalizada con flores y una cinta",
      story: "Texto de ejemplo — sustituir por la historia aprobada por ArtMonie. Las flores, los colores y los detalles se convierten en el punto de partida de un detalle pensado para una ocasión especial.",
      options: ["Color", "Aroma", "Nombre", "Dedicatoria", "Fecha", "Presentación"],
    },
    "cadeau-invite": {
      name: "Un recuerdo para compartir", subtitle: "Detalles para bodas y ceremonias", categoryLabel: "Bodas y ceremonias",
      alt: "Cajas individuales preparadas como obsequios para una ceremonia",
      story: "Texto de ejemplo — sustituir por la historia aprobada por ArtMonie. Un pequeño formato puede llevar un nombre, una fecha o unas palabras para prolongar la emoción de un día compartido.",
      options: ["Color", "Aroma", "Nombres", "Fecha", "Dedicatoria", "Presentación"],
    },
    "bougie-sur-mesure": {
      name: "Tu historia, en luz", subtitle: "Un regalo diseñado a medida", categoryLabel: "Regalos personalizados",
      alt: "Creación personalizada ArtMonie con delicados detalles florales",
      story: "Texto de ejemplo — sustituir por la historia aprobada por ArtMonie. Cuéntanos el detalle que quieres regalar: será el punto de partida para imaginar una vela especial.",
      options: ["Color", "Aroma", "Nombre", "Dedicatoria", "Fecha", "Presentación"],
    },
  },
  en: {
    "candle-collection": {
      name: "Scented essentials", subtitle: "A collection of scented candles", categoryLabel: "Scented candles",
      alt: "Three ArtMonie scented candles in glass jars with their gift boxes",
      story: "Sample text — replace with the story approved by ArtMonie. A creation imagined for quiet moments and a delicate memory at home.",
      options: ["Colour", "Fragrance", "Name", "Dedication", "Wrapping"],
    },
    "bougie-florale": {
      name: "Flowers to remember", subtitle: "A personalised floral creation", categoryLabel: "Floral candles",
      alt: "Detail of a personalised floral creation decorated with flowers and a ribbon",
      story: "Sample text — replace with the story approved by ArtMonie. Flowers, colours and details become the starting point for a thoughtful gift made for a special occasion.",
      options: ["Colour", "Fragrance", "Name", "Dedication", "Date", "Wrapping"],
    },
    "cadeau-invite": {
      name: "A keepsake to share", subtitle: "Favour boxes for weddings and ceremonies", categoryLabel: "Weddings & ceremonies",
      alt: "Individual gift boxes prepared as favours for a ceremony",
      story: "Sample text — replace with the story approved by ArtMonie. A small candle can carry a name, a date or a few words to hold on to the feeling of a day shared together.",
      options: ["Colour", "Fragrance", "Names", "Date", "Dedication", "Wrapping"],
    },
    "bougie-sur-mesure": {
      name: "Your story, in a glow", subtitle: "A gift imagined just for you", categoryLabel: "Personalised gifts",
      alt: "A personalised ArtMonie creation with delicate floral details",
      story: "Sample text — replace with the story approved by ArtMonie. Tell us about the gesture you want to make; your idea will inspire a one-of-a-kind candle.",
      options: ["Colour", "Fragrance", "Name", "Dedication", "Date", "Wrapping"],
    },
  },
  ar: {
    "candle-collection": {
      name: "شموع معطّرة أساسية", subtitle: "مجموعة من الشموع المعطّرة", categoryLabel: "شموع معطّرة",
      alt: "ثلاث شموع معطّرة من ArtMonie في أوعية زجاجية مع علبها",
      story: "نص تجريبي — يُستبدل بالقصة المعتمدة من ArtMonie. تصميم يرافق اللحظات الهادئة ويترك ذكرى رقيقة في المنزل.",
      options: ["اللون", "العطر", "الاسم", "الإهداء", "التغليف"],
    },
    "bougie-florale": {
      name: "أزهار للذكرى", subtitle: "تصميم زهري مخصّص", categoryLabel: "شموع زهرية",
      alt: "تفصيل لتصميم زهري مخصّص مزين بالأزهار وشريط",
      story: "نص تجريبي — يُستبدل بالقصة المعتمدة من ArtMonie. تصبح الأزهار والألوان والتفاصيل بداية هدية مميّزة لمناسبة خاصة.",
      options: ["اللون", "العطر", "الاسم", "الإهداء", "التاريخ", "التغليف"],
    },
    "cadeau-invite": {
      name: "ذكرى نتشاركها", subtitle: "علب هدايا للأعراس والمناسبات", categoryLabel: "الأعراس والمناسبات",
      alt: "علب هدايا فردية جاهزة للتقديم في مناسبة",
      story: "نص تجريبي — يُستبدل بالقصة المعتمدة من ArtMonie. يمكن أن تحمل الشمعة الصغيرة اسماً أو تاريخاً أو كلمات قليلة تحفظ ذكرى يوم مميّز.",
      options: ["اللون", "العطر", "الأسماء", "التاريخ", "الإهداء", "التغليف"],
    },
    "bougie-sur-mesure": {
      name: "قصتك في وهج", subtitle: "هدية مصمّمة خصيصاً لك", categoryLabel: "هدايا مخصّصة",
      alt: "تصميم مخصّص من ArtMonie بتفاصيل زهرية رقيقة",
      story: "نص تجريبي — يُستبدل بالقصة المعتمدة من ArtMonie. أخبرنا عن اللفتة التي ترغب في تقديمها، لتكون مصدر إلهام لشمعة فريدة.",
      options: ["اللون", "العطر", "الاسم", "الإهداء", "التاريخ", "التغليف"],
    },
  },
};

const localizedProduct = (product, language) => ({
  ...product,
  ...(productTranslations[language]?.[product.id] || {}),
});

const categories = {
  fr: [["tous", "Tout voir"], ["parfumees", "Bougies parfumées"], ["florales", "Bougies florales"], ["ceremonies", "Mariages & cérémonies"], ["cadeaux", "Cadeaux personnalisés"]],
  it: [["tous", "Tutte"], ["parfumees", "Candele profumate"], ["florales", "Candele floreali"], ["ceremonies", "Matrimoni e cerimonie"], ["cadeaux", "Regali personalizzati"]],
  es: [["tous", "Ver todo"], ["parfumees", "Velas aromáticas"], ["florales", "Velas florales"], ["ceremonies", "Bodas y ceremonias"], ["cadeaux", "Regalos personalizados"]],
  en: [["tous", "All"], ["parfumees", "Scented candles"], ["florales", "Floral candles"], ["ceremonies", "Weddings & ceremonies"], ["cadeaux", "Personalised gifts"]],
  ar: [["tous", "الكل"], ["parfumees", "شموع معطّرة"], ["florales", "شموع زهرية"], ["ceremonies", "الأعراس والمناسبات"], ["cadeaux", "هدايا مخصّصة"]],
};

const interfaceCopy = {
  fr: {
    brandTag: "L’ÉLÉGANCE DES BOUGIES PARFUMÉES", homeAria: "ArtMonie — accueil", menu: "Menu", navAria: "Navigation principale",
    filterAria: "Filtrer les créations", discoverVerb: "Découvrir", storyCaption: "Une attention, faite pour vous",
    quote: "« Les plus beaux souvenirs tiennent parfois dans les plus petits détails. »",
    makerPlaceholder: "L’histoire de la créatrice et les étapes de fabrication seront présentées ici, avec les textes et photographies validés par ArtMonie.",
    makerPhotoNote: "L’atelier ArtMonie · Photographies à compléter", emailLabel: "E-mail", whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram", whatsappAria: "Contacter ArtMonie sur WhatsApp",
    whatsappMessage: "Bonjour ArtMonie, je souhaite parler d’une bougie personnalisée.",
    occasionPlaceholder: "Mariage, cadeau…", edit: "Modifier", otherIdea: "Autre idée",
  },
  it: {
    brandTag: "L’ELEGANZA DELLE CANDELE PROFUMATE", homeAria: "ArtMonie — home", menu: "Menu", navAria: "Navigazione principale",
    filterAria: "Filtra le creazioni", discoverVerb: "Scopri", storyCaption: "Un pensiero creato per te",
    quote: "« I ricordi più belli vivono spesso nei dettagli più piccoli. »",
    makerPlaceholder: "La storia della creatrice e le fasi di lavorazione saranno presentate qui con testi e fotografie approvati da ArtMonie.",
    makerPhotoNote: "Il laboratorio ArtMonie · Foto da aggiungere", emailLabel: "E-mail", whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram", whatsappAria: "Contatta ArtMonie su WhatsApp",
    whatsappMessage: "Ciao ArtMonie, vorrei parlare di una candela personalizzata.",
    occasionPlaceholder: "Matrimonio, regalo…", edit: "Modifica", otherIdea: "Un’altra idea",
  },
  es: {
    brandTag: "LA ELEGANCIA DE LAS VELAS AROMÁTICAS", homeAria: "ArtMonie — inicio", menu: "Menú", navAria: "Navegación principal",
    filterAria: "Filtrar creaciones", discoverVerb: "Descubrir", storyCaption: "Un detalle creado para ti",
    quote: "« Los recuerdos más bonitos viven a veces en los pequeños detalles. »",
    makerPlaceholder: "La historia de la creadora y las etapas del proceso se presentarán aquí con textos e imágenes aprobados por ArtMonie.",
    makerPhotoNote: "El taller ArtMonie · Fotos por añadir", emailLabel: "Correo electrónico", whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram", whatsappAria: "Contactar con ArtMonie por WhatsApp",
    whatsappMessage: "Hola ArtMonie, me gustaría hablar sobre una vela personalizada.",
    occasionPlaceholder: "Boda, regalo…", edit: "Editar", otherIdea: "Otra idea",
  },
  en: {
    brandTag: "THE ELEGANCE OF SCENTED CANDLES", homeAria: "ArtMonie — home", menu: "Menu", navAria: "Main navigation",
    filterAria: "Filter creations", discoverVerb: "Discover", storyCaption: "A thoughtful touch, made for you",
    quote: "“The most beautiful memories are often held in the smallest details.”",
    makerPlaceholder: "The maker’s story and creative process will appear here with text and photographs approved by ArtMonie.",
    makerPhotoNote: "The ArtMonie studio · Photos to be added", emailLabel: "Email", whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram", whatsappAria: "Contact ArtMonie on WhatsApp",
    whatsappMessage: "Hello ArtMonie, I’d like to ask about a personalised candle.",
    occasionPlaceholder: "Wedding, gift…", edit: "Edit", otherIdea: "Another idea",
  },
  ar: {
    brandTag: "أناقة الشموع المعطّرة", homeAria: "ArtMonie — الصفحة الرئيسية", menu: "القائمة", navAria: "التنقّل الرئيسي",
    filterAria: "تصفية التصاميم", discoverVerb: "اكتشف", storyCaption: "لفتة مميّزة صُنعت لك",
    quote: "« تسكن أجمل الذكريات أحياناً في أصغر التفاصيل. »",
    makerPlaceholder: "ستُعرض هنا قصة الصانعة ومراحل الإبداع بنصوص وصور تعتمدها ArtMonie.",
    makerPhotoNote: "ورشة ArtMonie · ستُضاف الصور لاحقاً", emailLabel: "البريد الإلكتروني", whatsappLabel: "واتساب",
    instagramLabel: "إنستغرام", whatsappAria: "تواصل مع ArtMonie عبر واتساب",
    whatsappMessage: "مرحباً ArtMonie، أود الاستفسار عن شمعة مخصّصة.",
    occasionPlaceholder: "زفاف، هدية…", edit: "تعديل", otherIdea: "فكرة أخرى",
  },
};

const copy = {
  fr: {
    nav: ["Accueil", "Les créations", "Notre histoire", "Contact"],
    intro: "L’ART DES BOUGIES PERSONNALISÉES",
    heroTitle: "Chaque bougie raconte une histoire. Créons la vôtre.",
    heroText: "Des créations imaginées avec soin, façonnées à la main et personnalisées pour les instants que vous souhaitez garder près de vous.",
    discover: "Découvrir les créations",
    personalize: "Personnaliser ma bougie",
    scroll: "Défiler pour découvrir",
    collectionEyebrow: "DES CRÉATIONS QUI ONT UNE ÂME",
    collectionTitle: "Une bougie, mille façons de raconter",
    collectionText: "Chaque création est un point de départ. Choisissez celle qui vous ressemble, puis imaginons ensemble ses détails.",
    all: "Toute la collection",
    storyEyebrow: "AU-DELÀ DE LA FLAMME",
    storyTitle: "Un objet délicat. Une intention qui reste.",
    storyText: "Un prénom, une date, quelques mots choisis. Les détails font d’une bougie un souvenir à offrir, ou à garder.",
    storyLink: "Racontez-nous votre idée",
    processEyebrow: "TOUT COMMENCE PAR VOTRE HISTOIRE",
    processTitle: "Une création, en quatre temps",
    steps: [
      ["01", "Choisissez une création", "Parcourez les bougies et les collections, ou partez d’une idée qui vous est propre."],
      ["02", "Racontez vos envies", "Partagez l’occasion, les couleurs et les mots que vous aimeriez voir prendre forme."],
      ["03", "Recevez une proposition", "ArtMonie vous recontacte pour préciser la création, le devis et la disponibilité."],
      ["04", "Confirmez votre demande", "La réservation est confirmée uniquement après validation avec ArtMonie."],
    ],
    makerEyebrow: "L’UNIVERS ARTMONIE",
    makerTitle: "La délicatesse du fait main.",
    makerText: "ArtMonie imagine des bougies qui portent une attention. Chaque détail est l’occasion de créer une pièce personnelle, inspirée par votre histoire.",
    makerLink: "Découvrir ArtMonie",
    contactEyebrow: "UNE ENVIE, UNE QUESTION ?",
    contactTitle: "Parlons de votre projet.",
    contactText: "Un événement à célébrer, une idée à faire grandir ? Écrivez-nous, nous serons ravis d’en parler avec vous.",
    contactButton: "Écrire à ArtMonie",
    footerNote: "Des bougies pensées pour les histoires qui comptent.",
    reserve: "Demander une réservation",
    custom: "Personnaliser cette création",
    fromPrice: "Sur devis",
    storyLabel: "L’histoire de cette bougie",
    demo: "Exemple de texte — à remplacer par l’histoire réelle de la création.",
    options: "Personnalisations possibles",
    close: "Fermer",
    formTitle: "Racontez-nous votre histoire",
    formIntro: "Quelques détails suffisent pour imaginer une création qui vous ressemble.",
    next: "Continuer",
    back: "Retour",
    review: "Relire ma demande",
    send: "Envoyer ma demande",
    requestTitle: "Votre demande",
    contactStep: "Vos coordonnées",
    projectStep: "Votre projet",
    detailsStep: "Les détails",
    reviewStep: "Récapitulatif",
    name: "Nom",
    email: "Adresse e-mail",
    phone: "Téléphone",
    candle: "Création souhaitée",
    occasion: "Occasion",
    quantity: "Quantité souhaitée",
    color: "Couleur souhaitée",
    fragrance: "Préférence de parfum",
    dedication: "Prénom, date ou dédicace",
    packaging: "Emballage souhaité",
    desiredDate: "Date souhaitée",
    delivery: "Remise souhaitée",
    deliveryOptions: ["À convenir", "Livraison", "Retrait"],
    story: "À qui est destinée cette bougie ? Quelle histoire ou quel message aimeriez-vous lui confier ?",
    inspiration: "Image d’inspiration (facultative)",
    privacy: "J’ai pris connaissance de l’information relative au traitement de mes données pour répondre à ma demande.",
    privacyNotice: "Les informations du formulaire servent uniquement à traiter votre demande. Elles ne seront transmises qu’au service configuré.",
    required: "Veuillez compléter les champs obligatoires avant de continuer.",
    configError: "Demande non envoyée : le service de réception n’est pas encore configuré. Contactez ArtMonie directement par Instagram ou WhatsApp.",
    submitError: "L’envoi a échoué. Votre demande n’a pas été confirmée. Réessayez plus tard ou contactez ArtMonie directement.",
    sent: "Demande transmise",
    sentText: "Votre demande a bien été transmise au service configuré. ArtMonie doit encore confirmer la disponibilité, le devis et la date. Ceci ne constitue pas une commande confirmée.",
    contactForm: "Écrivez-nous",
    message: "Votre message",
    admin: "Espace atelier",
    adminTitle: "Espace de gestion",
    adminWarning: "L’administration sécurisée nécessite un service d’authentification et une base de données côté serveur. Aucun accès de démonstration ni sauvegarde fictive n’est activé ici.",
    adminList: "Une fois connecté, l’espace permettra de gérer les créations, les histoires, les options, les tarifs et les demandes.",
    phonePlaceholder: "Téléphone à renseigner",
    emailPlaceholder: "E-mail à renseigner",
    language: "Langue",
  },
  it: {
    nav: ["Home", "Le creazioni", "La nostra storia", "Contatti"],
    intro: "L’ARTE DELLE CANDELE PERSONALIZZATE",
    heroTitle: "Ogni candela racconta una storia. Creiamo la tua.",
    heroText: "Creazioni ideate con cura, realizzate a mano e personalizzate per i momenti che desideri tenere con te.",
    discover: "Scopri le creazioni",
    personalize: "Personalizza la candela",
    scroll: "Scorri per scoprire",
    collectionEyebrow: "CREAZIONI CON UN’ANIMA",
    collectionTitle: "Una candela, mille modi di raccontare",
    collectionText: "Ogni creazione è un punto di partenza. Scegli quella che ti rappresenta e immaginiamone insieme i dettagli.",
    all: "Tutta la collezione",
    storyEyebrow: "OLTRE LA FIAMMA",
    storyTitle: "Un oggetto delicato. Un’intenzione che resta.",
    storyText: "Un nome, una data, poche parole scelte. I dettagli trasformano una candela in un ricordo da regalare o custodire.",
    storyLink: "Raccontaci la tua idea",
    processEyebrow: "TUTTO INIZIA DALLA TUA STORIA",
    processTitle: "Una creazione, in quattro momenti",
    steps: [["01", "Scegli una creazione", "Esplora le candele e le collezioni, oppure parti da una tua idea."], ["02", "Raccontaci i tuoi desideri", "Condividi l’occasione, i colori e le parole che vorresti."], ["03", "Ricevi una proposta", "ArtMonie ti ricontatta per definire creazione, preventivo e disponibilità."], ["04", "Conferma la richiesta", "La prenotazione è confermata solo dopo la convalida con ArtMonie."]],
    makerEyebrow: "IL MONDO ARTMONIE",
    makerTitle: "La delicatezza del fatto a mano.",
    makerText: "ArtMonie crea candele che racchiudono un pensiero. Ogni dettaglio diventa l’occasione per una creazione personale, ispirata alla tua storia.",
    makerLink: "Scopri ArtMonie",
    contactEyebrow: "UN’IDEA, UNA DOMANDA?",
    contactTitle: "Parliamo del tuo progetto.",
    contactText: "Un evento da celebrare o un’idea da far crescere? Scrivici, saremo felici di parlarne.",
    contactButton: "Scrivi ad ArtMonie",
    footerNote: "Candele pensate per le storie che contano.",
    reserve: "Richiedi una prenotazione",
    custom: "Personalizza questa creazione",
    fromPrice: "Su preventivo",
    storyLabel: "La storia di questa candela",
    demo: "Testo di esempio — da sostituire con la storia reale della creazione.",
    options: "Personalizzazioni disponibili",
    close: "Chiudi",
    formTitle: "Raccontaci la tua storia",
    formIntro: "Bastano pochi dettagli per immaginare una creazione che ti somiglia.",
    next: "Continua",
    back: "Indietro",
    review: "Rivedi la richiesta",
    send: "Invia la richiesta",
    requestTitle: "La tua richiesta",
    contactStep: "I tuoi contatti",
    projectStep: "Il tuo progetto",
    detailsStep: "I dettagli",
    reviewStep: "Riepilogo",
    name: "Nome",
    email: "Indirizzo e-mail",
    phone: "Telefono",
    candle: "Creazione desiderata",
    occasion: "Occasione",
    quantity: "Quantità desiderata",
    color: "Colore desiderato",
    fragrance: "Preferenza profumazione",
    dedication: "Nome, data o dedica",
    packaging: "Confezione desiderata",
    desiredDate: "Data desiderata",
    delivery: "Consegna preferita",
    deliveryOptions: ["Da concordare", "Consegna", "Ritiro"],
    story: "A chi è destinata questa candela? Quale storia o messaggio vorresti affidarle?",
    inspiration: "Immagine di ispirazione (facoltativa)",
    privacy: "Ho preso visione dell’informativa sul trattamento dei dati per rispondere alla mia richiesta.",
    privacyNotice: "Le informazioni del modulo servono solo a gestire la richiesta e saranno trasmesse esclusivamente al servizio configurato.",
    required: "Completa i campi obbligatori prima di continuare.",
    configError: "Richiesta non inviata: il servizio di ricezione non è ancora configurato. Contatta ArtMonie direttamente tramite Instagram o WhatsApp.",
    submitError: "Invio non riuscito. La richiesta non è stata confermata. Riprova più tardi o contatta direttamente ArtMonie.",
    sent: "Richiesta trasmessa",
    sentText: "La richiesta è stata trasmessa al servizio configurato. ArtMonie deve ancora confermare disponibilità, preventivo e data. Non costituisce un ordine confermato.",
    contactForm: "Scrivici",
    message: "Il tuo messaggio",
    admin: "Area laboratorio",
    adminTitle: "Area di gestione",
    adminWarning: "L’amministrazione protetta richiede un servizio di autenticazione e un database lato server. Qui non sono attivi accessi dimostrativi né salvataggi fittizi.",
    adminList: "Una volta collegata, l’area consentirà di gestire creazioni, storie, opzioni, prezzi e richieste.",
    phonePlaceholder: "Telefono da inserire",
    emailPlaceholder: "E-mail da inserire",
    language: "Lingua",
  },
  es: {
    nav: ["Inicio", "Creaciones", "Nuestra historia", "Contacto"],
    intro: "EL ARTE DE LAS VELAS PERSONALIZADAS",
    heroTitle: "Cada vela cuenta una historia. Creemos la tuya.",
    heroText: "Creaciones pensadas con cuidado, hechas a mano y personalizadas para los momentos que quieres conservar.",
    discover: "Descubrir creaciones",
    personalize: "Personalizar mi vela",
    scroll: "Desliza para descubrir",
    collectionEyebrow: "CREACIONES CON ALMA",
    collectionTitle: "Una vela, mil formas de contar",
    collectionText: "Cada creación es un punto de partida. Elige la que te representa y pensemos juntos en sus detalles.",
    all: "Toda la colección",
    storyEyebrow: "MÁS ALLÁ DE LA LLAMA",
    storyTitle: "Un objeto delicado. Una intención que permanece.",
    storyText: "Un nombre, una fecha, unas palabras elegidas. Los detalles convierten una vela en un recuerdo para regalar o guardar.",
    storyLink: "Cuéntanos tu idea",
    processEyebrow: "TODO EMPIEZA CON TU HISTORIA",
    processTitle: "Una creación, en cuatro momentos",
    steps: [["01", "Elige una creación", "Explora las velas y colecciones, o empieza con una idea propia."], ["02", "Cuéntanos tus deseos", "Comparte la ocasión, los colores y las palabras que te gustaría."], ["03", "Recibe una propuesta", "ArtMonie te contactará para concretar la creación, el presupuesto y la disponibilidad."], ["04", "Confirma tu solicitud", "La reserva solo se confirma después de validarla con ArtMonie."]],
    makerEyebrow: "EL UNIVERSO ARTMONIE",
    makerTitle: "La delicadeza de lo hecho a mano.",
    makerText: "ArtMonie imagina velas que transmiten un detalle. Cada elemento es una oportunidad para crear una pieza personal inspirada en tu historia.",
    makerLink: "Descubrir ArtMonie",
    contactEyebrow: "¿UNA IDEA, UNA PREGUNTA?",
    contactTitle: "Hablemos de tu proyecto.",
    contactText: "¿Un evento que celebrar o una idea que desarrollar? Escríbenos, estaremos encantados de hablar contigo.",
    contactButton: "Escribir a ArtMonie",
    footerNote: "Velas pensadas para las historias que importan.",
    reserve: "Solicitar una reserva",
    custom: "Personalizar esta creación",
    fromPrice: "Presupuesto a consultar",
    storyLabel: "La historia de esta vela",
    demo: "Texto de ejemplo — sustituir por la historia real de la creación.",
    options: "Personalizaciones disponibles",
    close: "Cerrar",
    formTitle: "Cuéntanos tu historia",
    formIntro: "Bastan unos detalles para imaginar una creación que te represente.",
    next: "Continuar",
    back: "Atrás",
    review: "Revisar mi solicitud",
    send: "Enviar solicitud",
    requestTitle: "Tu solicitud",
    contactStep: "Tus datos",
    projectStep: "Tu proyecto",
    detailsStep: "Los detalles",
    reviewStep: "Resumen",
    name: "Nombre",
    email: "Correo electrónico",
    phone: "Teléfono",
    candle: "Creación deseada",
    occasion: "Ocasión",
    quantity: "Cantidad deseada",
    color: "Color deseado",
    fragrance: "Preferencia de aroma",
    dedication: "Nombre, fecha o dedicatoria",
    packaging: "Presentación deseada",
    desiredDate: "Fecha deseada",
    delivery: "Entrega preferida",
    deliveryOptions: ["A convenir", "Entrega", "Recogida"],
    story: "¿Para quién es esta vela? ¿Qué historia o mensaje te gustaría confiarle?",
    inspiration: "Imagen de inspiración (opcional)",
    privacy: "He leído la información sobre el tratamiento de mis datos para responder a mi solicitud.",
    privacyNotice: "La información del formulario se utilizará solo para gestionar la solicitud y se enviará únicamente al servicio configurado.",
    required: "Completa los campos obligatorios antes de continuar.",
    configError: "Solicitud no enviada: el servicio de recepción aún no está configurado. Contacta directamente con ArtMonie por Instagram o WhatsApp.",
    submitError: "No se pudo enviar. La solicitud no ha sido confirmada. Inténtalo más tarde o contacta directamente con ArtMonie.",
    sent: "Solicitud transmitida",
    sentText: "La solicitud se ha transmitido al servicio configurado. ArtMonie aún debe confirmar disponibilidad, presupuesto y fecha. No constituye un pedido confirmado.",
    contactForm: "Escríbenos",
    message: "Tu mensaje",
    admin: "Área del taller",
    adminTitle: "Área de gestión",
    adminWarning: "La administración protegida requiere autenticación y una base de datos en el servidor. No hay acceso de demostración ni guardado ficticio.",
    adminList: "Una vez conectada, el área permitirá gestionar creaciones, historias, opciones, precios y solicitudes.",
    phonePlaceholder: "Teléfono por añadir",
    emailPlaceholder: "Correo por añadir",
    language: "Idioma",
  },
  en: {
    nav: ["Home", "Creations", "Our story", "Contact"],
    intro: "THE ART OF PERSONALISED CANDLES",
    heroTitle: "Every candle tells a story. Let’s create yours.",
    heroText: "Thoughtfully imagined, hand-finished creations, personalised for the moments you want to keep close.",
    discover: "Discover the creations",
    personalize: "Personalise my candle",
    scroll: "Scroll to discover",
    collectionEyebrow: "CREATIONS WITH A SOUL",
    collectionTitle: "One candle, a thousand ways to tell a story",
    collectionText: "Every creation is a starting point. Choose the one that feels like you, then let’s imagine its details together.",
    all: "The full collection",
    storyEyebrow: "BEYOND THE FLAME",
    storyTitle: "A delicate object. An intention that stays.",
    storyText: "A name, a date, a few carefully chosen words. The details turn a candle into a keepsake to give or treasure.",
    storyLink: "Tell us your idea",
    processEyebrow: "IT ALL BEGINS WITH YOUR STORY",
    processTitle: "A creation, in four steps",
    steps: [
      ["01", "Choose a creation", "Browse the candles and collections, or start with an idea of your own."],
      ["02", "Tell us what you have in mind", "Share the occasion, colours and words you would love to bring to life."],
      ["03", "Receive a proposal", "ArtMonie will get in touch to discuss the creation, quote and availability."],
      ["04", "Confirm your request", "A reservation is confirmed only after it has been approved with ArtMonie."],
    ],
    makerEyebrow: "THE WORLD OF ARTMONIE",
    makerTitle: "The delicate touch of handmade.",
    makerText: "ArtMonie imagines candles that hold a thoughtful gesture. Every detail is an opportunity to create something personal, inspired by your story.",
    makerLink: "Discover ArtMonie",
    contactEyebrow: "AN IDEA OR A QUESTION?",
    contactTitle: "Let’s talk about your project.",
    contactText: "Planning a celebration or nurturing an idea? Write to us; we would love to hear about it.",
    contactButton: "Write to ArtMonie",
    footerNote: "Candles created for the stories that matter.",
    reserve: "Request a reservation",
    custom: "Personalise this creation",
    fromPrice: "Price on request",
    storyLabel: "The story of this candle",
    demo: "Sample text — replace with the approved story for this creation.",
    options: "Personalisation options",
    close: "Close",
    formTitle: "Tell us your story",
    formIntro: "A few details are all it takes to imagine a creation that feels like you.",
    next: "Continue",
    back: "Back",
    review: "Review my request",
    send: "Send my request",
    requestTitle: "Your request",
    contactStep: "Your details",
    projectStep: "Your project",
    detailsStep: "The details",
    reviewStep: "Review",
    name: "Name",
    email: "Email address",
    phone: "Phone",
    candle: "Creation of interest",
    occasion: "Occasion",
    quantity: "Quantity",
    color: "Preferred colour",
    fragrance: "Fragrance preference",
    dedication: "Name, date or dedication",
    packaging: "Gift wrapping",
    desiredDate: "Preferred date",
    delivery: "Delivery preference",
    deliveryOptions: ["To be agreed", "Delivery", "Collection"],
    story: "Who is this candle for? What story or message would you like it to carry?",
    inspiration: "Inspiration image (optional)",
    privacy: "I have read the privacy information about using my details to respond to this request.",
    privacyNotice: "Form details are used only to handle your request and will only be sent to the configured service.",
    required: "Please complete the required fields before continuing.",
    configError: "Not sent: the request service has not been configured yet. Contact ArtMonie directly on Instagram or WhatsApp.",
    submitError: "We couldn’t send your request. It has not been confirmed. Please try again later or contact ArtMonie directly.",
    sent: "Request submitted",
    sentText: "Your request was sent to the configured service. ArtMonie still needs to confirm availability, the quote and date. This is not a confirmed order.",
    contactForm: "Write to us",
    message: "Your message",
    admin: "Studio access",
    adminTitle: "Management area",
    adminWarning: "Secure administration requires a server-side authentication service and database. No demo access or simulated saving is enabled here.",
    adminList: "Once connected, this area can manage creations, stories, options, prices and requests.",
    phonePlaceholder: "Phone number to be added",
    emailPlaceholder: "Email address to be added",
    language: "Language",
  },
  ar: {
    nav: ["الرئيسية", "التصاميم", "قصتنا", "تواصل معنا"],
    intro: "فنّ الشموع المخصّصة",
    heroTitle: "كل شمعة تروي حكاية. لنصنع حكايتك.",
    heroText: "تصاميم أُعدّت بعناية وصُنعت يدوياً، لتناسب اللحظات التي ترغب في الاحتفاظ بها.",
    discover: "اكتشف التصاميم",
    personalize: "خصّص شمعتك",
    scroll: "مرّر للاكتشاف",
    collectionEyebrow: "تصاميم تحمل روحاً",
    collectionTitle: "شمعة واحدة، وحكايات لا تُحصى",
    collectionText: "كل تصميم بداية لحكاية. اختر ما يشبهك، ولنبتكر تفاصيله معاً.",
    all: "المجموعة كاملة",
    storyEyebrow: "ما وراء اللهب",
    storyTitle: "قطعة رقيقة. ومعنى يبقى.",
    storyText: "اسم، أو تاريخ، أو كلمات مختارة. تحوّل التفاصيل الشمعة إلى ذكرى تُهدى أو تُحفظ.",
    storyLink: "أخبرنا بفكرتك",
    processEyebrow: "كل شيء يبدأ بحكايتك",
    processTitle: "تصميمك في أربع خطوات",
    steps: [
      ["01", "اختر تصميماً", "تصفّح الشموع والمجموعات، أو ابدأ بفكرتك الخاصة."],
      ["02", "أخبرنا بما ترغب", "شاركنا المناسبة والألوان والكلمات التي تودّ رؤيتها."],
      ["03", "استلم اقتراحاً", "ستتواصل معك ArtMonie لمناقشة التصميم والسعر والتوفّر."],
      ["04", "أكّد طلبك", "لا يُؤكّد الحجز إلا بعد مراجعته مع ArtMonie."],
    ],
    makerEyebrow: "عالم ARTMONIE",
    makerTitle: "رِقّة الصنع اليدوي.",
    makerText: "تبتكر ArtMonie شموعاً تحمل لفتةً شخصية. كل تفصيل فرصة لصنع قطعة تعبّر عن حكايتك.",
    makerLink: "اكتشف ArtMonie",
    contactEyebrow: "لديك فكرة أو سؤال؟",
    contactTitle: "لنتحدث عن فكرتك.",
    contactText: "هل لديك مناسبة تحتفل بها أو فكرة تودّ تطويرها؟ اكتب إلينا، يسعدنا أن نسمع منك.",
    contactButton: "راسل ArtMonie",
    footerNote: "شموع صُنعت للحكايات التي تهمّنا.",
    reserve: "اطلب حجزاً",
    custom: "خصّص هذا التصميم",
    fromPrice: "السعر عند الطلب",
    storyLabel: "حكاية هذه الشمعة",
    demo: "نص تجريبي — يُستبدل بالقصة المعتمدة لهذا التصميم.",
    options: "خيارات التخصيص",
    close: "إغلاق",
    formTitle: "أخبرنا بحكايتك",
    formIntro: "تكفي بعض التفاصيل لنتخيّل تصميماً يشبهك.",
    next: "متابعة",
    back: "رجوع",
    review: "راجع طلبي",
    send: "أرسل طلبي",
    requestTitle: "طلبك",
    contactStep: "بيانات التواصل",
    projectStep: "فكرتك",
    detailsStep: "التفاصيل",
    reviewStep: "المراجعة",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    candle: "التصميم المطلوب",
    occasion: "المناسبة",
    quantity: "الكمية المطلوبة",
    color: "اللون المفضّل",
    fragrance: "العطر المفضّل",
    dedication: "الاسم أو التاريخ أو الإهداء",
    packaging: "التغليف",
    desiredDate: "التاريخ المطلوب",
    delivery: "طريقة الاستلام",
    deliveryOptions: ["يُحدّد لاحقاً", "توصيل", "استلام"],
    story: "لمن هذه الشمعة؟ وما الحكاية أو الرسالة التي ترغب في أن تحملها؟",
    inspiration: "صورة للإلهام (اختياري)",
    privacy: "اطّلعت على معلومات الخصوصية المتعلقة باستخدام بياناتي للرد على طلبي.",
    privacyNotice: "تُستخدم بيانات النموذج لمعالجة طلبك فقط، ولا تُرسل إلا إلى الخدمة التي تم إعدادها.",
    required: "يرجى إكمال الحقول المطلوبة قبل المتابعة.",
    configError: "لم يُرسل الطلب: لم تُعدّ خدمة استقبال الطلبات بعد. تواصل مع ArtMonie عبر إنستغرام أو واتساب.",
    submitError: "تعذّر إرسال الطلب. لم يتم تأكيده. حاول لاحقاً أو تواصل مع ArtMonie مباشرةً.",
    sent: "تم إرسال الطلب",
    sentText: "أُرسل طلبك إلى الخدمة المُعدّة. ما زال على ArtMonie تأكيد التوفّر والسعر والتاريخ. هذا ليس طلب شراء مؤكّداً.",
    contactForm: "راسلنا",
    message: "رسالتك",
    admin: "مساحة الورشة",
    adminTitle: "مساحة الإدارة",
    adminWarning: "تتطلب الإدارة الآمنة خدمة مصادقة وقاعدة بيانات على الخادم. لا يوجد دخول تجريبي أو حفظ وهمي هنا.",
    adminList: "بعد ربط الخدمة، ستتيح هذه المساحة إدارة التصاميم والحكايات والخيارات والأسعار والطلبات.",
    phonePlaceholder: "سيُضاف رقم الهاتف",
    emailPlaceholder: "سيُضاف البريد الإلكتروني",
    language: "اللغة",
  },
};

const initialForm = (product, language) => ({
  name: "", email: "", phone: "", candle: product ? localizedProduct(product, language).name : "", occasion: "", quantity: "1",
  color: "", fragrance: "", dedication: "", packaging: "", desiredDate: "",
  delivery: copy[language].deliveryOptions[0], story: "", privacy: false, inspiration: null,
});

function ProductImage({ product, className = "" }) {
  return (
    <div className={`product-image ${product.imageClass} ${className}`}>
      <img src={product.image} alt={product.alt} loading="lazy" />
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState("fr");
  const [category, setCategory] = useState("tous");
  const [selectedProduct, setSelectedProduct] = useState(() => {
    const id = window.location.hash.match(/^#creation\/(.+)$/)?.[1];
    return products.find((product) => product.id === id) || null;
  });
  const [formOpen, setFormOpen] = useState(false);
  const [formStep, setFormStep] = useState(0);
  const [form, setForm] = useState(initialForm(null, "fr"));
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const t = { ...copy[language], ...interfaceCopy[language] };
  const filtered = useMemo(() => category === "tous" ? products : products.filter((p) => p.category === category), [category]);
  const endpoint = import.meta.env.VITE_ARTMONIE_FORM_ENDPOINT;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = `ArtMonie — ${copy[language].heroTitle}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = copy[language].heroText;
  }, [language]);

  useEffect(() => {
    const handleHashChange = () => {
      const id = window.location.hash.match(/^#creation\/(.+)$/)?.[1];
      setSelectedProduct(products.find((product) => product.id === id) || null);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (!selectedProduct && !formOpen && !adminOpen) return undefined;
    const previousFocus = document.activeElement;
    const dialog = document.querySelector('[role="dialog"]');
    const getFocusable = () => [...(dialog?.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])') || [])];
    getFocusable()[0]?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        if (formOpen) setFormOpen(false);
        else if (adminOpen) setAdminOpen(false);
        else closeProduct();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusable();
      if (!focusable.length) return;
      if (event.shiftKey && document.activeElement === focusable[0]) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
        event.preventDefault();
        focusable[0].focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [selectedProduct, formOpen, adminOpen]);

  const showProduct = (product) => {
    setSelectedProduct(product);
    window.history.replaceState(null, "", `#creation/${product.id}`);
  };
  const closeProduct = () => {
    setSelectedProduct(null);
    window.history.replaceState(null, "", "#creations");
  };

  const openRequest = (product = null) => {
    setForm(initialForm(product, language));
    setFormStep(0);
    setFormError("");
    setSent(false);
    if (selectedProduct) closeProduct();
    setFormOpen(true);
  };

  const updateForm = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const nextStep = () => {
    setFormError("");
    if (formStep === 0 && (!form.name.trim() || !form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))) {
      setFormError(t.required);
      return;
    }
    if (formStep === 1 && (!form.candle.trim() || !form.occasion.trim() || !form.quantity || Number(form.quantity) < 1)) {
      setFormError(t.required);
      return;
    }
    if (formStep === 2 && !form.privacy) {
      setFormError(t.required);
      return;
    }
    setFormStep((step) => Math.min(step + 1, 3));
  };

  const submitRequest = async (event) => {
    event.preventDefault();
    setFormError("");
    if (!form.privacy) {
      setFormError(t.required);
      return;
    }
    if (!endpoint) {
      setFormError(t.configError);
      return;
    }
    setSending(true);
    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === "inspiration" && value) payload.append(key, value);
        else if (key !== "inspiration") payload.append(key, String(value));
      });
      payload.append("type", "reservation");
      payload.append("language", language);
      const response = await fetch(endpoint, { method: "POST", body: payload });
      if (!response.ok) throw new Error(`Request service responded with ${response.status}`);
      setSent(true);
    } catch (error) {
      console.error("ArtMonie request submission failed:", error);
      setFormError(t.submitError);
    } finally {
      setSending(false);
    }
  };

  const submitContact = async (event) => {
    event.preventDefault();
    setContactStatus("");
    if (!endpoint) {
      setContactStatus(t.configError);
      return;
    }
    const payload = new FormData();
    payload.append("type", "contact");
    payload.append("email", contactEmail);
    payload.append("message", contactMessage);
    payload.append("language", language);
    try {
      const response = await fetch(endpoint, { method: "POST", body: payload });
      if (!response.ok) throw new Error(`Request service responded with ${response.status}`);
      setContactStatus(t.sentText);
      setContactEmail("");
      setContactMessage("");
    } catch (error) {
      console.error("ArtMonie contact submission failed:", error);
      setContactStatus(t.submitError);
    }
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const stepTitles = [t.contactStep, t.projectStep, t.detailsStep, t.reviewStep];
  const detailProduct = selectedProduct ? localizedProduct(selectedProduct, language) : null;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(t.whatsappMessage)}`;

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label={t.homeAria}>
          <span className="wordmark-name">ARTMONIE</span>
          <span className="wordmark-tag">{t.brandTag}</span>
        </a>
        <button className="mobile-toggle" aria-label={menuOpen ? t.close : t.menu} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label={t.navAria}>
          {["home", "creations", "histoire", "contact"].map((id, index) => (
            <button key={id} onClick={() => scrollTo(id)}>{t.nav[index]}</button>
          ))}
          <button className="nav-cta" onClick={() => openRequest()}>{t.personalize}<ArrowUpRight size={14} /></button>
        </nav>
        <label className="language-select">
          <span className="sr-only">{t.language}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={t.language}>
            <option value="fr">FR</option><option value="it">IT</option><option value="es">ES</option><option value="en">EN</option><option value="ar">عربي</option>
          </select>
          <ChevronDown size={12} />
        </label>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image-wrap">
            <img src={`${import.meta.env.BASE_URL}images/candles-clean.jpg`} alt="Collection de bougies ArtMonie, mise en scène dans la lumière" />
            <div className="hero-image-shade" />
          </div>
          <div className="hero-content">
            <div className="eyebrow hero-eyebrow"><span />{t.intro}</div>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <div className="hero-actions">
              <button className="button button-dark" onClick={() => scrollTo("creations")}>{t.discover}<ArrowRight size={15} /></button>
              <button className="button button-ghost" onClick={() => openRequest()}>{t.personalize}<ArrowUpRight size={15} /></button>
            </div>
          </div>
          <button className="hero-scroll" onClick={() => scrollTo("creations")}><ArrowDown size={15} />{t.scroll}</button>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="collection section-pad" id="creations">
          <div className="section-heading">
            <div><div className="eyebrow"><span />{t.collectionEyebrow}</div><h2>{t.collectionTitle}</h2><p>{t.collectionText}</p></div>
            <button className="text-link desktop-link" onClick={() => { setCategory("tous"); document.getElementById("collection-grid")?.scrollIntoView({ behavior: "smooth" }); }}>{t.all}<ArrowRight size={15} /></button>
          </div>
          <div className="filter-list" role="group" aria-label={t.filterAria}>
            {categories[language].map(([id, label]) => <button key={id} className={category === id ? "filter-chip selected" : "filter-chip"} onClick={() => setCategory(id)}>{label}</button>)}
          </div>
          <div className="product-grid" id="collection-grid">
            {filtered.map((product, index) => {
              const item = localizedProduct(product, language);
              return (
              <article className={`product-card card-${index + 1}`} key={product.id}>
                <button className="product-image-button" onClick={() => showProduct(product)} aria-label={`${t.discoverVerb} ${item.name}`}>
                  <ProductImage product={item} />
                  <span className="product-arrow"><ArrowUpRight size={18} /></span>
                </button>
                <div className="product-meta"><span>{item.categoryLabel}</span><span>{t.fromPrice}</span></div>
                <button className="product-name" onClick={() => showProduct(product)}>{item.name}</button>
                <p>{item.subtitle}</p>
                <button className="product-story-link" onClick={() => showProduct(product)}><Heart size={13} />{t.storyLabel}<ArrowRight size={13} /></button>
              </article>
            );})}
          </div>
          <div className="collection-bottom">
            <span>01 — 04</span><div className="collection-line" /><button className="text-link" onClick={() => openRequest()}>{t.all}<ArrowRight size={15} /></button>
          </div>
        </section>

        <section className="story-band">
          <div className="story-visual">
            <ProductImage product={products[1]} />
            <div className="story-visual-caption"><Flower2 size={17} /> {t.storyCaption}</div>
          </div>
          <div className="story-copy">
            <div className="eyebrow"><span />{t.storyEyebrow}</div>
            <h2>{t.storyTitle}</h2>
            <p>{t.storyText}</p>
            <blockquote>{t.quote}</blockquote>
            <button className="text-link" onClick={() => openRequest()}>{t.storyLink}<ArrowRight size={15} /></button>
            <span className="story-decoration">A</span>
          </div>
        </section>

        <section className="process section-pad">
          <div className="process-intro">
            <div className="eyebrow"><span />{t.processEyebrow}</div>
            <h2>{t.processTitle}</h2>
            <p>{t.formIntro}</p>
          </div>
          <div className="steps-grid">
            {t.steps.map(([number, title, description], index) => (
              <article className="step-card" key={number}>
                <span className="step-number">{number}</span>
                <div className="step-icon">{index === 0 ? <Sparkles /> : index === 1 ? <MessageCircle /> : index === 2 ? <Flower2 /> : <Check />}</div>
                <h3>{title}</h3><p>{description}</p>
                {index < 3 && <ArrowRight className="step-arrow" size={16} />}
              </article>
            ))}
          </div>
          <button className="button button-outline" onClick={() => openRequest()}>{t.personalize}<ArrowRight size={15} /></button>
        </section>

        <section className="maker-section" id="histoire">
          <div className="maker-image">
            <ProductImage product={products[0]} />
            <span className="maker-stamp">ART<br />MONIE</span>
            <span className="maker-photo-note">{t.makerPhotoNote}</span>
          </div>
          <div className="maker-copy">
            <div className="eyebrow"><span />{t.makerEyebrow}</div>
            <h2>{t.makerTitle}</h2>
            <p>{t.makerText}</p>
            <p className="maker-placeholder">{t.makerPlaceholder}</p>
            <button className="text-link" onClick={() => scrollTo("contact")}>{t.makerLink}<ArrowRight size={15} /></button>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-lead">
            <div className="eyebrow"><span />{t.contactEyebrow}</div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="contact-details">
              <a href="#contact"><span className="contact-icon">@</span><span><small>{t.emailLabel}</small><strong>{t.emailPlaceholder}</strong></span></a>
              <a href={whatsappHref} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={16} /></span><span><small>{t.whatsappLabel}</small><strong>{t.phonePlaceholder}</strong></span><ArrowUpRight size={14} /></a>
              <a href="https://www.instagram.com/artmonieluxury_candles/" target="_blank" rel="noreferrer"><span className="contact-icon"><Instagram size={16} /></span><span><small>{t.instagramLabel}</small><strong>@artmonieluxury_candles</strong></span><ArrowUpRight size={14} /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="contact-form-heading"><Flower2 size={18} /><h3>{t.contactForm}</h3></div>
            <label>{t.email}<input type="email" name="contact-email" required value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} placeholder={t.emailPlaceholder} /></label>
            <label>{t.message}<textarea value={contactMessage} onChange={(event) => setContactMessage(event.target.value)} required rows="4" placeholder={t.contactText} /></label>
            <button className="button button-dark" type="submit">{t.contactButton}<ArrowRight size={15} /></button>
            {contactStatus && <p className="form-feedback" role="status">{contactStatus}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-mark" href="#home">ARTMONIE<span>✳</span></a>
        <p>{t.footerNote}</p>
        <div><button onClick={() => setAdminOpen(true)}><LockKeyhole size={13} />{t.admin}</button><span>© ArtMonie</span></div>
      </footer>

      <a className="whatsapp-float" href={whatsappHref} target="_blank" rel="noreferrer" aria-label={t.whatsappAria}><MessageCircle size={21} /><span>{t.whatsappLabel}</span></a>

      {selectedProduct && (
        <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeProduct(); }}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
            <button className="modal-close" onClick={closeProduct} aria-label={t.close}><X size={19} /></button>
            <div className="modal-product-image"><ProductImage product={detailProduct} /></div>
            <div className="modal-product-copy">
              <div className="eyebrow"><span />{detailProduct.categoryLabel}</div>
              <h2 id="product-modal-title">{detailProduct.name}</h2>
              <p>{detailProduct.subtitle}</p>
              <div className="story-label">{t.storyLabel}<span>✳</span></div>
              <blockquote>{detailProduct.story}</blockquote>
              <p className="demo-note">{t.demo}</p>
              <h3>{t.options}</h3>
              <div className="option-tags">{detailProduct.options.map((option) => <span key={option}>{option}</span>)}</div>
              <div className="modal-price">{t.fromPrice}</div>
              <div className="modal-buttons">
                <button className="button button-dark" onClick={() => openRequest(selectedProduct)}>{t.custom}<ArrowRight size={15} /></button>
                <button className="button button-outline" onClick={() => openRequest(selectedProduct)}>{t.reserve}</button>
              </div>
            </div>
          </section>
        </div>
      )}

      {formOpen && (
        <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false); }}>
          <section className="request-modal" role="dialog" aria-modal="true" aria-labelledby="request-title">
            <button className="modal-close" onClick={() => setFormOpen(false)} aria-label={t.close}><X size={19} /></button>
            {!sent ? <>
              <div className="eyebrow"><span />{t.requestTitle}</div>
              <h2 id="request-title">{t.formTitle}</h2>
              <p className="request-intro">{t.formIntro}</p>
              <div className="step-progress" aria-label={`${t.reviewStep}: ${formStep + 1} / 4`}>
                {stepTitles.map((title, index) => <div key={title} className={index <= formStep ? "progress-item active" : "progress-item"}><span>{index < formStep ? <Check size={12} /> : index + 1}</span><small>{title}</small></div>)}
              </div>
              <form onSubmit={formStep === 3 ? submitRequest : (event) => { event.preventDefault(); nextStep(); }}>
                {formStep === 0 && <div className="form-grid">
                  <label>{t.name} *<input autoComplete="name" value={form.name} onChange={(e) => updateForm("name", e.target.value)} required /></label>
                  <label>{t.email} *<input type="email" autoComplete="email" value={form.email} onChange={(e) => updateForm("email", e.target.value)} required /></label>
                  <label className="full-field">{t.phone}<input type="tel" autoComplete="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} /></label>
                </div>}
                {formStep === 1 && <div className="form-grid">
                  <label className="full-field">{t.candle} *<select value={form.candle} onChange={(e) => updateForm("candle", e.target.value)} required><option value="">—</option>{products.map((p) => <option key={p.id}>{localizedProduct(p, language).name}</option>)}<option value={t.otherIdea}>{t.otherIdea}</option></select></label>
                  <label>{t.occasion} *<input value={form.occasion} onChange={(e) => updateForm("occasion", e.target.value)} placeholder={t.occasionPlaceholder} required /></label>
                  <label>{t.quantity} *<input type="number" min="1" value={form.quantity} onChange={(e) => updateForm("quantity", e.target.value)} required /></label>
                </div>}
                {formStep === 2 && <div className="form-grid">
                  <label>{t.color}<input value={form.color} onChange={(e) => updateForm("color", e.target.value)} /></label>
                  <label>{t.fragrance}<input value={form.fragrance} onChange={(e) => updateForm("fragrance", e.target.value)} /></label>
                  <label>{t.dedication}<input value={form.dedication} onChange={(e) => updateForm("dedication", e.target.value)} /></label>
                  <label>{t.packaging}<input value={form.packaging} onChange={(e) => updateForm("packaging", e.target.value)} /></label>
                  <label>{t.desiredDate}<input type="date" value={form.desiredDate} onChange={(e) => updateForm("desiredDate", e.target.value)} /></label>
                  <label>{t.delivery}<select value={form.delivery} onChange={(e) => updateForm("delivery", e.target.value)}>{t.deliveryOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
                  <label className="full-field story-field">{t.story}<textarea rows="3" value={form.story} onChange={(e) => updateForm("story", e.target.value)} /></label>
                  <label className="full-field upload-field">{t.inspiration}<input type="file" accept="image/*" onChange={(e) => updateForm("inspiration", e.target.files?.[0] || null)} /></label>
                  <label className="privacy-check full-field"><input type="checkbox" checked={form.privacy} onChange={(e) => updateForm("privacy", e.target.checked)} /><span>{t.privacy} <small>{t.privacyNotice}</small></span></label>
                </div>}
                {formStep === 3 && <div className="review-list">
                  {[["contactStep", `${form.name} · ${form.email} · ${form.phone || "—"}`, 0], ["projectStep", `${form.candle} · ${form.occasion} · ${form.quantity}`, 1], ["detailsStep", [form.color, form.fragrance, form.dedication, form.packaging, form.desiredDate, form.delivery, form.story, form.inspiration?.name].filter(Boolean).join(" · ") || "—", 2]].map(([labelKey, value, target]) => <div className="review-row" key={labelKey}><div><small>{t[labelKey]}</small><p>{value}</p></div><button type="button" onClick={() => setFormStep(target)}>{t.edit}</button></div>)}
                  <label className="privacy-check"><input type="checkbox" checked={form.privacy} onChange={(e) => updateForm("privacy", e.target.checked)} /><span>{t.privacy}<small>{t.privacyNotice}</small></span></label>
                  <p className="request-disclaimer">{t.sentText}</p>
                </div>}
                {formError && <p className="form-feedback error" role="alert">{formError}</p>}
                <div className="form-actions">
                  {formStep > 0 && <button className="button button-outline" type="button" onClick={() => { setFormError(""); setFormStep((step) => step - 1); }}><ChevronLeft size={15} />{t.back}</button>}
                  {formStep < 3 ? <button className="button button-dark" type="submit">{t.next}<ChevronRight size={15} /></button> : <button className="button button-dark" type="submit" disabled={sending}>{sending ? "…" : t.send}<ArrowRight size={15} /></button>}
                </div>
              </form>
            </> : <div className="success-panel">
              <div className="success-icon"><Check size={24} /></div><div className="eyebrow"><span />{t.sent}</div><h2>{t.sent}</h2><p>{t.sentText}</p><button className="button button-dark" onClick={() => setFormOpen(false)}>{t.close}<Check size={15} /></button>
            </div>}
          </section>
        </div>
      )}

      {adminOpen && <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAdminOpen(false); }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-title"><button className="modal-close" onClick={() => setAdminOpen(false)} aria-label={t.close}><X size={19} /></button><div className="admin-lock"><LockKeyhole size={22} /></div><div className="eyebrow"><span />{t.admin}</div><h2 id="admin-title">{t.adminTitle}</h2><p>{t.adminWarning}</p><div className="admin-list">{t.adminList}</div><button className="button button-outline" onClick={() => setAdminOpen(false)}>{t.close}</button></section></div>}
    </div>
  );
}

export default App;
