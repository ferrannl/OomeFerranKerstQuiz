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
// speak en showCodeAfterQuestion; de overige instellingen zijn behouden.
const DEFAULT_RULES = {
  mustAnswer: true,
  lockSeconds: 3,
  hideNextWhileLocked: false,
  canChangeAnswer: true,
  fadeImage: true,
  fadeSeconds: 1.2,
  fadeDelaySeconds: 0,
  speak: false,
  showCodeAfterQuestion: false
};

const PLAYERS = [
  { name: "Kaj",     photo: "kaj.gif",     rules: { speak: true } },
  { name: "Luuk",    photo: "luuk.gif",    rules: { speak: true } },
  { name: "Ilonka",  photo: "ilonka.gif" },
  { name: "Carmen",  photo: "carmen.gif" },
  {
    name: "Ferran",
    photo: "ferran.gif",
    rules: { mustAnswer: false, lockSeconds: 0, fadeImage: false, showCodeAfterQuestion: true }
  }
];

// =====================================================
// ❓ VRAGEN (24 vragen met behoud van bestaande media)
// image: bestandsnaam; laat leeg ("") voor geen afbeelding.
// correctIndex: 0 = eerste antwoord, 1 = tweede, enzovoort.
// =====================================================
const QUESTIONS = [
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
    antwoorden: ["Utrecht", "Amsterdam", "Rotterdam", "Den Haag"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Amsterdam is de hoofdstad van Nederland."
  },
  {
    vraag: "Wat hoort het meest bij Kerstmis?",
    image: "kerstboom.jpg",
    antwoorden: ["Lichtjes in de boom", "Grasmaaien", "Zonnebrand smeren", "Schaatsen op het strand"],
    antwoordImages: [],
    correctIndex: 0,
    uitleg: "Een kerstboom met lichtjes hoort bij de feestdagen."
  },
  {
    vraag: "Wat zeg je tegen iemand die jarig is met Kerst?",
    image: "verjaardag_kerst.jpg",
    antwoorden: ["Fijne verjaardag en vrolijk kerstfeest", "Gelukkig Pasen", "Prettige vakantie", "Fijne Sinterklaas"],
    antwoordImages: [],
    correctIndex: 0,
    uitleg: "Gefeliciteerd met je verjaardag én fijne kerstdagen!"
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
    vraag: "Welk figuur kun je NIET in één keer tekenen zonder je pen op te tillen?",
    image: "vraag5.png",
    antwoorden: ["A", "B", "C", "D"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Bij C lukt het niet in één vloeiende lijn."
  },
  {
    vraag: "Welk getal hoort bij de banaan in deze som?",
    image: "fruit2.jpg",
    antwoorden: ["5", "6", "7", "8"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "De banaan staat hier voor 7."
  },
  {
    vraag: "Wat is de uitkomst van deze fruitsom?",
    image: "fruit1.jpg",
    antwoorden: ["18", "19", "20", "21"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Samen is dit 20."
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
    vraag: "Wie is het jongste?",
    image: "jong.jpg",
    antwoorden: ["Luuk", "Ferran", "Richard", "Kaj"],
    antwoordImages: [],
    correctIndex: 0,
    uitleg: "Luuk is het laatst van ons geboren."
  },
  {
    vraag: "Wie is het langste?",
    image: "lang.jpg",
    antwoorden: ["Luuk", "Ferran", "Richard", "Kaj"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Ferran is het langste; Richard is volgens de grap slechts 1,73 m."
  },
  {
    vraag: "Wie is het oudste?",
    image: "oud.jpg",
    antwoorden: ["Carmen", "Ilonka", "Richard", "Ferran"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "één oma is als eerste van ons geboren. Lang, lang geleden."
  },
  {
    vraag: "Van wie is dit skateboard?",
    image: "skateboard.jpg",
    antwoorden: ["Richard", "Luuk", "Ferran", "Kaj"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Oome Ferran natuurlijk."
  },
  {
    vraag: "Wie heeft deze kunstwerken gemaakt?",
    image: "tekening.jpg",
    antwoorden: ["Richard", "Luuk", "Ferran", "Kaj"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Luuk Van Gogh 👨‍🎨"
  },
  {
    vraag: "Wat is de lievelingskleur van Oome Ferran?",
    image: "zwart.jpeg",
    antwoorden: ["Blauw", "Wit", "Zwart", "Rood"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "🖤 dezelfde kleur waar één oma van houdt."
  },
  {
    vraag: "Wie eet het gezondst?",
    image: "koken2.jpg",
    antwoorden: ["Kaj", "Richard", "Luuk", "Ilonka"],
    antwoordImages: [],
    correctIndex: 3,
    uitleg: "één oma is al meer dan 6kg afgevallen en past haar broeken niet meer! 👏"
  },
  {
    vraag: "Wat voor een soort boom is een kerstboom?",
    image: "kerstboom.jpg",
    antwoorden: ["Spar", "Palmboom", "Eik", "Denneboom"],
    antwoordImages: [],
    correctIndex: 0,
    uitleg: `In Nederland zijn kerstbomen meestal een spar.

Veel verkochte soorten:
- Fijnspar
- Nordmann-spar
- Servische spar`
  },
  {
    vraag: "Wat is de waarde van de banaan?",
    image: "fruit2.jpg",
    antwoorden: ["5", "6", "7", "8"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Druiven zijn 22. 22 − 15 = 7, dus de banaan is 7."
  },
  {
    vraag: "Wat is het juiste antwoord?",
    image: "fruit1.jpg",
    antwoorden: ["18", "19", "20", "21"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Uit de sommen volgt: sinaasappel = 9 en ananas = 11. Samen is dat 20."
  }
];

// Eén geheime tweecijferige code per vraag (24 vragen = 24 codes).
const FERRAN_CODES = [
  "27", "84", "19", "63", "45", "92", "38", "71", "56", "24",
  "87", "31", "69", "14", "53", "96", "42", "78", "25", "61",
  "33", "58", "72", "16"
];

// Controleer direct of de code-lijst en vragenlijst even lang zijn.
if (FERRAN_CODES.length !== QUESTIONS.length) {
  throw new Error(`Configuratiefout: ${QUESTIONS.length} vragen, maar ${FERRAN_CODES.length} geheime codes.`);
}