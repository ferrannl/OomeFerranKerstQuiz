// =====================================================
// config.js — Oome Ferran Kerstquiz 🎄
// 20 vragen: 5 dieren, 5 landen/geografie, 5 games en 5 reken/puzzels.
// =====================================================

const TEXTS = {
  pageTitle: "🎄 Oome Ferran Kerstquiz 🎅",
  heading: "Oome Ferran Kerstquiz",
  whoAreYou: "Wie ben jij?",
  chooseNote: "Kies jezelf en start wanneer je klaar bent",
  noRushNote: "Gezellig samen spelen — jong en oud kan meedoen!",
  changeNote: "Je kunt je antwoord altijd nog aanpassen. (Niet vals spelen!)",
  startBtn: "START DE KERSTQUIZ",
  backBtn: "Terug",
  nextBtn: "VOLGENDE",
  resultBtn: "RESULTAAT",
  correct: "✅ Goed!",
  wrong: "❌ Helaas!",
  correctAnswerLabel: "Juiste antwoord:",
  explanationLabel: "Wist je dat?",
  unanswered: "Niet beantwoord",
  scoreTitle: "🎄 Oome Ferran Kerstquiz — Score",
  resultLine: "{name}, je had {good} goed en {bad} fout. Fijne kerst! 🎅"
};

const IMAGES = {
  intro: "fam.jpg",   // Familiefoto op het startscherm
  result: "xmas.gif"  // Kerstafbeelding op het eindscherm
};

const DEFAULT_RULES = {
  mustAnswer: true,
  lockSeconds: 3,
  hideNextWhileLocked: false,
  canChangeAnswer: true,
  fadeImage: true,
  fadeSeconds: 1.2,
  fadeDelaySeconds: 0,
  speak: false
};

const PLAYERS = [
  { name: "Kaj",     photo: "kaj.gif",     rules: { speak: true } },
  { name: "Luuk",    photo: "luuk.gif",    rules: { speak: true } },
  { name: "Ilonka",  photo: "ilonka.gif" },
  { name: "Carmen",  photo: "carmen.gif" },
  { name: "Ferran",  photo: "ferran.gif",  rules: { mustAnswer: false, lockSeconds: 0, fadeImage: false } }
];

// =====================================================
// 🎁 VRAGEN — precies 5 per categorie
// =====================================================
const QUESTIONS = [
  // 🐾 DIEREN (1–5)
  {
    vraag: "Welk dier staat erom bekend dat het niet achteruit kan lopen?",
    image: "",
    antwoorden: ["Kangoeroe", "Olifant", "Pinguïn", "Kameel"],
    correctIndex: 0,
    uitleg: "Een kangoeroe kan niet makkelijk achteruit bewegen. Daarom staat hij ook op het Australische wapen!"
  },
  {
    vraag: "Welk dier heeft acht armen?",
    image: "",
    antwoorden: ["Inktvis", "Krab", "Dolfijn", "Zeester"],
    correctIndex: 0,
    uitleg: "Een octopus heeft acht armen. In het Nederlands wordt hij ook wel een achtarmige inktvis genoemd."
  },
  {
    vraag: "Welk dier is het grootste landdier?",
    image: "",
    antwoorden: ["Neushoorn", "Afrikaanse olifant", "Nijlpaard", "Giraf"],
    correctIndex: 1,
    uitleg: "De Afrikaanse olifant is het grootste dier dat op het land leeft."
  },
  {
    vraag: "Welk dier slaapt vaak hangend ondersteboven?",
    image: "",
    antwoorden: ["Vleermuis", "Eekhoorn", "Uil", "Wasbeer"],
    correctIndex: 0,
    uitleg: "Vleermuizen hangen vaak ondersteboven aan hun poten als ze rusten."
  },
  {
    vraag: "Welk dier staat bekend om zijn zwart-witte strepen?",
    image: "",
    antwoorden: ["Panda", "Zebra", "Das", "Pinguïn"],
    correctIndex: 1,
    uitleg: "Elke zebra heeft een eigen patroon van zwart-witte strepen — net als een vingerafdruk!"
  },

  // 🌍 LANDEN & GEOGRAFIE (6–10)
  {
    vraag: "Wat is de hoofdstad van Nederland?",
    image: "",
    antwoorden: ["Rotterdam", "Utrecht", "Amsterdam", "Den Haag"],
    correctIndex: 2,
    uitleg: "Amsterdam is de hoofdstad. De regering en het parlement zitten in Den Haag."
  },
  {
    vraag: "In welk land staat de Eiffeltoren?",
    image: "",
    antwoorden: ["Italië", "Frankrijk", "Spanje", "Duitsland"],
    correctIndex: 1,
    uitleg: "De Eiffeltoren staat in Parijs, de hoofdstad van Frankrijk."
  },
  {
    vraag: "Welk land heeft de vorm van een laars?",
    image: "",
    antwoorden: ["Griekenland", "Portugal", "Italië", "Noorwegen"],
    correctIndex: 2,
    uitleg: "Italië lijkt op een laars die tegen een voetbal schopt — Sicilië lijkt het balletje!"
  },
  {
    vraag: "Op welk continent ligt Egypte?",
    image: "",
    antwoorden: ["Azië", "Zuid-Amerika", "Afrika", "Europa"],
    correctIndex: 2,
    uitleg: "Het grootste deel van Egypte ligt in Noord-Afrika."
  },
  {
    vraag: "Welke oceaan ligt tussen Europa en Amerika?",
    image: "",
    antwoorden: ["Indische Oceaan", "Atlantische Oceaan", "Stille Oceaan", "Noordelijke IJszee"],
    correctIndex: 1,
    uitleg: "De Atlantische Oceaan ligt tussen onder andere Europa en Noord-Amerika."
  },

  // 🎮 COMPUTERSPELLEN & KARAKTERS (11–15)
  {
    vraag: "Hoe heet de loodgieter met de rode pet uit de Nintendo-spellen?",
    image: "",
    antwoorden: ["Sonic", "Mario", "Luigi", "Kirby"],
    correctIndex: 1,
    uitleg: "Mario is een van de bekendste gamepersonages. Zijn broer heet Luigi."
  },
  {
    vraag: "Welk blokkerig spel draait om bouwen en overleven?",
    image: "",
    antwoorden: ["Minecraft", "Tetris", "FIFA", "Mario Kart"],
    correctIndex: 0,
    uitleg: "In Minecraft bouw je met blokken, verzamel je spullen en kun je op avontuur gaan."
  },
  {
    vraag: "Welk blauw gamepersonage staat bekend om zijn supersnelle rennen?",
    image: "",
    antwoorden: ["Pikachu", "Sonic", "Yoshi", "Donkey Kong"],
    correctIndex: 1,
    uitleg: "Sonic the Hedgehog is de razendsnelle blauwe egel van SEGA."
  },
  {
    vraag: "Hoe heet het gele figuurtje dat bolletjes eet in een doolhof?",
    image: "",
    antwoorden: ["Pac-Man", "Kirby", "Wario", "Creeper"],
    correctIndex: 0,
    uitleg: "Pac-Man eet puntjes in een doolhof en probeert de spoken te ontwijken."
  },
  {
    vraag: "Welke Pokémon is geel en kan elektrische schokken geven?",
    image: "",
    antwoorden: ["Charmander", "Squirtle", "Pikachu", "Bulbasaur"],
    correctIndex: 2,
    uitleg: "Pikachu is een elektrische Pokémon en herkenbaar aan zijn rode wangetjes."
  },

  // 🧩 REKENEN & PUZZELS (16–20)
  {
    vraag: "Je hebt 3 kerstbomen met aan elke boom 4 ballen. Hoeveel kerstballen zijn dat samen?",
    image: "",
    antwoorden: ["7", "10", "12", "14"],
    correctIndex: 2,
    uitleg: "3 bomen × 4 ballen = 12 kerstballen."
  },
  {
    vraag: "Wat is de helft van 50?",
    image: "",
    antwoorden: ["20", "25", "30", "15"],
    correctIndex: 1,
    uitleg: "50 gedeeld door 2 is 25."
  },
  {
    vraag: "Een kerstman heeft 10 cadeautjes. Hij geeft er 3 weg. Hoeveel houdt hij over?",
    image: "",
    antwoorden: ["6", "7", "8", "13"],
    correctIndex: 1,
    uitleg: "10 − 3 = 7 cadeautjes."
  },
  {
    vraag: "Welk getal komt hierna: 2, 4, 6, 8, ...?",
    image: "",
    antwoorden: ["9", "10", "11", "12"],
    correctIndex: 1,
    uitleg: "Er komt steeds 2 bij. Na 8 komt dus 10."
  },
  {
    vraag: "Vader Kerst heeft 4 zakken met in elke zak 5 cadeautjes. Hoeveel cadeautjes zijn dat?",
    image: "",
    antwoorden: ["9", "15", "20", "25"],
    correctIndex: 2,
    uitleg: "4 zakken × 5 cadeautjes = 20 cadeautjes. Ho ho ho!"
  }
];


// Geheime tweecijferige codes: één code per vraag, alleen op Ferrans spiekbriefje.
const FERRAN_CODES = ["27", "84", "19", "63", "45", "92", "38", "71", "56", "24", "87", "31", "69", "14", "53", "96", "42", "78", "25", "61"];
