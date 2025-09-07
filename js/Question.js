export default class Question {
  constructor(id, text, options, correctAnswer) {
    this._id = id;
    this._text = text;
    this._options = options;
    this._correctAnswer = correctAnswer;
    this._userAnswer = null;
  }

  render(isFinished) {
    // Abstract method: to be overridden
    return document.createElement('div');
  }

  selectAnswer(answer) {
    this._userAnswer = answer;
  }

  resetAnswer() {
    this._userAnswer = null;
  }

  isCorrect() {
    return this._userAnswer === this._correctAnswer;
  }

  get id() {
    return this._id;
  }

  get userAnswer() {
    return this._userAnswer;
  }

  set userAnswer(answer) {
    this._userAnswer = answer;
  }
}