import type { AnalysisResult } from './types';

export const mockAnalysis: AnalysisRresesult = {
  id: "mock-1",
  comment: "Porsinya sedikit, tapi anak saya jadi lebih sehat.",
  results: [
    { aspect: "health_impact", label: "positive" },
    { aspect: "food_quality", label: "negative" },
    { aspect: "budget", label: "not_mentioned" },
    { aspect: "governance", label: "not_mentioned" },
    { aspect: "logistics", label: "not_mentioned" },
  ],
};
