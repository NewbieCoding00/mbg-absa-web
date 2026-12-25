import { useAnalysisStore } from "../store";
import './HistoryList.css';
function HistoryList () {

  const history = useAnalysisStore((state) => state.history);

  const clearHistory = useAnalysisStore((state) => state.clearHistory);
  const selectAnalysis = useAnalysisStore((state) => state.selectAnalysis);
    return (
      <section>
        <h2>History</h2>
        {history.length === 0 ? (
          <p>No analyses yet.</p>
        ) : (
          <>
            <ul className="history-list">
              {history.map((item) => (
                <li key={item.id} className="history-item-row">
                  <span className="history-comment">{item.comment}</span>
                  <button onClick={() => selectAnalysis(item)} className="button">
                    Select
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={() => clearHistory()} className="button">
              Clear History
            </button>
          </>
        )}
      </section>
    );
}

export default HistoryList;