export default class QuizApp {
  constructor(questions) {
    this.questions = questions;
    this.finished = false;
    this.loadState();
    this.render();
  }

  render() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';

    this.questions.forEach(q => {
      container.appendChild(q.render(this.finished));
    });

    this.updateButtons();
    this.showResultIfFinished();
  }

  updateButtons() {
    const submitBtn = document.getElementById('submit-btn');
    const resetBtn = document.getElementById('reset-btn');

    submitBtn.disabled = this.finished;
    resetBtn.disabled = false;
  }

  saveAnswersToStorage() {
    if (this.finished) return;

    const answers = {};
    this.questions.forEach(q => {
      if (q.userAnswer !== null) answers[q.id] = q.userAnswer;
    });
    localStorage.setItem('quiz_answers', JSON.stringify(answers));
    localStorage.setItem('quiz_finished', 'false');
  }

  loadState() {
    const finishedFlag = localStorage.getItem('quiz_finished');
    this.finished = finishedFlag === 'true';

    if (this.finished) {
      this.clearStorage();
      this.questions.forEach(q => q.resetAnswer());
      this.finished = false;
      return;
    }

    const savedAnswers = localStorage.getItem('quiz_answers');
    if (savedAnswers) {
      const answers = JSON.parse(savedAnswers);
      this.questions.forEach(q => {
        if (answers[q.id]) q.userAnswer = answers[q.id];
      });
    }
  }

  submit() {
    if (this.finished) return;

    const allAnswered = this.questions.every(q => q.userAnswer !== null);
    if (!allAnswered) {
      alert('Please answer all questions before submitting.');
      return;
    }

    this.finished = true;
    localStorage.setItem('quiz_finished', 'true');
    this.render();
  }

  reset() {
    this.finished = false;
    this.questions.forEach(q => q.resetAnswer());
    this.clearStorage();
    this.render();
  }

  clearStorage() {
    localStorage.removeItem('quiz_answers');
    localStorage.removeItem('quiz_finished');
  }

  showResultIfFinished() {
    const resultContainer = document.getElementById('result-container');
    resultContainer.innerHTML = '';

    if (!this.finished) return;

    const total = this.questions.length;
    const correct = this.questions.filter(q => q.isCorrect()).length;
    const scorePercent = (correct / total) * 100;
    const passed = scorePercent >= 70;

    const scoreText = document.createElement('p');
    scoreText.textContent = `Your score: ${correct} / ${total} (${scorePercent.toFixed(0)}%)`;
    resultContainer.appendChild(scoreText);

    const passFailText = document.createElement('p');
    passFailText.textContent = passed ? 'You passed!' : 'You failed.';
    passFailText.classList.add(passed ? 'pass' : 'fail');
    resultContainer.appendChild(passFailText);
  }
}