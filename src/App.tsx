import { mockAnalysis } from "./mockData";
import AspectList from "./components/AspectList";
import CommentForm from "./components/CommentForm";


function App() {
  return (
    <>
      <h1>mbg-absa-web</h1>
      <p>{mockAnalysis.comment}</p>
      <CommentForm />
      <AspectList results={mockAnalysis.results} />
    </>
  );
}

export default App;

