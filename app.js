/* Oome Ferran Kerstquiz — eenvoudige, opnieuw opgebouwde bediening. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const T = TEXTS;
  const views = { player: $('playerView'), quiz: $('quizView'), result: $('resultView') };
  const stages = { question: $('questionStage'), confirm: $('confirmStage'), feedback: $('feedbackStage'), code: $('codeStage') };
  const qScreens = { question: $('questionOnlyScreen'), answers: $('answersOnlyScreen') };

  let player = null;
  let questionIndex = 0;
  let answers = [];
  let phase = 'question';
  let questionSubPhase = 'question';
  let codeInput = '';
  let pendingAnswerIndex = null;
  let codeApproved = false;
  let started = false;
  let fadeTimer = null;

  document.title = T.pageTitle;
  document.querySelectorAll('[data-text]').forEach(el => {
    const value = T[el.dataset.text];
    if (value) el.textContent = value;
  });
  $('introPhoto').src = IMAGES.intro;
  $('resultPhoto').src = IMAGES.result;

  ['❄️', '❅', '❆'].forEach(icon => {
    for (let i = 0; i < 5; i++) {
      const snow = document.createElement('span');
      snow.className = 'leaf';
      snow.textContent = icon;
      snow.style.cssText = `left:${Math.random()*100}%;font-size:${18+Math.random()*16}px;animation-duration:${14+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;
      $('leaves').appendChild(snow);
    }
  });

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'instant' });
  const showView = name => {
    Object.values(views).forEach(v => v.classList.remove('active'));
    views[name].classList.add('active');
    views[name].scrollTop = 0;
    scrollTop();
  };
  const showStage = name => {
    Object.entries(stages).forEach(([key, el]) => el.classList.toggle('hidden', key !== name));
    phase = name;
    scrollTop();
  };
  const showQuestionScreen = sub => {
    questionSubPhase = sub;
    qScreens.question.classList.toggle('hidden', sub !== 'question');
    qScreens.answers.classList.toggle('hidden', sub !== 'answers');
    scrollTop();
  };
  const currentQuestion = () => QUESTIONS[questionIndex];

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'nl-NL';
    utterance.rate = 0.9;
    const voice = window.speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith('nl'));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  function renderPlayers() {
    $('players').innerHTML = '';
    PLAYERS.forEach(p => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'player';
      const img = document.createElement('img');
      img.src = p.photo; img.alt = '';
      const name = document.createElement('span'); name.textContent = p.name;
      el.append(img, name);
      el.addEventListener('click', () => {
        player = p;
        [...$('players').children].forEach(child => child.classList.toggle('selected', child === el));
        $('startBtn').disabled = false;
      });
      $('players').appendChild(el);
    });
  }

  function renderQuestion() {
    const q = currentQuestion();
    $('stats').textContent = `Vraag ${questionIndex + 1} / ${QUESTIONS.length}`;
    $('qNr').textContent = `Vraag ${questionIndex + 1}`;
    $('qNrAnswers').textContent = `Vraag ${questionIndex + 1}`;
    $('qText').textContent = q.vraag;

    const img = $('qImg');
    clearTimeout(fadeTimer);
    img.onload = null;
    img.style.transition = 'none';
    img.style.display = q.image ? '' : 'none';
    img.alt = q.vraag;
    img.style.opacity = '1';
    if (q.image) {
      img.style.opacity = '0';
      img.onload = () => { fadeTimer = setTimeout(() => { img.style.transition = 'opacity 1.2s linear'; img.style.opacity = '1'; }, 50); };
      img.src = q.image;
      if (img.complete && img.naturalWidth) img.onload();
    } else img.removeAttribute('src');

    $('answers').innerHTML = '';
    q.antwoorden.forEach((answer, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answerBtn';
      button.textContent = answer;
      button.addEventListener('click', () => chooseAnswer(i));
      $('answers').appendChild(button);
    });
    $('youImg').src = player.photo;
    $('youName').textContent = player.name;
    showStage('question');
    showQuestionScreen('question');
    if (player.rules?.speak) speak(q.vraag);
  }

  function chooseAnswer(index) {
    if (phase !== 'question' || questionSubPhase !== 'answers') return;
    pendingAnswerIndex = index;
    $('chosenAnswerText').textContent = currentQuestion().antwoorden[index];
    showStage('confirm');
  }

  function confirmAnswer() {
    if (phase !== 'confirm' || pendingAnswerIndex === null) return;
    const q = currentQuestion();
    const pickedIndex = pendingAnswerIndex;
    const correct = pickedIndex === q.correctIndex;
    answers[questionIndex] = { pickedIndex, correct };
    [...$('answers').children].forEach((button, i) => {
      button.disabled = true;
      if (i === q.correctIndex) button.classList.add('correct');
      else if (i === pickedIndex) button.classList.add('wrong');
    });
    $('feedbackHead').textContent = correct ? T.correct : T.wrong;
    $('feedbackHead').className = 'feedbackHead ' + (correct ? 'good' : 'bad');
    const picked = q.antwoorden[pickedIndex];
    const right = q.antwoorden[q.correctIndex];
    $('feedbackBody').replaceChildren();
    const yourLine = document.createElement('p');
    const yourStrong = document.createElement('b'); yourStrong.textContent = 'Jij zei: ';
    yourLine.append(yourStrong, document.createTextNode(picked));
    const correctLine = document.createElement('p');
    const correctStrong = document.createElement('b'); correctStrong.textContent = 'Het juiste antwoord is: ';
    correctLine.append(correctStrong, document.createTextNode(right));
    $('feedbackBody').append(yourLine, correctLine);
    if (q.uitleg) {
      const explanationLabel = document.createElement('p');
      const explanationStrong = document.createElement('b'); explanationStrong.textContent = T.explanationLabel;
      explanationLabel.appendChild(explanationStrong);
      const explanation = document.createElement('p'); explanation.textContent = q.uitleg;
      $('feedbackBody').append(explanationLabel, explanation);
    }

    const showFerranCode = player?.name === 'Ferran' || Boolean(player?.rules?.showCodeAfterQuestion);
    if (showFerranCode) {
      const codeBox = document.createElement('div');
      codeBox.className = 'ferranShareCode';
      const label = document.createElement('div');
      label.className = 'ferranShareLabel';
      label.textContent = '🔑 Code voor de andere spelers:';
      const value = document.createElement('div');
      value.className = 'ferranShareValue';
      value.textContent = String(FERRAN_CODES[questionIndex]);
      const hint = document.createElement('div');
      hint.className = 'ferranShareHint';
      hint.textContent = 'Deel deze code met je medespelers zodat zij verder kunnen.';
      codeBox.append(label, value, hint);
      $('feedbackBody').append(codeBox);
    }

    pendingAnswerIndex = null;
    showStage('feedback');
  }

  function renderCodePad() {
    $('codeDots').textContent = codeInput.length === 0 ? '○ ○' : codeInput.length === 1 ? '● ○' : '● ●';
    const pad = $('codePad');
    pad.innerHTML = '';
    [1,2,3,4,5,6,7,8,9,'clear',0,'back'].forEach(value => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'codeKey' + (typeof value === 'string' ? ' codeUtility' : '');
      button.textContent = value === 'clear' ? 'WIS' : value === 'back' ? '⌫' : String(value);
      button.addEventListener('click', () => {
        if (phase !== 'code') return;
        if (value === 'clear') codeInput = '';
        else if (value === 'back') codeInput = codeInput.slice(0, -1);
        else if (codeInput.length < 2) codeInput += String(value);
        $('codeMessage').textContent = '';
        renderCodeDotsOnly();
        if (codeInput.length === 2) checkCode();
      });
      pad.appendChild(button);
    });
  }
  function renderCodeDotsOnly() {
    $('codeDots').textContent = codeInput.length === 0 ? '○ ○' : codeInput.length === 1 ? '● ○' : '● ●';
  }
  $('nextBtn').style.display = 'none';

  function checkCode() {
    if (codeApproved) return;
    const expected = String(FERRAN_CODES[questionIndex]);
    if (codeInput === expected) {
      codeApproved = true;
      $('codeMessage').textContent = '✅ Code goed! Ferran geeft toestemming.';
      $('nextBtn').hidden = false;
      $('nextBtn').style.display = 'inline-flex';
      $('nextBtn').disabled = false;
      $('nextBtn').classList.remove('ghosted');
      $('nextBtn').style.pointerEvents = 'auto';
      $('nextBtn').style.opacity = '1';
    } else {
      $('codeMessage').textContent = '❌ Helaas! Vraag Ferran nog eens.';
      codeInput = '';
      renderCodeDotsOnly();
    }
  }

  $('startBtn').addEventListener('click', () => {
    if (!player) return;
    questionIndex = 0;
    answers = Array(QUESTIONS.length).fill(null);
    started = true;
    showView('quiz');
    renderQuestion();
  });
  $('speakBtn').addEventListener('click', () => speak(currentQuestion().vraag));
  $('toAnswersBtn').addEventListener('click', () => {
    if (phase !== 'question') return;
    showQuestionScreen('answers');
  });
  $('backToQuestionBtn').addEventListener('click', () => {
    if (phase !== 'question') return;
    showQuestionScreen('question');
    if (player?.rules?.speak) speak(currentQuestion().vraag);
  });
  $('confirmYesBtn').addEventListener('click', confirmAnswer);
  $('confirmNoBtn').addEventListener('click', () => {
    if (phase !== 'confirm') return;
    pendingAnswerIndex = null;
    showStage('question');
    showQuestionScreen('answers');
  });
  $('showCodeBtn').addEventListener('click', () => {
    codeInput = '';
    codeApproved = false;
    $('codeMessage').textContent = 'Wachten op de geheime code van Ferran…';
    $('nextBtn').hidden = true;
    $('nextBtn').style.display = 'none';
    $('nextBtn').disabled = true;
    $('nextBtn').classList.add('ghosted');
    renderCodePad();
    showStage('code');
  });
  $('nextBtn').addEventListener('click', () => {
    if (phase !== 'code' || !codeApproved) return;
    if (questionIndex < QUESTIONS.length - 1) {
      questionIndex++;
      renderQuestion();
    } else showResult();
  });

  function showResult() {
    started = false;
    const good = answers.filter(a => a?.correct).length;
    const bad = answers.filter(a => a && !a.correct).length;
    $('resultSummary').textContent = T.resultLine.replace('{name}', player.name).replace('{good}', good).replace('{bad}', bad);
    $('dipGood').textContent = good;
    $('dipBad').textContent = bad;
    $('dipTotal').textContent = QUESTIONS.length;
    const d = new Date(), pad = n => String(n).padStart(2, '0');
    $('diplomaMeta').textContent = `${player.name} • ${pad(d.getDate())}-${pad(d.getMonth()+1)}-${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    buildReview(false);
    showView('result');
  }

  function buildReview(onlyWrong) {
    const list = $('reviewList'); list.innerHTML = '';
    QUESTIONS.forEach((q, i) => {
      const a = answers[i];
      if (onlyWrong && (!a || a.correct)) return;
      const row = document.createElement('div'); row.className = 'reviewRow';
      const info = document.createElement('div'); info.className = 'reviewInfo';
      const heading = document.createElement('h4'); heading.textContent = `${i+1}. ${q.vraag}`;
      const meta = document.createElement('div'); meta.className = 'reviewMeta';
      const badge = document.createElement('span'); badge.className = 'badge ' + (a?.correct ? 'good' : a ? 'bad' : ''); badge.textContent = a ? (a.correct ? T.correct : T.wrong) : T.unanswered;
      const picked = document.createElement('span'); picked.textContent = a ? `Jij koos: ${q.antwoorden[a.pickedIndex]}` : 'Geen antwoord gegeven';
      const correct = document.createElement('span'); correct.textContent = `${T.correctAnswerLabel} ${q.antwoorden[q.correctIndex]}`;
      meta.append(badge, picked, correct); info.append(heading, meta);
      if (q.uitleg) { const note = document.createElement('div'); note.className = 'smallNote'; note.textContent = q.uitleg; info.append(note); }
      row.appendChild(info); list.appendChild(row);
    });
  }
  $('showAllBtn').addEventListener('click', () => buildReview(false));
  $('showWrongBtn').addEventListener('click', () => buildReview(true));
  $('toTopBtn').addEventListener('click', () => { $('resultView').scrollTop = 0; scrollTop(); });
  $('restartBtn').addEventListener('click', () => {
    player = null; $('startBtn').disabled = true;
    [...$('players').children].forEach(el => el.classList.remove('selected'));
    showView('player');
  });
  $('lightbox').addEventListener('click', () => $('lightbox').classList.add('hidden'));
  $('lightboxClose').addEventListener('click', e => { e.stopPropagation(); $('lightbox').classList.add('hidden'); });
  $('youImg').addEventListener('click', e => { $('lightboxImg').src = e.target.src; $('lightbox').classList.remove('hidden'); });
  $('resultPhoto').addEventListener('click', e => { $('lightboxImg').src = e.target.src; $('lightbox').classList.remove('hidden'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('lightbox').classList.add('hidden'); });
  window.addEventListener('beforeunload', e => { if (started) { e.preventDefault(); e.returnValue = ''; } });

  renderPlayers();
})();