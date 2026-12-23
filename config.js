// =====================================================
// config.js — Oome Ferran Kerstquiz 🎄
// Pas hier de teksten, spelers, afbeeldingen en vragen aan.
// =====================================================

const TEXTS = {
  pageTitle: "🎄 Oome Ferran Kerstquiz 🎅",
  heading: "Oome Ferran Kerstquiz",
  whoAreYou: "Wie ben jij?",
  chooseNote: "Kies jezelf en start wanneer je klaar bent",
  noRushNote: "Goed lezen en niet voorzeggen",
  changeNote: "Je kunt je antwoord NIET meer aanpassen.",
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
  intro: "fam.jpg",
  result: "xmas.gif"
};

// Deze instellingen zijn beschikbaar voor spelers. De huidige app gebruikt
// speak; de overige instellingen zijn alvast behouden voor uitbreidingen.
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
// ❓ VRAGEN
// image: bestandsnaam; laat leeg ("") voor geen afbeelding.
// correctIndex: 0 = eerste antwoord, 1 = tweede, enzovoort.
// =====================================================
const QUESTIONS = [
  {
    vraag: "Hoe oud is één Oma geworden?",
    image: "",
    antwoorden: ["63", "64", "62", "46"],
    correctIndex: 1,
    uitleg: "Oma is 64 jaar geworden! 🎂"
  },
  {
    vraag: "Welke sport doet één oma?",
    image: "",
    antwoorden: ["Dansen", "Zwemmen", "Fietsen", "Tennis"],
    correctIndex: 0,
    uitleg: "Oma houdt van dansen! 💃"
  },
  {
    vraag: "Wat voor werk doet oma?",
    image: "",
    antwoorden: ["Niets", "Achter de kassa", "Tandartsassistente", "Schoonmaakster"],
    correctIndex: 2,
    uitleg: "Oma is tandartsassistente."
  },
  {
    vraag: "Een hiervan kan niet met één lijn getekend worden. Welke is het?",
    image: "vraag5.png",
    antwoorden: ["A", "B", "C", "D"],
    correctIndex: 2,
    uitleg: "Probeer maar!"
  },
  {
    vraag: "Wat is de waarde van de banaan?",
    image: "fruit2.jpg",
    antwoorden: ["5", "6", "7", "8"],
    correctIndex: 2,
    uitleg: "Druiven zijn 22. 22 − 15 = 7, dus de banaan is 7."
  },
  {
    vraag: "Wat is het juiste antwoord?",
    image: "fruit1.jpg",
    antwoorden: ["18", "19", "20", "21"],
    correctIndex: 2,
    uitleg: "Uit de sommen volgt: sinaasappel = 9 en ananas = 11. Samen is dat 20."
  },
  {
    vraag: "Als je het bovenste bouwplaat dichtvouwt tot een kubus, welke van de onderstaande kubussen is dan juist?",
    image: "vraag2.png",
    antwoorden: ["Kubus A", "Kubus B", "Kubus C", "Kubus D"],
    correctIndex: 1,
    uitleg: "Kubus B is de juiste weergave wanneer je het net van de kubus correct dichtvouwt!"
  },
  {
    vraag: "Welk dier staat bekend als de koning van de jungle?",
    image: "",
    antwoorden: ["Olifant", "Leeuw", "Tijger", "Giraffe"],
    correctIndex: 1,
    uitleg: "De leeuw wordt vaak de koning van de dieren genoemd. 🦁"
  },
  {
    vraag: "Hoeveel poten heeft een insect?",
    image: "",
    antwoorden: ["4", "6", "8", "10"],
    correctIndex: 1,
    uitleg: "Insecten hebben zes poten. 🐜"
  },
  {
    vraag: "Wat is het grootste landdier ter wereld?",
    image: "",
    antwoorden: ["Neushoorn", "Nijlpaard", "Gewone olifant", "Giraf"],
    correctIndex: 2,
    uitleg: "De olifant is het grootste dier dat op het land leeft. 🐘"
  },
  {
    vraag: "Welk dier slaapt vaak ondersteboven?",
    image: "",
    antwoorden: ["Vleermuis", "Papegaai", "Eekhoorn", "Luiaard"],
    correctIndex: 0,
    uitleg: "Vleermuizen hangen ondersteboven aan hun poten. 🦇"
  },
  {
    vraag: "Bij welke sport gebruik je een shuttle?",
    image: "",
    antwoorden: ["Tennis", "Badminton", "Squash", "Volleybal"],
    correctIndex: 1,
    uitleg: "Bij badminton sla je met een racket een shuttle heen en weer. 🏸"
  },
  {
    vraag: "Wat zijn dit?",
    image: "takis.jpg",
    antwoorden: ["Doritos", "Takis", "Cheetos", "Pringles"],
    correctIndex: 1,
    uitleg: "Takis zijn pittige snacks. Oome Ferran wil ze al lang proberen."
  },
  {
    vraag: "Wat zijn dit?",
    image: "knikkers.jpg",
    antwoorden: ["Kauwgomballen", "IJsballetjes", "Knikkers", "Kralen"],
    correctIndex: 2,
    uitleg: "Klassiek speelgoed, (helaas) nooit meer terug in de trend gekomen."
  },
  {
    vraag: "Wat is dit?",
    image: "fidgetspinner.jpg",
    antwoorden: ["Slinky", "Voetbal", "Draaiketting", "Fidget spinner"],
    correctIndex: 3,
    uitleg: "Fidget spinners waren ineens overal."
  },
  {
    vraag: "Hoeveel nullen heeft een miljoen?",
    image: "",
    antwoorden: ["4", "5", "6", "7"],
    correctIndex: 2,
    uitleg: "Een miljoen schrijf je als 1.000.000. 🔢"
  },
  {
    vraag: "Wat gebeurt er bij buitenspel?",
    image: "buitenspel.jpg",
    antwoorden: ["Vrije trap", "Inworp", "Spel wordt afgefloten", "Penalty"],
    correctIndex: 2,
    uitleg: "Bij buitenspel fluit de scheidsrechter het spel af. En wat gebeurt er dan...?"
  },
  {
    vraag: "Welke voetbalclub is dit?",
    image: "fcutrecht.jpg",
    antwoorden: ["FC Groningen", "Real Madrid", "FC Utrecht", "FC Barcelona"],
    correctIndex: 2,
    uitleg: "Dit is FC UUUUUUUUUUtrecht! 😄"
  },
  {
    vraag: "Wie is dit?",
    image: "creeper.jpg",
    antwoorden: ["Mario", "Sonic", "Pikachu", "Creeper"],
    correctIndex: 3,
    uitleg: "Dit is een Creeper uit Minecraft. Pas op… 💥 Hij explodeert!"
  },
  {
    vraag: "Hoe heet de sneeuwpop uit Frozen?",
    image: "",
    antwoorden: ["Sven", "Kristoff", "Olaf", "Hans"],
    correctIndex: 2,
    uitleg: "Olaf droomt ervan om in de zomer te leven. ☃️"
  },
  {
    vraag: "Welke kleur heeft het bekende Nintendo-personage Luigi?",
    image: "",
    antwoorden: ["Rood", "Blauw", "Groen", "Geel"],
    correctIndex: 2,
    uitleg: "Luigi draagt meestal groen en is de broer van Mario. 🎮"
  },
  {
    vraag: "Wie is dit?",
    image: "haai.jpg",
    antwoorden: ["Reagea Shark", "Sharktale", "Tralalero tralala", "Jaws"],
    correctIndex: 2,
    uitleg: "Dit is ‘Tralalero tralala’ — ook zo’n bekende meme/AI-afbeelding."
  },
  {
    vraag: "Welke kleur krijg je als je blauw en geel mengt?",
    image: "",
    antwoorden: ["Paars", "Groen", "Oranje", "Bruin"],
    correctIndex: 1,
    uitleg: "Blauw en geel samen maken groen. 🎨"
  },
  {
    vraag: "In welke film speelde hij?",
    image: "zac.jpg",
    antwoorden: ["Harry Potter", "High School Musical", "Gooise Vrouwen", "Camp Rock"],
    correctIndex: 1,
    uitleg: "Mama Carmen wil deze films graag kijken. Zac Efron werd mega bekend door High School Musical."
  },
  {
    vraag: "In welke film speelde hij?",
    image: "david.jpg",
    antwoorden: ["Dukes of Hazzard", "Flodder", "The Godfather", "SpongeBob SquarePants"],
    correctIndex: 3,
    uitleg: "In de eerste SpongeBob-film komt David Hasselhoff (als zichzelf) te hulp."
  },
  {
    vraag: "Wat is de officiële hoofdstad van Nederland?",
    image: "",
    antwoorden: ["Rotterdam", "Den Haag", "Utrecht", "Amsterdam"],
    correctIndex: 3,
    uitleg: "Amsterdam is de hoofdstad van Nederland, hoewel de regering in Den Haag zit. 🇳🇱"
  }
];

// Eén geheime tweecijferige code per vraag (26 vragen = 26 codes).
const FERRAN_CODES = [
  "27", "84", "19", "63", "45", "92", "38", "71", "56", "24",
  "87", "31", "69", "14", "53", "96", "42", "78", "25", "61",
  "33", "58", "72", "16", "90", "47"
];

// Controleer direct of de code-lijst en vragenlijst even lang zijn.
if (FERRAN_CODES.length !== QUESTIONS.length) {
  throw new Error(`Configuratiefout: ${QUESTIONS.length} vragen, maar ${FERRAN_CODES.length} geheime codes.`);
}
