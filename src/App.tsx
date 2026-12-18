import { useState } from "react";
import type { AnalysisResult } from "./types";
import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";

function App() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  return (
    <>
      <h1>mbg-absa-web</h1>
      <CommentForm onAnalyze={setAnalysis} />

      {analysis ? (
        <>
          <p>{analysis.comment}</p>
          <AspectList results={analysis.results} />
        </>
      ) : (
        <p>Enter a comment to see the analysis.</p>
      )}
    </>
  );
}

export default App;
