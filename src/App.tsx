import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";
import HistoryList from "./components/HistoryList";
import CountComment from "./components/CountComment";
import { useAnalysisStore } from "./store";

function App() {

  const analysis = useAnalysisStore((state) => state.analysis);


  const addAnalysis = useAnalysisStore((state) => state.addAnalysis);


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

     <HistoryList  />
     <CountComment />
    </>
  );
}
export default App;
