import React, { useState } from "react";
import "../styles/Quiz.css";

export default function QuizPage() {
    const questions = [
      {
        text: "What is color light saber worn by Darth Vader?",
        answers: ["Red", "Blue", "Orange", "Green"],
        correctIndex: 0,
      },
      {
        text: "What is the name of Han Solo's ship?",
        answers: ["X-Wing", "Star Destroyer", "Millennium Falcon", "Slave I"],
        correctIndex: 2,
      },
      {
        text: "What color is Yoda's lightsaber in the prequels?",
        answers: ["Red", "Blue", "Green", "Purple"],
        correctIndex: 2,
      },
      {
        text: "What is the desert planet where we first meet Luke?",
        answers: ["Tatooine", "Hoth", "Endor", "Naboo"],
        correctIndex: 0,
      },
    ];

    // State to track current question and score
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    
    
    return (
      // Quiz header with question counter and score display
      <section className="card w-75 mx-auto my-5 p-4 border">
        <header className="quiz-header">
          <div className="question-counter">
            Question {currentQuestionIndex + 1} / {questions.length}
          </div>
        </header>

        <div id="question-text">{questions[currentQuestionIndex].text}</div>

        <ul className="answer-list">
          {/*Render answer options*/}
          {questions[currentQuestionIndex].answers.map((answer, index) => (
            <li key={index} className="answer-item">
              {answer}
            </li>
          ))}

        </ul>
      </section>
    );
}