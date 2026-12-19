import { useState } from "react";
import type { AnalysisResult } from "./types";
import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";


function App() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  function handleAnalyze( result: AnalysisResult ) {
    setAnalysis(result);
    setHistory([result, ...history ])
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

      {history.length === 0 ? (
        <p>No analyses yet.</p>
      ) : (
        <>
          <ul>
            {history.map((item) => (
              <li key={item.id}>{item.comment}</li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
export default App;
