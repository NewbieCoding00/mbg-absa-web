import type { AnalysisResult } from "./types";
import type { SentimentOrNotMentioned } from "./types";

function getLabel(text: string, positiveWord: string, negativeWord: string): SentimentOrNotMentioned {
    if (text.includes(negativeWord)) {
        return 'negative';
    }
    if (text.includes(positiveWord)) {
        return 'positive';
    }
    return "not_mentioned";
}

export function analyzeComment(comment : string): AnalysisResult {
    const lower = comment.toLowerCase();

    return {
      id: crypto.randomUUID(),
      comment,
      results: [
        { aspect: "health_impact", label: getLabel(lower, "sehat", "tidak sehat") },
        { aspect: "food_quality", label: getLabel(lower, "banyak", "sedikit") },
        { aspect: "budget", label: getLabel(lower, "murah", "mahal") },
        { aspect: "governance", label: getLabel(lower, "program bagus", "program tidak bagus") },
        { aspect: "logistics", label: getLabel(lower, "merata", "tidak merata") },
      ],
    };
}


