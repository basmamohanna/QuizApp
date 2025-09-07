import MultipleChoiceQuestion from './MultipleChoiceQuestion.js';
import TrueFalseQuestion from './TrueFalseQuestion.js';
import QuizApp from './QuizApp.js';

const questions = [
  new MultipleChoiceQuestion(1, 'Which of the following is NOT a JavaScript data type?', 
                            ['Undefined', 'Number', 'Boolean', 'Float'],
                            'Float'),

  new TrueFalseQuestion(2, 'JavaScript is a statically typed language.',
                        'False'),

  new MultipleChoiceQuestion(3, 'What does "===" operator do in JavaScript?', 
                            ['Assigns a value', 'Compares value and type', 'Compares value only', 'None of the above'],
                            'Compares value and type'),

  new TrueFalseQuestion(4, 'The "let" keyword declares a block-scoped variable.', 
                        'True'),

  new MultipleChoiceQuestion(5, 'Which method converts a JSON string to a JavaScript object?', 
                            ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toObject()'], 
                            'JSON.parse()'),

  new MultipleChoiceQuestion(6, 'Which of these is a JavaScript framework?', 
                            ['Django', 'React', 'Laravel', 'Rails'], 
                            'React'),

  new TrueFalseQuestion(7, 'In JavaScript, functions are first-class objects.', 
                        'True'),

  new MultipleChoiceQuestion(8, 'What is the output of: typeof NaN?', 
                            ['"number"', '"NaN"', '"undefined"', '"object"'], 
                            '"number"'),

  new TrueFalseQuestion(9, 'The "this" keyword refers to the global object in arrow functions.',
                        'False'),
                        
  new MultipleChoiceQuestion(10, 'Which symbol is used for comments in JavaScript?', 
                            ['//', '<!-- -->', '#', '/* */'],  
                             '//')
];

const QuizAppInstance = new QuizApp(questions);

document.getElementById('submit-btn').addEventListener('click', () => QuizAppInstance.submit());
document.getElementById('reset-btn').addEventListener('click', () => QuizAppInstance.reset());

// Save answers on answer selection event
document.addEventListener('answerSelected', () => {
  QuizAppInstance.saveAnswersToStorage();
});