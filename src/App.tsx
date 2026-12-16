import { mockAnalysis } from "./mockData";
import AspectList from "./components/AspectList";



function App() {
  return (
    <>
      <h1>mbg-absa-web</h1>
      <p>{mockAnalysis.comment}</p>
      <AspectList results={mockAnalysis.results} />
    </>
  );
}

export default App;

