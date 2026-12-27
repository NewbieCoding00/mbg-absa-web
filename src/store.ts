import { create } from "zustand";
import type { AnalysisResult } from "./types";

interface AnalysisState {
  analysis: AnalysisResult | null;
  history: AnalysisResult[];
  addAnalysis: (result: AnalysisResult) => void;
  clearHistory: () => void;
  selectAnalysis: (item: AnalysisResult) => void;
}

export const useAnalysisStore = create<AnalysisState>()((set) => ({
  analysis: null,
  history: [],
  addAnalysis: (item) =>
    set((state) => ({ analysis: item, history: [item, ...state.history] })),
  clearHistory: () => set({ history: [] }),
  selectAnalysis: (item) => set({ analysis: item }),
}));
