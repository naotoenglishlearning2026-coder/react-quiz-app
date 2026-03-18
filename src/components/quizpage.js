import React from "react";

export default function QuizPage({
  question,
  questionIndex,
  totalQuestions,
  selectedOption,
  onAnswer,
  goToPage,
  resetAnswers
}) {
  return (
    <div className="quiz-page">
      <h3>{question.text}</h3>
      <div className="options">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            className={selectedOption === idx ? "selected" : ""}
            onClick={() => onAnswer(questionIndex, idx)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="navigation">
        {/* Previous ボタン */}
        {questionIndex > 0 && (
          <button onClick={() => goToPage(questionIndex)}>Previous</button>
        )}

        {/* Restart ボタン */}
        <button
          onClick={() => {
            resetAnswers();
            goToPage(0);
          }}
        >
          Restart
        </button>

        {/* Next ボタン（最終問題は非表示） */}
        {questionIndex < totalQuestions - 1 && (
          <button
            onClick={() => goToPage(questionIndex + 2)}
            disabled={selectedOption === null}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}