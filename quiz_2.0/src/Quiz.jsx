
import { useState } from 'react';

const questions = {
  easy: [
    { question: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JSON XML"], answer: "JavaScript XML" },
    { question: "Which hook is used for state?", options: ["useEffect", "useState", "useRef"], answer: "useState" },
    { question: "Which language is used for styling web pages?", options: ["HTML", "CSS", "Python"], answer: "CSS" },
    { question: "Which company created React?", options: ["Google", "Microsoft", "Meta"], answer: "Meta" },
    { question: "Which tag creates a paragraph?", options: ["<p>", "<h1>", "<div>"], answer: "<p>" }
  ],

  medium: [
    { question: "Which hook handles side effects?", options: ["useState", "useEffect", "useMemo"], answer: "useEffect" },
    { question: "What is the virtual DOM?", options: ["A copy of the real DOM", "A database", "A CSS framework"], answer: "A copy of the real DOM" },
    { question: "Which method renders arrays in React?", options: ["filter()", "map()", "reduce()"], answer: "map()" },
    { question: "What is the default port for React's Vite dev server?", options: ["3000", "5173", "8080"], answer: "5173" },
    { question: "Which command creates a React project using Vite?", options: ["npm create vite", "npm start react", "react install"], answer: "npm create vite" }
  ],

  hard: [
    { question: "What does useEffect return for cleanup?", options: ["A cleanup function", "A promise", "A state variable"], answer: "A cleanup function" },
    { question: "What is a React Fragment used for?", options: ["Grouping elements without extra DOM nodes", "Styling components", "Managing state"], answer: "Grouping elements without extra DOM nodes" },
    { question: "What does React.memo do?", options: ["Memoizes a component", "Creates state", "Fetches data"], answer: "Memoizes a component" },
    { question: "Which hook helps memoize a function?", options: ["useCallback", "useEffect", "useState"], answer: "useCallback" },
    { question: "What is the purpose of a key in a React list?", options: ["Identify list items", "Change CSS", "Create routes"], answer: "Identify list items" }
  ]
};

function Quiz({ difficulty, onBack, onLogout }) {
  const quizQuestions = questions[difficulty] || questions.easy;

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleClick(option) {
    const nextScore = score + (
      option === quizQuestions[currentQ].answer ? 1 : -1
    );

    setScore(nextScore);

    if (currentQ + 1 < quizQuestions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      setFinished(true);
    }
  }

  return (
    <div className="quiz-container">
      {finished ? (
        <>
          <h1>Quiz sesh, mojaa!</h1>
          <h2>Your score: {score}/{quizQuestions.length}</h2>

          <button className="dash-btn" onClick={onBack}>
            Back to Dashboard
          </button>

          <button className="dash-btn" onClick={onLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <div className="question">
            <h3>{difficulty.toUpperCase()} MODE</h3>
            <h3>Question {currentQ + 1} of {quizQuestions.length}</h3>
            <h2>{quizQuestions[currentQ].question}</h2>
            <h3>Live Score: {score}</h3>
          </div>

          {quizQuestions[currentQ].options.map((option, index) => (
            <button
              className="option-btn"
              key={index}
              onClick={() => handleClick(option)}
            >
              {option}
            </button>
          ))}
        </>
      )}
    </div>
  );
}

export default Quiz;