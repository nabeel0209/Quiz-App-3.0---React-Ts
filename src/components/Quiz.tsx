import { useState } from "react";
import type { Question } from "../data/Questions";
import { originalQuestions } from "../data/Questions";
import QuestionCard from "./QuestionCard";
import EndScreen from "./EndScreen";
import History from "./History";
import "./Quiz.css";

interface HistoryItem {
  question: string;
  correctAnswer: string;
  selectedAnswer: string;
  isCorrect: boolean;
}

export default function Quiz() {
  const [questions, setQuestions] = useState<Question[]>([
    ...originalQuestions,
  ]);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [obtainedScore, setObtainedScore] = useState(0);
  const [questionHistory, setQuestionHistory] = useState<HistoryItem[]>([]);
  const [showEndScreen, setShowEndScreen] = useState(false);
  const [onShowHistory, setShowHistory] = useState(false);

  function RenderQuestion() {
    const randomIndex = Math.floor(Math.random() * questions.length);
    const q = questions[randomIndex];
    setCurrentQuestion(q);
    setSelectedOption(null);
    setQuestions((prev) => prev.filter((_, i) => i !== randomIndex));
  }

  function handleNext() {
    if (!hasStarted) {
      setHasStarted(true);
      RenderQuestion();
      return;
    }

    if (!selectedOption) {
      alert("Please Select an Answer Before Proceeding.");
      return;
    }

    const isCorrect = selectedOption === currentQuestion?.answer;

    setQuestionHistory((prev) => [
      ...prev,
      {
        question: currentQuestion!.question,
        correctAnswer: currentQuestion!.answer,
        selectedAnswer: selectedOption,
        isCorrect: !!isCorrect,
      },
    ]);

    if (isCorrect) {
      setObtainedScore((prev) => prev + 1);
    }

    if (questions.length === 0) {
      setShowEndScreen(true);
    } else {
      RenderQuestion();
    }
  }

  function HandleEndQuiz() {
    setShowEndScreen(true);
  }

  function handleRestart() {
    setQuestions([...originalQuestions]);
    setCurrentQuestion(null);
    setSelectedOption(null);
    setHasStarted(false);
    setObtainedScore(0);
    setQuestionHistory([]);
    setShowEndScreen(false);
    setShowHistory(false);
  }

  return (
    <div className="quiz">
      {!showEndScreen ? (
        <>
          {hasStarted && currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              selectedOption={selectedOption}
              onSelectOption={setSelectedOption}
            />
          )}
          <button onClick={handleNext}>
            {hasStarted ? "Next Question" : "Start Quiz"}
          </button>
          {hasStarted && <button onClick={HandleEndQuiz}>End Quiz</button>}
        </>
      ) : (
        <EndScreen
          score={obtainedScore}
          total={questionHistory.length}
          history={questionHistory}
          onRestart={handleRestart}
        />
      )}

      {onShowHistory && <History history={questionHistory} />}
    </div>
  );
}
