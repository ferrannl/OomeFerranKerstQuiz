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
  resultLine: "{name}, je had {good} goed en {bad} fout. Fijne kerst! 🎅",
  startCodeTitle: "Wacht op Ferran om te starten!",
  startCodeNote: "Voer de startcode in om samen met vraag 1 te beginnen.",
  startCodeWaiting: "Wachten op de startcode van Ferran…",
  startCodeHostLabel: "🔑 Startcode voor de andere spelers:",
  startCodeHostHint: "Deel deze code zodat iedereen tegelijk bij vraag 1 begint.",
  startCodeBtn: "START VRAAG 1 →"
};

const IMAGES = {
  intro: "xmass.jpg",
  result: "xmass.jpg"
};

// =====================================================
// SPELREGELS
// =====================================================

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

// =====================================================
// SPELERS
// =====================================================

const PLAYERS = [
  { name: "Kaj", photo: "kaj.gif", rules: { speak: true } },
  { name: "Luuk", photo: "luuk.gif", rules: { speak: true } },
  { name: "Ilonka", photo: "ilonka.gif" },
  { name: "Carmen", photo: "carmen.gif" },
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
// ❓ VRAGEN
// 30 vragen, gesorteerd per categorie.
// image: bestandsnaam; laat leeg ("") voor geen afbeelding.
// correctIndex: 0 = eerste antwoord, 1 = tweede, enzovoort.
// =====================================================

const QUESTIONS = [

  // ===================================================
  // 👨‍👩‍👧‍👦 CATEGORIE 1: FAMILIE & OOME FERRAN
  // ===================================================

  {
    vraag: "Wie is het jongste?",
    image: "jong.jpg",
    antwoorden: ["Luuk", "Ferran", "Ilonka", "Kaj"],
    correctIndex: 0,
    uitleg: "Luuk is het laatst van ons geboren."
  },
  {
    vraag: "Wie is het langste?",
    image: "lang.jpg",
    antwoorden: ["Luuk", "Ferran", "Ilonka", "Kaj"],
    correctIndex: 1,
    uitleg: "Ferran is het langste; de rest volgt op gepaste afstand."
  },
  {
    vraag: "Wie is het oudste?",
    image: "oud.jpg",
    antwoorden: ["Carmen", "Ilonka", "Ferran", "Kaj"],
    correctIndex: 1,
    uitleg: "Eén oma is als eerste van ons geboren. Lang, lang geleden."
  },
  {
    vraag: "Van wie is dit skateboard?",
    image: "skateboard.jpg",
    antwoorden: ["Ilonka", "Luuk", "Ferran", "Kaj"],
    correctIndex: 2,
    uitleg: "Oome Ferran natuurlijk."
  },
  {
    vraag: "Wie heeft dit getekent?",
    image: "tekening.jpg",
    antwoorden: ["Ferran", "Luuk", "Ilonka", "Kaj"],
    correctIndex: 1,
    uitleg: "Luuk Van Gogh 👨‍🎨"
  },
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

  // ===================================================
  // 🌍 CATEGORIE 2: ALGEMENE KENNIS
  // ===================================================

  {
    vraag: "Wat is de hoofdstad van Nederland?",
    image: "amsterdam.jpg",
    antwoorden: ["Alkmaar", "Haarlem", "Amsterdam", "Den Haag"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Amsterdam is de hoofdstad van Nederland."
  },
  {
    vraag: "Hoeveel dagen heeft een week?",
    image: "kalender.jpg",
    antwoorden: ["5", "6", "7", "8"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Een week heeft 7 dagen."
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
    vraag: "Wat krijg je als je water in de vriezer legt?",
    image: "ijsblokjes.jpg",
    antwoorden: ["Melk", "Sneeuw", "IJs", "Stoom"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Water bevriest en verandert in ijs."
  },

  // ===================================================
  // 🎄 CATEGORIE 3: KERST & FILMS
  // ===================================================

  {
    vraag: "Hoe heet een kerstboom ook wel?",
    image: "kerstboom.jpg",
    antwoorden: ["Spar", "Eik", "Cipres", "Palmboom"],
    antwoordImages: [],
    correctIndex: 0,
    uitleg: "In Nederland is een kerstboom meestal een spar (zoals een Nordmann-spar of fijnspar)."
  },

  // ===================================================
  // 🐾 CATEGORIE 4: DIEREN
  // ===================================================

  {
    vraag: "Welk dier rent het allerhardst op het land?",
    image: "jachtluipaard.jpg",
    antwoorden: ["Paard", "Jachtluipaard", "Hond", "Kangoeroe"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Een jachtluipaard is het snelste landdier."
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
    vraag: "Welk dier kan van kleur veranderen?",
    image: "kameleon.jpg",
    antwoorden: ["Otter", "Papegaai", "Vogelbekdier", "Kameleon"],
    antwoordImages: [],
    correctIndex: 3,
    uitleg: "Een kameleon kan zijn huidskleur veranderen."
  },
  {
    vraag: "Welke hond is dit?",
    image: "bordercollie.jpg",
    antwoorden: ["Duitse herder", "Bordercollie", "Chihuahua", "Australische herder"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Dit is een bordercollie, een van de slimste hondenrassen ter wereld."
  },

  // ===================================================
  // ⚽ CATEGORIE 5: SPORT
  // ===================================================

  {
    vraag: "Welke sport doet Max Verstappen?",
    image: "verstappen.jpg",
    antwoorden: ["Voetbal", "Formule 1", "Tennis", "Motorracen"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Max Verstappen is autocoureur in de Formule 1."
  },

  // ===================================================
  // ➕ CATEGORIE 6: REKENEN
  // ===================================================

  {
    vraag: "Hoeveel seconden zitten er in 1 minuut?",
    image: "klok_60.jpg",
    antwoorden: ["10", "60", "12", "100"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "1 minuut is 60 seconden."
  },
  {
    vraag: "Wat is de waarde van het fruit?",
    image: "rekensom1.jpg",
    antwoorden: ["4", "5", "6", "7"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Het juiste antwoord is 5!"
  },
  {
    vraag: "Wat moet op het vraagteken komen te staan?",
    image: "rekensom2.jpg",
    antwoorden: ["3", "13", "12", "15"],
    antwoordImages: [],
    correctIndex: 3,
    uitleg: "Het juiste antwoord is 15!"
  },
  {
    vraag: "Wat is 5 + 7?",
    image: "rekensom.jpg",
    antwoorden: ["10", "11", "12", "13"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "5 + 7 = 12!"
  },
  { vraag:"Wat is de waarde van de banaan?", image:"fruit2.jpg", antwoorden:["5","6","7","8"], correctIndex:2, uitleg:"Druiven zijn 22. 22 − 15 = 7, dus de banaan is 7." },
  { vraag:"Wat is het juiste antwoord?", image:"fruit1.jpg", antwoorden:["18","19","20","21"], correctIndex:2, uitleg:"Uit de sommen volgt: sinaasappel = 9 en ananas = 11. Samen is dat 20." },


  // ===================================================
  // 🧩 CATEGORIE 7: LOGICA & PUZZELS
  // ===================================================

  {
    vraag: "Welke kubus krijg je als je dit vouwblad dichtvouwt?",
    image: "vraag2.png",
    antwoorden: ["Kubus A", "Kubus B", "Kubus C", "Kubus D"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Kubus B heeft de juiste zijden op de goede plek."
  },
  {
    vraag: "Welk kaartspel speel je als je hetzelfde nummer moet leggen?",
    image: "kaarten.jpg",
    antwoorden: ["Memory", "UNO", "Kwartet", "Poker"],
    antwoordImages: [],
    correctIndex: 1,
    uitleg: "Bij UNO mag je een kaart leggen met hetzelfde getal of dezelfde kleur."
  },

  // ===================================================
  // 🎮 CATEGORIE 8: GAMES & LOGO'S
  // ===================================================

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
    antwoorden: ["Burger King", "Starbucks", "McDonald's", "Tankstation"],
    antwoordImages: [],
    correctIndex: 2,
    uitleg: "Dit is het logo van McDonald's."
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

// =====================================================
// 🔐 STARTCODE & GEHEIME FERRAN-CODES
// Tweecijferige startcode vóór vraag 1 + één code per vraag.
// =====================================================

const START_CODE = "12";

const FERRAN_CODES = [
  "27", "84", "19", "63", "45", "92", "38", "71", "56", "24",
  "87", "31", "69", "14", "53", "96", "42", "75", "18", "60",
  "83", "29", "51", "73", "36", "94", "12", "68", "25", "41"
];

// =====================================================
// CONTROLEER DIRECT OF DE CODELIJST EN VRAGENLIJST EVEN LANG ZIJN
// =====================================================

if (FERRAN_CODES.length !== QUESTIONS.length) {
  throw new Error(
    `Configuratiefout: ${QUESTIONS.length} vragen, maar ${FERRAN_CODES.length} geheime codes.`
  );
}
