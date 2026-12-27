import type { AspectResult, SentimentOrNotMentioned } from "../types";
import "./SentimentSummary.css";
import { labelText } from "../labels";

type SentimentSummaryProps = {
  results: AspectResult[];
};
const labels: SentimentOrNotMentioned[] = [
  "positive",
  "negative",
  "neutral",
  "not_mentioned",
];

function SentimentSummary({ results }: SentimentSummaryProps) {
  return (
    <section>
      <h2>Summary</h2>
      {labels.map((label) => {
        const count = results.filter((result) => result.label === label).length;
        const percent = (count / results.length) * 100;

        return (
          <div key={label}>
            <p>
              {labelText[label]}: {count}
            </p>
            <div
              className={`bar-${label} summary-bar`}
              style={{ width: `${percent}%` }}
            />
          </div>
        );
      })}
    </section>
  );
}

export default SentimentSummary;
