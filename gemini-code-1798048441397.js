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