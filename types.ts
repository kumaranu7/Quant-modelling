
export interface MetricAnalysis {
  score: number;
  label: string;
  summary: string;
  details: string[];
}

export interface QuantitativeModeling {
  pricePrediction: {
    low: number;
    median: number;
    high: number;
    timeframe: string;
  };
  factorAnalysis: {
    momentum: number;
    volatility: number;
    quality: number;
    value: number;
  };
}

export interface AnalysisResult {
  symbol: string;
  companyName: string;
  overallScore: number;
  recommendation: 'STRONG_BUY' | 'BUY' | 'HOLD' | 'SELL' | 'STRONG_SELL';
  proofOfVerdict: string;
  quantitative: MetricAnalysis & { modeling: QuantitativeModeling };
  valuation: MetricAnalysis;
  sentiment: MetricAnalysis;
  fundamental: MetricAnalysis;
  technical: MetricAnalysis;
  risk: MetricAnalysis;
  macro: MetricAnalysis;
  qualitative: MetricAnalysis;
  sources: { title: string; url: string }[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
