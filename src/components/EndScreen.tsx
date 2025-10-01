import { useState } from "react";
import History from "./History";
import "./endScreen.css";

interface Props {
  score: number;
  total: number;
  history: {
    question: string;
    correctAnswer: string;
    selectedAnswer: string;
    isCorrect: boolean;
  }[];
  onRestart: () => void;
}

function EndScreen({ score, total, history, onRestart }: Props) {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="end-screen">
      <div className="end-screen-content">
        <h1>Quiz Ended!</h1>
        <p>
          Your Score is: {score}/{total}
        </p>

        <div className="button-group">
          <button onClick={onRestart}>Restart Quiz</button>
          <button onClick={() => setShowHistory((prev) => !prev)}>
            {showHistory ? "Hide Answer History" : "Show Answer History"}
          </button>
        </div>

        {/* Conditionally render History here */}
        {showHistory && <History history={history} />}
      </div>
    </div>
  );
}

export default EndScreen;
