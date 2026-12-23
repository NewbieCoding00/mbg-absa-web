import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";
import HistoryList from "./components/HistoryList";
import CountComment from "./components/AnalysisCount";
import { useAnalysisStore } from "./store";


function App() {

  const analysis = useAnalysisStore((state) => state.analysis);


  return (
    <main className="container">
      <h1>mbg-absa-web</h1>
      <CommentForm />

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
    </main>
  );
}
export default App;
