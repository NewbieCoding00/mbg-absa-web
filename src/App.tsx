import { mockAnalysis } from "./mockData";
import SentimentBadge from "./components/SentimentBadge";

function App() {
  return (
    <>
      <h1>mbg-absa-web</h1>
      <p>{mockAnalysis.comment}</p>
      <SentimentBadge label="positive" />
      <SentimentBadge label="negative" />
      <SentimentBadge label="neutral" />
      <SentimentBadge label="not_mentioned" />
    </>
  );
}

export default App;

