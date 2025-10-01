import type { Question } from "../data/Questions";
import "./questionCard.css"

interface Props {
  question: Question;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
}

function QuestionCard({ question, selectedOption, onSelectOption }: Props) {
  return (
    <div className="question-card">
      <h2>{question.question}</h2>
      <div className="options">
        {question.options.map((option) => (
          <button
            key={option}
            className={`option ${selectedOption === option ? "selected" : ""}`}
            onClick={() => onSelectOption(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;