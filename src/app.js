import React, { useState } from "react";
import QuizPage from "./components/quizpage";
import ResultPage from "./components/resultpage";

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState(Array(5).fill(null));

  const questions = [
    {
      id: 1,
      text: "Question 1: How is the Philippine Congress divided?",
      options: ["Only one group", "Two groups", "Three groups"],
      answer: 1,
    },
    {
      id: 2,
      text: "Question 2: In which city is the United Nations (UN) headquarters located?",
      options: ["Geneva", "New York", "London"],
      answer: 1,
    },
    {
      id: 3,
      text: "Question 3: Which character set is not used in Japanese?",
      options: ["Hiragana", "Katakana", "A–Z alphabets"],
      answer: 2,
    },
    {
      id: 4,
      text: "Question 4: In basketball (e.g., NBA), what is the maximum number of players registered per team for a game?",
      options: ["10 players", "12 players", "15 players"],
      answer: 1,
    },
    {
      id: 5,
      text: "Question 5: What is the chemical formula of water?",
      options: ["H2O", "CO2", "O2"],
      answer: 0,
    },
  ];

  const handleAnswer = (questionIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const goToPage = (pageIndex) => setCurrentPage(pageIndex);

  const resetAnswers = () => setAnswers(Array(5).fill(null));

  // 5問全て回答済みか
  const allAnswered = answers.every((a) => a !== null);

  return (
    <div className="app-container">
      {currentPage === 0 && (
        <div className="start-page">
          <h2>Let's Start the Quiz!</h2>
          <button onClick={() => goToPage(1)}>Start Quiz</button>
        </div>
      )}

      {currentPage >= 1 && currentPage <= questions.length && (
        <QuizPage
          question={questions[currentPage - 1]}
          questionIndex={currentPage - 1}
          totalQuestions={questions.length}
          selectedOption={answers[currentPage - 1]}
          onAnswer={handleAnswer}
          goToPage={goToPage}
          resetAnswers={resetAnswers}
        />
      )}

      {/* See Results ボタン：常に表示（問題枠の外） */}
      {currentPage >= 1 && currentPage <= questions.length && (
        <div className="see-results-container">
          <button
            disabled={!allAnswered}
            className={allAnswered ? "active" : ""}
            onClick={() => allAnswered && goToPage(questions.length + 1)}
          >
            See Results
          </button>
        </div>
      )}

      {currentPage === questions.length + 1 && (
        <ResultPage
          answers={answers}
          questions={questions}
          goToPage={goToPage}
          resetAnswers={resetAnswers}
        />
      )}
    </div>
  );
}