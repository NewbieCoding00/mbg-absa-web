import { useState } from "react";
import type { AnalysisResult } from "./types";
import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";
import HistoryList from "./components/HistoryList";
import CountComment from "./components/CountComment";

function App() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  function handleAnalyze( result: AnalysisResult ) {
    setAnalysis(result);
    setHistory([result, ...history ])
  }

  function handleClear( ) {
    setHistory([]);
  }

  function handleSelect( item : AnalysisResult) {
    setAnalysis(item);
  }

  return (
    <>
      <h1>mbg-absa-web</h1>
      <CommentForm onAnalyze={handleAnalyze} />

      {analysis ? (
        <>
          <p>{analysis.comment}</p>
          <AspectList results={analysis.results} />
        </>
      ) : (
        <p>Enter a comment to see the analysis.</p>
      )}

     <HistoryList history={history} onClear={handleClear} onSelect={handleSelect} />
     <CountComment count={history.length} />
    </>
  );
}
export default App;
