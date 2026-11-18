export type AppView = 'dashboard' | 'detect' | 'model';

export type FeatureKey =
  | 'V1' | 'V2' | 'V3' | 'V4' | 'V5' | 'V6' | 'V7'
  | 'V8' | 'V9' | 'V10' | 'V11' | 'V12' | 'V13' | 'V14'
  | 'V15' | 'V16' | 'V17' | 'V18' | 'V19' | 'V20' | 'V21'
  | 'V22' | 'V23' | 'V24' | 'V25' | 'V26' | 'V27' | 'V28';

export interface TransactionInput {
  Time: number;
  Amount: number;
  V1: number;
  V2: number;
  V3: number;
  V4: number;
  V5: number;
  V6: number;
  V7: number;
  V8: number;
  V9: number;
  V10: number;
  V11: number;
  V12: number;
  V13: number;
  V14: number;
  V15: number;
  V16: number;
  V17: number;
  V18: number;
  V19: number;
  V20: number;
  V21: number;
  V22: number;
  V23: number;
  V24: number;
  V25: number;
  V26: number;
  V27: number;
  V28: number;
}

export interface PredictionResponse {
  prediction: 0 | 1;
  label?: string;
  fraud_probability?: number;
  amount: number;
  time: number;
  model?: string;
}

export interface BackendHealthResponse {
  status: string;
  model_loaded?: boolean;
  algorithm?: string;
}

export interface SampleTransactionRow {
  id: string;
  timeSeconds: number;
  amount: number;
  cardMasked: string;
  category: string;
  status: 'genuine' | 'fraud';
}

export interface DashboardSampleSummary {
  totalTransactions: number;
  genuineTransactions: number;
  fraudulentTransactions: number;
  recentSampleRows: SampleTransactionRow[];
}
