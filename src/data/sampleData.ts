import type {
  DashboardSampleSummary,
  FeatureKey,
  TransactionInput,
} from '../types/fraud';

export const PCA_FEATURE_KEYS: FeatureKey[] = [
  'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7',
  'V8', 'V9', 'V10', 'V11', 'V12', 'V13', 'V14',
  'V15', 'V16', 'V17', 'V18', 'V19', 'V20', 'V21',
  'V22', 'V23', 'V24', 'V25', 'V26', 'V27', 'V28',
];

/**
 * Sample preview dataset used strictly for initial Dashboard visualization.
 * Live transaction checks always query the Python FastAPI ML backend.
 */
export const INITIAL_DASHBOARD_SAMPLE: DashboardSampleSummary = {
  totalTransactions: 1500,
  genuineTransactions: 1412,
  fraudulentTransactions: 88,
  recentSampleRows: [
    {
      id: 'TXN-84920',
      timeSeconds: 406,
      amount: 149.62,
      cardMasked: '•••• 4821',
      category: 'Retail Purchase',
      status: 'genuine',
    },
    {
      id: 'TXN-84921',
      timeSeconds: 472,
      amount: 529.0,
      cardMasked: '•••• 9014',
      category: 'Online Electronics',
      status: 'fraud',
    },
    {
      id: 'TXN-84922',
      timeSeconds: 1204,
      amount: 24.5,
      cardMasked: '•••• 1137',
      category: 'Grocery & Dining',
      status: 'genuine',
    },
    {
      id: 'TXN-84923',
      timeSeconds: 2349,
      amount: 1840.25,
      cardMasked: '•••• 6640',
      category: 'Cross-Border Transfer',
      status: 'fraud',
    },
    {
      id: 'TXN-84924',
      timeSeconds: 3110,
      amount: 67.8,
      cardMasked: '•••• 3295',
      category: 'Fuel & Transit',
      status: 'genuine',
    },
    {
      id: 'TXN-84925',
      timeSeconds: 4185,
      amount: 312.4,
      cardMasked: '•••• 7702',
      category: 'Utility Billing',
      status: 'genuine',
    },
  ],
};

export const EMPTY_TRANSACTION_INPUT: TransactionInput = {
  Time: 0,
  Amount: 0,
  V1: 0, V2: 0, V3: 0, V4: 0, V5: 0, V6: 0, V7: 0,
  V8: 0, V9: 0, V10: 0, V11: 0, V12: 0, V13: 0, V14: 0,
  V15: 0, V16: 0, V17: 0, V18: 0, V19: 0, V20: 0, V21: 0,
  V22: 0, V23: 0, V24: 0, V25: 0, V26: 0, V27: 0, V28: 0,
};

/**
 * Sample input rows formatted after the public ULB Credit Card Fraud Detection dataset.
 * Used only to pre-fill form fields for convenience during a live demo.
 */
export const SAMPLE_GENUINE_INPUT: TransactionInput = {
  Time: 406,
  Amount: 149.62,
  V1: -1.3598,
  V2: -0.0728,
  V3: 2.5363,
  V4: 1.3782,
  V5: -0.3383,
  V6: 0.4624,
  V7: 0.2396,
  V8: 0.0987,
  V9: 0.3638,
  V10: 0.0908,
  V11: -0.5516,
  V12: -0.6178,
  V13: -0.9914,
  V14: -0.3112,
  V15: 1.4682,
  V16: -0.4704,
  V17: 0.208,
  V18: 0.0258,
  V19: 0.404,
  V20: 0.2514,
  V21: -0.0183,
  V22: 0.2778,
  V23: -0.1105,
  V24: 0.0669,
  V25: 0.1285,
  V26: -0.1891,
  V27: 0.1336,
  V28: -0.0211,
};

export const SAMPLE_FRAUD_INPUT: TransactionInput = {
  Time: 472,
  Amount: 529.0,
  V1: -3.0435,
  V2: -3.1573,
  V3: 1.0885,
  V4: 2.2886,
  V5: 1.3598,
  V6: -1.0648,
  V7: 0.3256,
  V8: -0.0678,
  V9: -0.2709,
  V10: -0.8386,
  V11: -0.4146,
  V12: -0.5031,
  V13: 0.6765,
  V14: -1.692,
  V15: 2.0006,
  V16: 0.6668,
  V17: 0.5997,
  V18: 1.7253,
  V19: 0.2833,
  V20: 2.1023,
  V21: 0.6617,
  V22: 0.4355,
  V23: 1.376,
  V24: -0.2938,
  V25: 0.2798,
  V26: -0.1454,
  V27: -0.2528,
  V28: 0.0358,
};
