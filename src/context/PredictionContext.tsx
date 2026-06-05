import { createContext, useContext, useState, type ReactNode } from 'react';
import type { PredictionResult } from '../types';

interface PredictionContextType {
  result: PredictionResult | null;
  setResult: (result: PredictionResult | null) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (v: boolean) => void;
}

const PredictionContext = createContext<PredictionContextType | undefined>(undefined);

export function PredictionProvider({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  return (
    <PredictionContext.Provider value={{ result, setResult, isAnalyzing, setIsAnalyzing }}>
      {children}
    </PredictionContext.Provider>
  );
}

export function usePrediction() {
  const context = useContext(PredictionContext);
  if (!context) throw new Error('usePrediction must be used within PredictionProvider');
  return context;
}
