import { mockAnalysis } from "./mockData";
import SentimentBadge from "./components/SentimentBadge";



function App() {
  return (
    <>
      <h1>mbg-absa-web</h1>
      <p>{mockAnalysis.comment}</p>
        <ul>
          {mockAnalysis.results.map((result) => (
            
            <li key={result.aspect}>{result.aspect}
            <SentimentBadge label={result.label} />
            </li>
          ))}
        </ul>
    </>
  );
}

export default App;

