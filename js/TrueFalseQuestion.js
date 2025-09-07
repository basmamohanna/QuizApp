import Question from './Question.js';

export default class TrueFalseQuestion extends Question {
  constructor(id, text, correctAnswer) {
    super(id, text, ['True', 'False'], correctAnswer);
  }

  render(isFinished) {
    const container = document.createElement('div');
    container.classList.add('question');
    container.id = `question-${this._id}`;

    const qText = document.createElement('p');
    qText.textContent = `${this._id}. ${this._text}`;
    container.appendChild(qText);

    const optionsDiv = document.createElement('div');
    optionsDiv.classList.add('options');

    this._options.forEach(option => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `q${this._id}`;
      input.value = option;
      if (this._userAnswer === option) input.checked = true;

      if (isFinished) {
        input.disabled = true;
      }

      input.addEventListener('change', () => {
        this.selectAnswer(option);
        document.dispatchEvent(new CustomEvent('answerSelected'));
      });

      label.appendChild(input);
      label.appendChild(document.createTextNode(option));
      optionsDiv.appendChild(label);
    });

    container.appendChild(optionsDiv);
    return container;
  }
}