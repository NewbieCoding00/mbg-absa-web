import type { Aspect, AspectResult} from "../types";
import SentimentBadge from "./SentimentBadge";

type AspectListProps = {
    results: AspectResult[];
}


const aspectText: Record<Aspect, string> = {
    food_quality: "Food Quality",
    budget: "Budget",
    governance: "Governance and Implementation",
    health_impact: "Health Impact",
    logistics: "Logistics and distributions",
}

function AspectList({ results } : AspectListProps) {
    return (
      <ul>
        {" "}
        {results.map((result) => (
          <li key={aspectText[result.aspect]}>
            {result.aspect}
            <SentimentBadge label={result.label} />
          </li>
        ))}
      </ul>
    );
}

export default AspectList;