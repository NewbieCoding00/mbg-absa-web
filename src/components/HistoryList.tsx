import type { AnalysisResult } from "../types"

type HistoryListProps = {
  history: AnalysisResult[];
  onClear: () => void;
  onSelect: (item: AnalysisResult) => void;
};


function HistoryList ({history, onClear, onSelect} : HistoryListProps) {
    return (
      <section>
        <h2>History</h2>
        {history.length === 0 ? (
          <p>No analyses yet.</p>
        ) : (
          <>
            <ul>
              {history.map((item) => (
                <li key={item.id}>
                  {item.comment}
                  <button onClick={() => onSelect(item)}></button>
                </li>
              ))}
            </ul>
            <button onClick={() => onClear()}>Clear History</button>
          </>
        )}
      </section>
    );
}

export default HistoryList;