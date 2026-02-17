export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface CashFlowPoint {
  label: string;
  operatingCash: number;
  netIncome: number;
}

export interface FinancialMetric {
  label: string;
  value: string;
  description: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface Ratio {
  name: string;
  value: string;
  interpretation: string;
}

export interface ReportAnalysis {
  companyName: string;
  fiscalYear: string;
  summary: {
    overview: string;
    highlights: string[];
    challenges: string[];
    futureOutlook: string;
  };
  keyMetrics: FinancialMetric[];
  
  // New Sections
  traderAnalysis: {
    ratios: Ratio[];
    keyDecisions: string[];
  };
  lenderAnalysis: {
    insights: string[];
  };
  surprises: string;
  cashReality: {
    status: string;
    source: string;
    sturdiness: string;
  };
  sideBySide: {
    goodNews: string[];
    warningSigns: string[];
  };
  managementBets: {
    investingIn: string[];
    cuttingBack: string[];
    admittedRisks: string[];
  };
  honestyBadge: {
    score: number; // 1-10
    label: string;
    explanation: string;
  };
  glossary: { term: string; definition: string }[];
  bottomLine: string;

  charts: {
    revenue: ChartDataPoint[];
    profit: ChartDataPoint[];
    expenses: ChartDataPoint[];
    cashFlow: CashFlowPoint[];
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  ANALYZING = 'ANALYZING',
  DASHBOARD = 'DASHBOARD',
  ERROR = 'ERROR'
}
