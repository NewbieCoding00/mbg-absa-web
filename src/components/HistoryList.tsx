import { useAnalysisStore } from "../store";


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
            <ul>
              {history.map((item) => (
                <li key={item.id}>
                  {item.comment}
                  <button onClick={() => selectAnalysis(item)}>Select</button>
                </li>
              ))}
            </ul>
            <button onClick={() => (clearHistory())}>Clear History</button>
          </>
        )}
      </section>
    );
}

export default HistoryList;