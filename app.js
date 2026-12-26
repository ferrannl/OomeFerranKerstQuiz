/* Oome Ferran Kerstquiz — eenvoudige, opnieuw opgebouwde bediening. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const T = TEXTS;
  const views = { player: $('playerView'), quiz: $('quizView'), result: $('resultView') };
  const stages = { question: $('questionStage'), confirm: $('confirmStage'), code: $('codeStage'), feedback: $('feedbackStage') };

  const WAIT_SECONDS_ON_FEEDBACK = 10;
  const CODE_AUTO_ADVANCE_MS = 450;

  let player = null;
  let questionIndex = 0;
  let answers = [];
  let phase = 'question';
  let codeMode = 'question'; // 'start' | 'question'
  let codeInput = '';
  let pendingAnswerIndex = null;
  let codeApproved = false;
  let codeAdvanceTimer = null;
  let feedbackWaitDone = false;
  let feedbackTimer = null;
  let feedbackRemaining = 0;
  let started = false;
  let fadeTimer = null;

  document.title = T.pageTitle;
  document.querySelectorAll('[data-text]').forEach(el => {
    const value = T[el.dataset.text];
    if (value) el.textContent = value;
  });

  const introPhoto = $('introPhoto');
  if (introPhoto) {
    introPhoto.removeAttribute('src');
    introPhoto.style.display = 'none';
  }
  if ($('resultPhoto')) $('resultPhoto').src = IMAGES.result;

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
  const currentQuestion = () => QUESTIONS[questionIndex];
  const isFerranHost = () => player?.name === 'Ferran' || Boolean(player?.rules?.skipCodeGate);
  const showsFerranShareCode = () => player?.name === 'Ferran' || Boolean(player?.rules?.showCodeAfterQuestion);
  const canFerranSkip = () => player?.name === 'Ferran' || Boolean(player?.rules?.debugSkip);

  function ensureFerranSkipBar() {
    const topRow = document.querySelector('.quizTopRow');
    let bar = $('ferranSkipBar');
    if (!bar && topRow) {
      bar = document.createElement('div');
      bar.id = 'ferranSkipBar';
      bar.style.cssText = 'display:inline-flex;align-items:center;gap:6px;';

      const prevBtn = document.createElement('button');
      prevBtn.id = 'ferranPrevBtn';
      prevBtn.type = 'button';
      prevBtn.className = 'btnGhost';
      prevBtn.textContent = '←';
      prevBtn.title = 'Vorige vraag (Ferran test)';
      prevBtn.setAttribute('aria-label', 'Vorige vraag');
      prevBtn.style.cssText = 'padding:6px 10px;font-size:15px;border-radius:10px;';

      const nextBtn = document.createElement('button');
      nextBtn.id = 'ferranNextBtn';
      nextBtn.type = 'button';
      nextBtn.className = 'btnGhost';
      nextBtn.textContent = '→';
      nextBtn.title = 'Volgende vraag overslaan (Ferran test)';
      nextBtn.setAttribute('aria-label', 'Volgende vraag overslaan');
      nextBtn.style.cssText = 'padding:6px 10px;font-size:15px;border-radius:10px;';

      prevBtn.addEventListener('click', () => {
        if (!canFerranSkip() || views.quiz.classList.contains('active') === false) return;
        clearTimers();
        pendingAnswerIndex = null;
        questionIndex = Math.max(0, questionIndex - 1);
        renderQuestion();
      });

      nextBtn.addEventListener('click', () => {
        if (!canFerranSkip() || views.quiz.classList.contains('active') === false) return;
        clearTimers();
        pendingAnswerIndex = null;
        if (questionIndex < QUESTIONS.length - 1) {
          questionIndex++;
          renderQuestion();
        } else {
          showResult();
        }
      });

      bar.append(prevBtn, nextBtn);
      topRow.insertBefore(bar, $('stats'));
    }

    if (bar) {
      const enabled = canFerranSkip();
      bar.classList.toggle('hidden', !enabled);
      $('ferranPrevBtn').disabled = questionIndex <= 0;
      $('ferranNextBtn').textContent = questionIndex < QUESTIONS.length - 1 ? '→' : '⏭';
    }
  }

  function clearCodeAdvanceTimer() {
    if (codeAdvanceTimer !== null) {
      clearTimeout(codeAdvanceTimer);
      codeAdvanceTimer = null;
    }
  }

  function clearFeedbackTimer() {
    if (feedbackTimer !== null) {
      clearInterval(feedbackTimer);
      feedbackTimer = null;
    }
    const note = $('feedbackWaitNote');
    if (note) note.remove();
  }

  function clearTimers() {
    clearCodeAdvanceTimer();
    clearFeedbackTimer();
  }

  function hideNextButton() {
    const btn = $('nextBtn');
    btn.hidden = true;
    btn.style.display = 'none';
    btn.disabled = true;
    btn.classList.add('ghosted');
    btn.style.pointerEvents = 'none';
    btn.style.opacity = '0';
  }

  function showNextButton(label = 'BEKIJK UITSLAG →') {
    const btn = $('nextBtn');
    btn.textContent = label;
    btn.hidden = false;
    btn.style.display = 'inline-flex';
    btn.disabled = false;
    btn.classList.remove('ghosted');
    btn.style.pointerEvents = 'auto';
    btn.style.opacity = '1';
  }

  function setFeedbackAdvanceButtonVisible(visible) {
    const btn = $('showCodeBtn');
    btn.hidden = !visible;
    btn.style.display = visible ? 'inline-flex' : 'none';
    btn.disabled = !visible;
  }

  function startFeedbackCountdown() {
    clearFeedbackTimer();
    feedbackWaitDone = false;
    feedbackRemaining = WAIT_SECONDS_ON_FEEDBACK;
    setFeedbackAdvanceButtonVisible(false);

    const note = document.createElement('div');
    note.id = 'feedbackWaitNote';
    note.className = 'codeMessage';
    note.setAttribute('aria-live', 'polite');
    $('feedback').insertAdjacentElement('afterend', note);

    const updateNote = () => {
      note.textContent = `⏳ Lees even rustig door… nog ${feedbackRemaining} seconden tot de volgende vraag.`;
    };
    updateNote();

    feedbackTimer = setInterval(() => {
      feedbackRemaining -= 1;
      if (feedbackRemaining <= 0) {
        clearFeedbackTimer();
        feedbackWaitDone = true;
        $('showCodeBtn').textContent = questionIndex < QUESTIONS.length - 1
          ? 'VOLGENDE VRAAG →'
          : 'RESULTAAT BEKIJKEN →';
        setFeedbackAdvanceButtonVisible(true);
      } else {
        updateNote();
      }
    }, 1000);
  }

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

  function speakQuestionAndAnswers(q) {
    const answersText = (q.antwoorden || []).join('. ');
    const fullText = answersText ? `${q.vraag}. ${answersText}` : q.vraag;
    speak(fullText);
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
    clearTimers();
    const q = currentQuestion();
    $('stats').textContent = `Vraag ${questionIndex + 1} / ${QUESTIONS.length}`;
    $('qNr').textContent = `Vraag ${questionIndex + 1}`;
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
    } else {
      img.removeAttribute('src');
    }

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
    ensureFerranSkipBar();
    showStage('question');
    if (player.rules?.speak) speakQuestionAndAnswers(q);
  }

  function chooseAnswer(index) {
    if (phase !== 'question') return;
    pendingAnswerIndex = index;
    $('chosenAnswerText').textContent = currentQuestion().antwoorden[index];
    showStage('confirm');
  }

  function setupHostCodeBox(labelText, codeValue, hintText) {
    const gate = $('codeGate');
    let hostBox = $('ferranHostCodeBox');
    if (!hostBox) {
      hostBox = document.createElement('div');
      hostBox.id = 'ferranHostCodeBox';
      hostBox.className = 'ferranShareCode';
      gate.parentNode.insertBefore(hostBox, gate);
    }

    if (showsFerranShareCode()) {
      hostBox.classList.remove('hidden');
      hostBox.replaceChildren();
      const label = document.createElement('div');
      label.className = 'ferranShareLabel';
      label.textContent = labelText;
      const value = document.createElement('div');
      value.className = 'ferranShareValue';
      value.textContent = String(codeValue);
      const hint = document.createElement('div');
      hint.className = 'ferranShareHint';
      hint.textContent = hintText;
      hostBox.append(label, value, hint);
    } else {
      hostBox.classList.add('hidden');
    }
  }

  function openStartCodeStage() {
    clearTimers();
    codeMode = 'start';
    codeInput = '';
    codeApproved = false;
    hideNextButton();

    $('youImg').src = player.photo;
    $('youName').textContent = player.name;
    $('stats').textContent = `Start • Vraag 1 / ${QUESTIONS.length}`;
    ensureFerranSkipBar();

    const gate = $('codeGate');
    gate.querySelector('.codeGateTitle').textContent = T.startCodeTitle;
    gate.querySelector('.codeGateNote').textContent = T.startCodeNote;

    setupHostCodeBox(
      T.startCodeHostLabel,
      START_CODE,
      T.startCodeHostHint
    );

    showStage('code');

    if (isFerranHost()) {
      gate.classList.add('hidden');
      codeApproved = true;
      $('codeMessage').textContent = '';
      showNextButton(T.startCodeBtn);
    } else {
      gate.classList.remove('hidden');
      $('codeMessage').textContent = T.startCodeWaiting;
      renderCodePad();
    }
  }

  function openCodeStage() {
    clearTimers();
    codeMode = 'question';
    codeInput = '';
    codeApproved = false;
    hideNextButton();

    const gate = $('codeGate');
    gate.querySelector('.codeGateTitle').textContent = 'Vraag Ferran om de code!';
    gate.querySelector('.codeGateNote').textContent = 'Voer de code in.';

    setupHostCodeBox(
      '🔑 Code voor de andere spelers:',
      FERRAN_CODES[questionIndex],
      'Deel deze code met je medespelers. Je hoeft hem zelf niet in te voeren.'
    );

    showStage('code');

    if (isFerranHost()) {
      gate.classList.add('hidden');
      codeApproved = true;
      $('codeMessage').textContent = '';
      showNextButton('BEKIJK UITSLAG →');
    } else {
      gate.classList.remove('hidden');
      $('codeMessage').textContent = 'Wachten op de geheime code van Ferran…';
      renderCodePad();
    }
  }

  function renderFeedbackStage() {
    clearCodeAdvanceTimer();
    const q = currentQuestion();
    const record = answers[questionIndex];
    const pickedIndex = record.pickedIndex;
    const correct = record.correct;
    const picked = q.antwoorden[pickedIndex];
    const right = q.antwoorden[q.correctIndex];

    $('feedbackHead').textContent = correct ? T.correct : T.wrong;
    $('feedbackHead').className = 'feedbackHead ' + (correct ? 'good' : 'bad');

    $('feedbackBody').replaceChildren();

    const qLine = document.createElement('p');
    const qStrong = document.createElement('b'); qStrong.textContent = 'De vraag was: ';
    qLine.append(qStrong, document.createTextNode(q.vraag));

    const yourLine = document.createElement('p');
    const yourStrong = document.createElement('b'); yourStrong.textContent = 'Jouw antwoord: ';
    yourLine.append(yourStrong, document.createTextNode(picked));

    $('feedbackBody').append(qLine, yourLine);

    if (!correct) {
      const correctLine = document.createElement('p');
      const correctStrong = document.createElement('b'); correctStrong.textContent = `${T.correctAnswerLabel} `;
      correctLine.append(correctStrong, document.createTextNode(right));
      $('feedbackBody').append(correctLine);
    }

    if (q.uitleg) {
      const explainLine = document.createElement('p');
      const explainStrong = document.createElement('b'); explainStrong.textContent = `${T.explanationLabel} `;
      explainLine.append(explainStrong, document.createTextNode(q.uitleg));
      $('feedbackBody').append(explainLine);
    }

    showStage('feedback');

    if (isFerranHost()) {
      clearFeedbackTimer();
      feedbackWaitDone = true;
      $('showCodeBtn').textContent = questionIndex < QUESTIONS.length - 1
        ? 'VOLGENDE VRAAG →'
        : 'RESULTAAT BEKIJKEN →';
      setFeedbackAdvanceButtonVisible(true);
    } else {
      startFeedbackCountdown();
    }
  }

  function confirmAnswer() {
    if (phase !== 'confirm' || pendingAnswerIndex === null) return;
    const q = currentQuestion();
    const pickedIndex = pendingAnswerIndex;
    const correct = pickedIndex === q.correctIndex;
    answers[questionIndex] = { pickedIndex, correct };
    pendingAnswerIndex = null;
    openCodeStage();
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
        if (phase !== 'code' || codeApproved) return;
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
  hideNextButton();

  function checkCode() {
    if (codeApproved) return;
    const expected = codeMode === 'start'
      ? String(START_CODE)
      : String(FERRAN_CODES[questionIndex]);

    if (codeInput === expected) {
      codeApproved = true;
      hideNextButton();
      $('codeMessage').textContent = codeMode === 'start'
        ? '✅ Startcode goed! Vraag 1 opent…'
        : '✅ Code goed! Even geduld…';
      clearCodeAdvanceTimer();
      codeAdvanceTimer = setTimeout(() => {
        codeAdvanceTimer = null;
        if (phase !== 'code' || !codeApproved) return;
        if (codeMode === 'start') {
          codeMode = 'question';
          renderQuestion();
        } else {
          renderFeedbackStage();
        }
      }, CODE_AUTO_ADVANCE_MS);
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
    openStartCodeStage();
  });
  $('speakBtn').addEventListener('click', () => speakQuestionAndAnswers(currentQuestion()));
  $('confirmYesBtn').addEventListener('click', confirmAnswer);
  $('confirmNoBtn').addEventListener('click', () => {
    if (phase !== 'confirm') return;
    pendingAnswerIndex = null;
    showStage('question');
  });
  $('nextBtn').addEventListener('click', () => {
    if (phase !== 'code' || !codeApproved) return;
    if (codeMode === 'start') {
      codeMode = 'question';
      renderQuestion();
    } else {
      renderFeedbackStage();
    }
  });
  $('showCodeBtn').addEventListener('click', () => {
    if (phase !== 'feedback' || !feedbackWaitDone) return;
    if (questionIndex < QUESTIONS.length - 1) {
      questionIndex++;
      renderQuestion();
    } else {
      showResult();
    }
  });

  function showResult() {
    clearTimers();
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
    clearTimers();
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
