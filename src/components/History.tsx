import "./history.css";

interface HistoryItem {
  question: string;
  correctAnswer: string;
  selectedAnswer: string;
  isCorrect: boolean;
}

interface Props {
  history: HistoryItem[];
}

function History({ history }: Props) {
  return (
    <div className="history-container">
      <h2>User Answer History</h2>
      <ul>
        {history.map((item, idx) => (
          <li key={idx} className={item.isCorrect ? "right" : "wrong"}>
            <p><strong>Q{idx + 1}:</strong> {item.question}</p>
            <p>Your Ans: {item.selectedAnswer}</p>
            <p>Correct Ans: {item.correctAnswer}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default History;
