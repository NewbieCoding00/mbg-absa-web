import type { Aspect, AspectResult} from "../types";
import SentimentBadge from "./SentimentBadge";
import './AspectList.css'

type AspectListProps = {
    results: AspectResult[];
}


const aspectText: Record<Aspect, string> = {
    food_quality: "Food Quality",
    budget: "Budget",
    governance: "Governance and Implementation",
    health_impact: "Health Impact",
    logistics: "Logistics and Distributions",
}

function AspectList({ results } : AspectListProps) {
    return (
      <ul className="aspect-list">
        {results.map((result) => (
          <li key={aspectText[result.aspect]} className="aspect-result-row">
            {aspectText[result.aspect]}
            <SentimentBadge label={result.label} />
          </li>
        ))}
      </ul>
    );
}

export default AspectList;