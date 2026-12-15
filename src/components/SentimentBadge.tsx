import type { SentimentOrNotMentioned } from '../types';
import './SentimentBadge.css';


type SentimentBadgeProps = {
    label: SentimentOrNotMentioned;
};

const labelText: Record<SentimentOrNotMentioned, string> = {
  positive: "Positive",
  negative: "Negative",
  neutral: "Neutral",
  not_mentioned: "Not Mentioned",
};

function SentimentBadge({ label } : SentimentBadgeProps) {
    return <span className={`badge ${label}`}>{labelText[label]}</span>;

}
 
export default SentimentBadge;

