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
  intro: "xmass.jpg",
  result: "xmass.jpg"
};

// Deze instellingen zijn beschikbaar voor spelers. De huidige app gebruikt
// speak, showCodeAfterQuestion en skipCodeGate; de overige instellingen zijn behouden.
const DEFAULT_RULES = {
  mustAnswer: true,
  lockSeconds: 3,
  hideNextWhileLocked: false,
  canChangeAnswer: true,
  fadeImage: true,
  fadeSeconds: 1.2,
  fadeDelaySeconds: 0,
  speak: false,
  showCodeAfterQuestion: false,
  skipCodeGate: false
};

const PLAYERS = [
  { name: "Kaj",     photo: "kaj.gif",     rules: { speak: true } },
  { name: "Luuk",    photo: "luuk.gif",    rules: { speak: true } },
  { name: "Ilonka",  photo: "ilonka.gif" },
  { name: "Carmen",  photo: "carmen.gif" },
  {
    name: "Ferran",
    photo: "ferran.gif",
    rules: {
      mustAnswer: false,
      lockSeconds: 0,
      fadeImage: false,
      showCodeAfterQuestion: true,
      skipCodeGate: true
    }
  }
];

// =====================================================
// ❓ VRAGEN (21 unieke vragen met behoud van bestaande media)
// image: bestandsnaam; laat leeg ("") voor geen afbeelding.
// correctIndex: 0 = eerste antwoord, 1 = tweede, enzovoort.
// =====================================================
const QUESTIONS = [
  { vraag: "Wie is het jongste?", image: "jong.jpg", antwoorden: ["Luuk", "Ferran", "Ilonka", "Kaj"], correctIndex: 0, uitleg: "Luuk is het laatst van ons geboren." },
  { vraag: "Wie is het langste?", image: "lang.jpg", antwoorden: ["Luuk", "Ferran", "Ilonka", "Kaj"], correctIndex: 1, uitleg: "Ferran is het langste; de rest volgt op gepaste afstand." },
  { vraag: "Wie is het oudste?", image: "oud.jpg", antwoorden: ["Carmen", "Ilonka", "Ferran", "Kaj"], correctIndex: 1, uitleg: "één oma is als eerste van ons geboren. Lang, lang geleden." },
  { vraag: "Van wie is dit skateboard?", image: "skateboard.jpg", antwoorden: ["Ilonka", "Luuk", "Ferran", "Kaj"], correctIndex: 2, uitleg: "Oome Ferran natuurlijk." },
  { vraag: "Wie heeft dit getekent?", image: "tekening.jpg", antwoorden: ["Ferran", "Luuk", "Ilonka", "Kaj"], correctIndex: 1, uitleg: "Luuk Van Gogh 👨‍🎨" },
  {
    vraag: "Hoe oud is Oome Ferran?",
    image: "ferran.jpg",
    antwoorden: ["17", "27", "37", "47"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Oome Ferran is 27 jaar oud."
  },
  {
    vraag: "Hoeveel kroketten heeft Oome Ferran op in zijn leven?",
    image: "kroket.jpg",
    antwoorden: ["Meer dan 2", "Meer dan 20", "Meer dan 200", "Meer dan 2000"],
    antwoordImages: [],
    correctIndex: 3,
    uitleg: "Meer dan 2000 kroketten — een echt record!"
  },
  {
    vraag: "Wat is de hoofdstad van Nederland?",
    image: "amsterdam.jpg",
    antwoorden: ["Alkmaar", "Haarlem", "Amsterdam", "Den Haag"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Amsterdam is de hoofdstad van Nederland."
  },
  {
    vraag: "Hoe heet een kerstboom ook wel?",
    image: "kerstboom.jpg",
    antwoorden: ["Spar", "Eik", "Cipres", "Palmboom"],
    antwoordImages: [],
    correctIndex: 0,
    uitleg: "In Nederland is een kerstboom meestal een spar (zoals een Nordmann-spar of fijnspar)."
  },
  {
    vraag: "Welke film gaat over een jongen die alleen thuis blijft met Kerst?",
    image: "home_alone.jpg",
    antwoorden: ["Elf", "Home Alone", "Cars", "Frozen"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "In Home Alone verdedigt Kevin zijn huis tegen twee boeven."
  },
  {
    vraag: "Welk getal hoort bij de banaan in deze som?",
    image: "fruit2.jpg",
    antwoorden: ["5", "6", "7", "8"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Druiven zijn 22. 22 − 15 = 7, dus de banaan is 7."
  },
  {
    vraag: "Wat is de uitkomst van deze fruitsom?",
    image: "fruit1.jpg",
    antwoorden: ["18", "19", "20", "21"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Uit de sommen volgt: sinaasappel = 9 en ananas = 11. Samen is dat 20."
  },
  {
    vraag: "Welke kubus krijg je als je dit vouwblad dichtvouwt?",
    image: "vraag2.png",
    antwoorden: ["Kubus A", "Kubus B", "Kubus C", "Kubus D"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Kubus B heeft de juiste zijden op de goede plek."
  },
  {
    vraag: "Welk dier rent het allerhardst op het land?",
    image: "jachtluipaard.jpg",
    antwoorden: ["Paard", "Jachtluipaard", "Hond", "Kangoeroe"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Een jachtluipaard is het snelste landdier."
  },
  {
    vraag: "Hoeveel seconden zitten er in 1 minuut?",
    image: "klok_60.jpg",
    antwoorden: ["30", "60", "90", "100"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "1 minuut is 60 seconden."
  },
  {
    vraag: "Hoe heet de groene broer van Mario?",
    image: "luigi.jpg",
    antwoorden: ["Wario", "Luigi", "Toad", "Yoshi"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "De broer van Mario heet Luigi."
  },
  {
    vraag: "Welke kleur krijg je als je rood en geel mengt?",
    image: "rood_geel_oranje.jpg",
    antwoorden: ["Paars", "Oranje", "Groen", "Blauw"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Rood en geel samen is oranje."
  },
  {
    vraag: "Waar zijn we nu?",
    image: "amsterdam.jpg",
    antwoorden: ["Brabant", "Noord-Holland", "Overijssel", "Utrecht"],
    antwoordImages: [],
    correctIndex: 3,
    uitleg: "We zijn nu in Utrecht."
  },
  {
    vraag: "Wat is dit?",
    image: "starbucks.jpg",
    antwoorden: ["Burger King", "Starbucks", "McDonald's", "Tankstation"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Dit is het logo van Starbucks."
  },
  {
    vraag: "Wat is dit?",
    image: "mcdonalds.jpg",
    antwoorden: ["Burger King", "Starbucks", "McDonald's", "Tankstation eten"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Dit is het logo van McDonald's."
  },
  {
    vraag: "Wat is dit?",
    image: "vogelbekdier.jpg",
    antwoorden: ["Krokodil", "Bever", "Vogelbekdier", "Otter"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Een vogelbekdier heeft een snavel en legt eieren."
  },
  {
    vraag: "Wie is het snelste?",
    image: "chars2.jpg",
    antwoorden: ["Mario", "Pikachu", "Sonic", "Luigi"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Sonic is supersnel!"
  }
];

// Eén geheime tweecijferige code per vraag (22 vragen = 22 codes).
const FERRAN_CODES = [
  "27", "84", "19", "63", "45", "92", "38", "71", "56", "24",
  "87", "31", "69", "14", "53", "96", "42", "75", "18", "60",
  "83", "29"
];

// Controleer direct of de code-lijst en vragenlijst even lang zijn.
if (FERRAN_CODES.length !== QUESTIONS.length) {
  throw new Error(`Configuratiefout: ${QUESTIONS.length} vragen, maar ${FERRAN_CODES.length} geheime codes.`);
}
