// combining the 3 sentiments 
export type Sentiment = "positive" | "negative" | "neutral" ;

export type SentimentOrNotMentioned = Sentiment | 'not_mentioned';

// the 5 aspects
export type Aspect = 'food_quality' | 'budget' | 'governance' | 'health_impact' | 'logistics'

export type AspectResult = {
  aspect: Aspect; // aspect
  label: SentimentOrNotMentioned;        // my combined type
}

export type AnalysisResult = {
  id: string;
  comment: string;
  results: AspectResult[]; // an array of AspectResult
}