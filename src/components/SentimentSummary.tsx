import type { AspectResult } from "../types";

type SentimentresultProps = {
    results: AspectResult[];
}

function SentimentResult({results}: SentimentresultProps) {

    const positiveCount = results.filter((result) => result.label === "positive").length;
    
    const negativeCount = results.filter((result) => result.label === "negative").length;
    
    const neutralCount = results.filter((result) => result.label === "neutral").length;

    return (
      <section>
        <h2>result</h2>
        <p>Positive : {positiveCount}</p>
        <p>Negative : {negativeCount}</p>
        <p>Neutral : {neutralCount}</p>
      </section>
    );
}

export default SentimentResult;