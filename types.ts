export type Sentiment = "positive" | "negative" | "neutral" ;

export type SentimentOrNotMentioned = Sentiment | 'not_mentioned';


export type Aspect = 'food_quality' | 'budget' | 'governance' | 'health_impact' | 'logistics'

export type AspectResult = {
  aspect: Aspect; // aspect
  label: SentimentOrNotMentioned;        
}

export type AnalysisResult = {
  id: string;
  comment: string;
  results: AspectResult[]; 
}