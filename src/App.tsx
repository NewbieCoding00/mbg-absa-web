import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";
import HistoryList from "./components/HistoryList";
import CountComment from "./components/CountComment";
import { useAnalysisStore } from "./store";

function App() {

  const analysis = useAnalysisStore((state) => state.analysis);
  const history = useAnalysisStore((state) => state.history)

  const addAnalysis = useAnalysisStore((state) => state.addAnalysis);
  const clearHistory = useAnalysisStore((state) => state.clearHistory);
  const selectAnalysis = useAnalysisStore((state) => state.selectAnalysis);

  return (
    <>
      <h1>mbg-absa-web</h1>
      <CommentForm onAnalyze={addAnalysis} />

      {analysis ? (
        <>
          <p>{analysis.comment}</p>
          <AspectList results={analysis.results} />
        </>
      ) : (
        <p>Enter a comment to see the analysis.</p>
      )}

     <HistoryList history={history} onClear={clearHistory} onSelect={selectAnalysis} />
     <CountComment count={history.length} />
    </>
  );
}
export default App;
