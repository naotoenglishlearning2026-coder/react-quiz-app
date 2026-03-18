import React from "react";

export default function ResultPage({ answers, questions, goToPage, resetAnswers }) {
  const correctCount = answers.reduce(
    (acc, answer, idx) => (answer === questions[idx].answer ? acc + 1 : acc),
    0
  );

  // 背景色判定
  let bgColor = "#cd7f32"; // bronze
  if (correctCount >= 3 && correctCount <= 4) bgColor = "#c0c0c0"; // silver
  if (correctCount === 5) bgColor = "#ffd700"; // gold

  return (
    <div
      className="result-page"
      style={{ backgroundColor: bgColor }}
    >
      <h2>Quiz Result</h2>
      <p style={{ fontSize: "20px", fontWeight: "bold", margin: "20px 0" }}>
        {correctCount} / {questions.length} Correct
      </p>
      <button
        onClick={() => {
          resetAnswers();
          goToPage(0);
        }}
      >
        Start Over
      </button>
    </div>
  );
}