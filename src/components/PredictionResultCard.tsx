import { motion } from 'motion/react';
import { RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { PredictionResponse } from '../types/fraud';

interface PredictionResultCardProps {
  result: PredictionResponse;
  onCheckAnother: () => void;
}

export function PredictionResultCard({
  result,
  onCheckAnother,
}: PredictionResultCardProps) {
  const isFraud = result.prediction === 1;

  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(result.amount);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      aria-live="polite"
      className={`rounded-xl border bg-white p-6 sm:p-8 ${
        isFraud ? 'border-red-200' : 'border-emerald-200'
      }`}
    >
      {/* Top status header */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b ${
          isFraud ? 'border-red-100' : 'border-emerald-100'
        }`}
      >
        <div className="flex items-start sm:items-center gap-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
              isFraud
                ? 'bg-red-50 text-[#DC2626]'
                : 'bg-emerald-50 text-[#16A34A]'
            }`}
          >
            {isFraud ? (
              <ShieldAlert className="w-6 h-6" aria-hidden="true" />
            ) : (
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            )}
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Prediction Status · Class {result.prediction}
            </p>
            <h2
              className={`font-display text-2xl font-bold tracking-tight mt-0.5 ${
                isFraud ? 'text-[#DC2626]' : 'text-[#16A34A]'
              }`}
            >
              {isFraud
                ? 'Potential Fraudulent Transaction'
                : 'Genuine Transaction'}
            </h2>
          </div>
        </div>

        <div className="sm:text-right">
          <p className="text-xs font-medium text-slate-500">Transaction Amount</p>
          <p className="font-mono text-2xl font-bold text-navy-900 tabular-nums mt-0.5">
            {formattedAmount}
          </p>
        </div>
      </div>

      {/* Clear result message & model explanation */}
      <div className="py-6 space-y-4">
        <p className="text-base text-slate-800 leading-relaxed">
          {isFraud
            ? 'Alert: The transaction pattern exhibits anomalies consistent with fraudulent activity. Recommend holding authorization and verifying directly with the cardholder.'
            : 'Cleared: The submitted transaction features align with normal cardholder spending behavior with no fraudulent anomaly detected.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <div>
            <p className="text-xs font-medium text-slate-500">Transaction Time</p>
            <p className="font-mono text-sm font-semibold text-navy-900 tabular-nums mt-1">
              {result.time.toLocaleString()} s
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Classification Model</p>
            <p className="text-sm font-semibold text-navy-900 mt-1">
              {result.model || 'Random Forest Classifier'}
            </p>
          </div>

          {typeof result.fraud_probability === 'number' && (
            <div>
              <p className="text-xs font-medium text-slate-500">
                Fraud Probability Score
              </p>
              <p className="font-mono text-sm font-semibold text-navy-900 tabular-nums mt-1">
                {(result.fraud_probability * 100).toFixed(2)}%
              </p>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-500 leading-relaxed pt-2">
          This result is returned directly by the trained Machine Learning model
          (Random Forest Classifier built with Scikit-learn) running on the
          connected Python FastAPI backend.
        </p>
      </div>

      {/* Action button */}
      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onCheckAnother}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          Check Another Transaction
        </button>
      </div>
    </motion.section>
  );
}
