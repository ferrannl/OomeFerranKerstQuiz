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
// ❓ VRAGEN (26 nieuwe vragen met behoud van bestaande media)
// =====================================================
const QUESTIONS = [
  {
    vraag: "Welke kersttraditie is het meest typisch voor de feestdagen?",
    image: "",
    antwoorden: ["Lichtjes in de boom", "Grasmaaien", "Zonnebrand smeren", "Schaatsen op het strand"],
    correctIndex: 0,
    uitleg: "Een verlichte kerstboom hoort voor velen bij de gezelligste tradities."
  },
  {
    vraag: "Wat zeggen we meestal als iemand op 25 december jarig is?",
    image: "",
    antwoorden: ["Gefeliciteerd met Sinterklaas", "Fijne verjaardag en vrolijk kerstfeest", "Gelukkig Pasen", "Prettige vakantie"],
    correctIndex: 1,
    uitleg: "Dubbel feest op eerste kerstdag!"
  },
  {
    vraag: "Welke kerstfilmklassieker draait om een jongen die alleen thuisblijft?",
    image: "",
    antwoorden: ["Elf", "Home Alone", "The Grinch", "Love Actually"],
    correctIndex: 1,
    uitleg: "Kevin McCallister verdedigt het huis tegen twee klunzige inbrekers."
  },
  {
    vraag: "Welke figuur in deze puzzel kun je NIET in één vloeiende lijn tekenen?",
    image: "vraag5.png",
    antwoorden: ["A", "B", "C", "D"],
    correctIndex: 2,
    uitleg: "Tel de oneven knooppunten: bij C lukt het niet zonder de pen op te tillen."
  },
  {
    vraag: "Wat is de geheime waarde van de banaan in deze rebus?",
    image: "fruit2.jpg",
    antwoorden: ["5", "6", "7", "8"],
    correctIndex: 2,
    uitleg: "Met de druiven op 22 blijft er 7 over voor de banaan."
  },
  {
    vraag: "Welke uitkomst hoort bij deze fruitpuzzel?",
    image: "fruit1.jpg",
    antwoorden: ["18", "19", "20", "21"],
    correctIndex: 2,
    uitleg: "Sinaasappel (9) + ananas (11) = 20."
  },
  {
    vraag: "Welke kubus ontstaat als je de bouwplaat hierboven netjes vouwt?",
    image: "vraag2.png",
    antwoorden: ["Kubus A", "Kubus B", "Kubus C", "Kubus D"],
    correctIndex: 1,
    uitleg: "Let goed op welke vlakken tegenover elkaar liggen: Kubus B klopt."
  },
  {
    vraag: "Wat is het snelste landdier ter wereld?",
    image: "",
    antwoorden: ["Paard", "Jachtluipaard", "Hazewindhond", "Kangoeroe"],
    correctIndex: 1,
    uitleg: "Een jachtluipaard kan in korte sprintjes ruim 100 km/u halen."
  },
  {
    vraag: "Welk dier heeft een snuit die op een mini-stofzuiger lijkt en eet duizenden mieren?",
    image: "",
    antwoorden: ["Miereneter", "Das", "Bever", "Otter"],
    correctIndex: 0,
    uitleg: "Met zijn lange kleverige tong pakt de miereneter ze zo mee."
  },
  {
    vraag: "Welke vogel kan achteruit vliegen?",
    image: "",
    antwoorden: ["Meeuw", "Kolibrie", "Uil", "Pinguïn"],
    correctIndex: 1,
    uitleg: "Kolibries kunnen door hun snelle vleugelslag zelfs achteruit zweven."
  },
  {
    vraag: "Welk zeedier heeft drie harten en blauw bloed?",
    image: "",
    antwoorden: ["Dolfijn", "Octopus", "Zeehond", "Haai"],
    correctIndex: 1,
    uitleg: "Een octopus heeft drie harten en koperhoudend bloed."
  },
  {
    vraag: "Bij welk spel moet je de koning van de tegenstander schaakmat zetten?",
    image: "",
    antwoorden: ["Dammen", "Schaken", "Stratego", "Risk"],
    correctIndex: 1,
    uitleg: "Zodra de koning niet meer kan ontsnappen is het schaakmat."
  },
  {
    vraag: "Welke beruchte pittige snack staat hier op de foto?",
    image: "takis.jpg",
    antwoorden: ["Nacho's", "Takis", "Wokkels", "Bugles"],
    correctIndex: 1,
    uitleg: "Opgerolde tortilla-chips met een flinke dosis pit."
  },
  {
    vraag: "Wat ligt er hier klaar voor een potje op het schoolplein?",
    image: "knikkers.jpg",
    antwoorden: ["Glazen knikkers", "Houten dobbelstenen", "Badeendjes", "Schijven"],
    correctIndex: 0,
    uitleg: "Even mikken in het putje en hopen op de grootste!"
  },
  {
    vraag: "Wat is dit draaiende bureau-gadget?",
    image: "fidgetspinner.jpg",
    antwoorden: ["Jojo", "Fidget spinner", "Kompas", "Tolkoord"],
    correctIndex: 1,
    uitleg: "Een klassieke rage om je vingers bezig te houden."
  },
  {
    vraag: "Hoeveel seconden zitten er in één minuut?",
    image: "",
    antwoorden: ["30", "60", "90", "100"],
    correctIndex: 1,
    uitleg: "60 seconden = 1 minuut."
  },
  {
    vraag: "Wat betekent de vlag op deze voetbalfoto?",
    image: "buitenspel.jpg",
    antwoorden: ["Corner", "Buitenspel", "Wissel", "Blessuretijd"],
    correctIndex: 1,
    uitleg: "De grensrechter signaleert buitenspel."
  },
  {
    vraag: "Welke club hoort bij dit logo?",
    image: "fcutrecht.jpg",
    antwoorden: ["AZ", "FC Utrecht", "NEC", "Sparta"],
    correctIndex: 1,
    uitleg: "Rood en wit uit de Domstad: FC Utrecht."
  },
  {
    vraag: "Waar moet je meteen voor wegrennen in dit spel?",
    image: "creeper.jpg",
    antwoorden: ["Enderman", "Creeper", "Villager", "Wolf"],
    correctIndex: 1,
    uitleg: "Sssst... boem! Een Creeper uit Minecraft."
  },
  {
    vraag: "Welk rendier van de Kerstman heeft een rode neus?",
    image: "",
    antwoorden: ["Blitzen", "Rudolph", "Comet", "Dasher"],
    correctIndex: 1,
    uitleg: "Rudolph wijst met zijn gloeiende neus de weg door de mist."
  },
  {
    vraag: "Hoe heet de groene broer van Mario?",
    image: "",
    antwoorden: ["Wario", "Luigi", "Toad", "Yoshi"],
    correctIndex: 1,
    uitleg: "Luigi is langer, draagt groen en is altijd in voor avontuur."
  },
  {
    vraag: "Welke absurde internet-meme zie je hier?",
    image: "haai.jpg",
    antwoorden: ["Baby Shark", "Tralalero tralala", "Bruce", "Mega Shark"],
    correctIndex: 1,
    uitleg: "Pure brainrot-nostalgie uit de tijdlijn."
  },
  {
    vraag: "Welke kleur krijg je als je rood en geel mengt?",
    image: "",
    antwoorden: ["Paars", "Oranje", "Groen", "Turkoois"],
    correctIndex: 1,
    uitleg: "Rood + geel = oranje."
  },
  {
    vraag: "Met welke film brak deze acteur groots door bij het tienerpubliek?",
    image: "zac.jpg",
    antwoorden: ["High School Musical", "Twilight", "Dune", "Top Gun"],
    correctIndex: 0,
    uitleg: "Zac Efron werd wereldberoemd als Troy Bolton."
  },
  {
    vraag: "In welke gekke filmduik helpt deze acteur een gele spons?",
    image: "david.jpg",
    antwoorden: ["Jaws", "The SpongeBob SquarePants Movie", "Aquaman", "Titanic"],
    correctIndex: 1,
    uitleg: "David Hasselhoff verschijnt als zichzelf in de eerste SpongeBob-film."
  },
  {
    vraag: "Welke Nederlandse stad staat bekend om de grachten en de Dam?",
    image: "",
    antwoorden: ["Haarlem", "Amsterdam", "Leiden", "Delft"],
    correctIndex: 1,
    uitleg: "Amsterdam is de hoofdstad van Nederland."
  }
];

// Eén geheime tweecijferige code per vraag (26 vragen = 26 codes).
const FERRAN_CODES = [
  "27", "84", "19", "63", "45", "92", "38", "71", "56", "24",
  "87", "31", "69", "14", "53", "96", "42", "78", "25", "61",
  "33", "58", "72", "16", "90", "47"
];

if (FERRAN_CODES.length !== QUESTIONS.length) {
  throw new Error(`Configuratiefout: ${QUESTIONS.length} vragen, maar ${FERRAN_CODES.length} geheime codes.`);
}