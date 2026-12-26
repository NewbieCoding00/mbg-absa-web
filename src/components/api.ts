import { analyzeComment } from "../mockAnalyze";
import type { AnalysisResult } from "../types";


const apiURL = import.meta.env.VITE_API_URL;

export async function fetchAnalysis(comment: string) : Promise<AnalysisResult> {

    if (!apiURL) {
        return analyzeComment(comment);
        
    }

    const response = await fetch(`${apiURL}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment }),
});

    if (!response.ok) {
        throw new Error("Could not be loaded");
    }

    

    return await response.json();
}