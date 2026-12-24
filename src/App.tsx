import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";
import HistoryList from "./components/HistoryList";
import AnalysisCount from "./components/AnalysisCount";
import { useAnalysisStore } from "./store";
import SentimentSummary from "./components/SentimentSummary";

function App() {

  const analysis = useAnalysisStore((state) => state.analysis);


  return (
    <main className="container">
      <h1>mbg-absa-web</h1>
      <p>Demo: labels come from simple keyword rules. The real model isn't connected yet.</p>
      <CommentForm />

      {analysis ? (
        <>
          <p>{analysis.comment}</p>
          <SentimentSummary results={analysis.results} />
          <AspectList results={analysis.results} />
        </>
      ) : (
        <p>Enter a comment to see the analysis.</p>
      )}

      <HistoryList />
      <AnalysisCount />
    </main>
  );
}
export default App;
