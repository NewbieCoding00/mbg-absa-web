import type { AspectResult } from "../types";
import './SentimentSummary.css';

type SentimentresultProps = {
    results: AspectResult[];
}

function SentimentResult({results}: SentimentresultProps) {

    const positiveCount = results.filter((result) => result.label === "positive").length;
    
    const negativeCount = results.filter((result) => result.label === "negative").length;
    
    const neutralCount = results.filter((result) => result.label === "neutral").length;

    const notMentionedCount = results.filter((result) => result.label === "not_mentioned").length;


    const percentPositive = (positiveCount / results.length) * 100;

    return (
      <section>
        <h2>result</h2>
        <p>Positive : {positiveCount}</p>
        <div className="summary-bar bar-positive" style={{ width: `${percentPositive}%` }} />
        <p>Negative : {negativeCount}</p>
        <p>Neutral : {neutralCount}</p>
        <p>Not Mentioned: {notMentionedCount}</p>
      </section>
    );
}

export default SentimentResult;