# 📋 Technical Requirements Document

## 🎯 Project Overview

This document translates the user stories from the Quiz App assignment into detailed technical specifications and implementation requirements.

---

## 🏗️ Architecture Design

### **Class Structure & OOP Implementation**

- **Properties**:- ```
    _id
    ```

     (private): Unique identifier for the question
  - ```
    _text
    ```

     (private): The question text
  - ```
    _options
    ```

     (private): Array of answer options (strings)
  - ```
    _correctAnswer
    ```

     (private): The correct answer (string)
  - ```
    _userAnswer
    ```

     (private): The user-selected answer (string or null)
- **Methods**:- ```
    render(isFinished)
    ```

    : Abstract method to render question and options in the DOM; disables inputs if ```
    isFinished
    ```

     is true
  - ```
    selectAnswer(answer)
    ```

    : Sets the user’s selected answer
  - ```
    resetAnswer()
    ```

    : Clears the user’s selected answer
  - ```
    isCorrect()
    ```

    : Returns boolean indicating if user answer matches correct answer


- **Inheritance**: Inherits from ```
  Question
  ```
- **Overrides**:- ```
    render(isFinished)
    ```

    : Renders multiple choice options as radio buttons with event listeners
  - Uses polymorphism to customize rendering and answer selection behavior


- **Inheritance**: Inherits from ```
  Question
  ```
- **Overrides**:- ```
    render(isFinished)
    ```

    : Renders True/False options as radio buttons with event listeners
  - Uses polymorphism to customize rendering and answer selection behavior


- **Properties**:- ```
    questions
    ```

    : Array of ```
    Question
    ```

     objects (both MultipleChoice and TrueFalse)
  - ```
    finished
    ```

    : Boolean flag indicating if quiz is submitted
- **Methods**:- ```
    render()
    ```

    : Renders all questions and updates UI state (buttons, results)
  - ```
    submit()
    ```

    : Validates all questions answered, sets ```
    finished
    ```

     flag, saves state, and shows results
  - ```
    reset()
    ```

    : Clears all answers, resets state, clears localStorage, and re-renders
  - ```
    saveAnswersToStorage()
    ```

    : Saves current user answers and finished flag to localStorage
  - ```
    loadState()
    ```

    : Loads saved answers and finished flag from localStorage on page load
  - ```
    showResultIfFinished()
    ```

    : Displays score and pass/fail message if quiz is finished
  - ```
    updateButtons()
    ```

    : Enables/disables Submit and Reset buttons based on quiz state

---

## 🔧 Technical Implementation Details

### **DOM Manipulation Requirements**

- **TR-001**: Render all questions on the page simultaneously inside a container element
- **TR-002**: Use radio buttons for answer options, grouped by question ID (```
  name
  ```

   attribute)
- **TR-003**: Disable all radio inputs after quiz submission to prevent answer changes
- **TR-004**: Display question text with numbering (e.g., "1. What is ...?")
- **TR-005**: Attach event listeners to radio inputs to update user answers and save to localStorage immediately


- **TR-006**: Submit button disabled after quiz submission
- **TR-007**: Reset button always enabled to allow quiz restart
- **TR-008**: Show final score as "X / Y (Z%)" and pass/fail message below questions after submission
- **TR-009**: Alert user if submitting without answering all questions

### **LocalStorage Persistence Requirements**

```
{
  "quiz_answers": {
    "1": "Paris",
    "2": "True",
    ...
  },
  "quiz_finished": "true" | "false"
}
```

- **TR-010**: Save user answers to localStorage immediately on selection change
- **TR-011**: Save quiz finished flag to localStorage on submission
- **TR-012**: Load saved answers and finished flag on page load and restore UI state accordingly
- **TR-013**: Clear localStorage answers and finished flag on reset or after quiz completion on page reload

### **Event Handling Requirements**

- **TR-014**: Listen for answer selection changes and update model and storage
- **TR-015**: Listen for Submit button click to validate, calculate score, update state, and re-render
- **TR-016**: Listen for Reset button click to clear answers, storage, and reset UI
- **TR-017**: Prevent answer changes after submission by disabling inputs

---

## 🗂️ File Structure

```
QuizApp/
├── index.html                 # Main HTML structure and container elements
├── styles.css                 # CSS styling and responsive design
├── js/
│   ├── Question.js            # Base Question class
│   ├── MultipleChoiceQuestion.js  # Multiple choice question subclass
│   ├── TrueFalseQuestion.js   # True/False question subclass
│   ├── QuizApp.js             # Quiz controller class managing state and UI
│   └── main.js                # Initialization and event binding
├── README.md                  # Project documentation
└── TECHNICAL_REQUIREMENTS.md  # This document
```