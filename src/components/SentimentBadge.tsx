import type { SentimentOrNotMentioned } from '../types';
import './SentimentBadge.css';
import { labelText } from '../labels';

type SentimentBadgeProps = {
    label: SentimentOrNotMentioned;
};


function SentimentBadge({ label } : SentimentBadgeProps) {
    return <span className={`badge ${label}`}>{labelText[label]}</span>;

}
 
export default SentimentBadge;

