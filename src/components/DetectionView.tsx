import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  Server,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  EMPTY_TRANSACTION_INPUT,
  PCA_FEATURE_KEYS,
  SAMPLE_FRAUD_INPUT,
  SAMPLE_GENUINE_INPUT,
} from '../data/sampleData';
import {
  BackendUnavailableError,
  checkBackendHealth,
  DEFAULT_FASTAPI_URL,
  predictTransaction,
} from '../services/fraudApi';
import type {
  BackendHealthResponse,
  PredictionResponse,
  TransactionInput,
} from '../types/fraud';
import { PredictionResultCard } from './PredictionResultCard';

interface DetectionViewProps {
  onBackToDashboard: () => void;
}

type ConnectionState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'connected'; info: BackendHealthResponse }
  | { status: 'error'; message: string };

export function DetectionView({ onBackToDashboard }: DetectionViewProps) {
  const [apiBaseUrl, setApiBaseUrl] = useState<string>(DEFAULT_FASTAPI_URL);
  const [formValues, setFormValues] = useState<TransactionInput>(
    EMPTY_TRANSACTION_INPUT
  );
  const [showAllFeatures, setShowAllFeatures] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [predictionResult, setPredictionResult] =
    useState<PredictionResponse | null>(null);
  const [apiError, setApiError] = useState<{
    message: string;
    endpoint?: string;
  } | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    status: 'idle',
  });

  const handleFieldChange = (
    key: keyof TransactionInput,
    rawValue: string
  ) => {
    const parsed = rawValue === '' ? 0 : Number(rawValue);
    setFormValues((prev) => ({
      ...prev,
      [key]: Number.isFinite(parsed) ? parsed : 0,
    }));
  };

  const handleLoadSample = (sample: TransactionInput) => {
    setFormValues({ ...sample });
    setPredictionResult(null);
    setApiError(null);
  };

  const handleResetForm = () => {
    setFormValues({ ...EMPTY_TRANSACTION_INPUT });
    setPredictionResult(null);
    setApiError(null);
  };

  const handleCheckConnection = async () => {
    setConnectionState({ status: 'checking' });
    try {
      const info = await checkBackendHealth(apiBaseUrl);
      setConnectionState({ status: 'connected', info });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach FastAPI backend.';
      setConnectionState({ status: 'error', message });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setPredictionResult(null);

    if (formValues.Amount < 0 || formValues.Time < 0) {
      setApiError({
        message: 'Transaction Amount and Transaction Time must be 0 or greater.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await predictTransaction(apiBaseUrl, formValues);
      setPredictionResult(result);
    } catch (err) {
      if (err instanceof BackendUnavailableError) {
        setApiError({
          message: err.message,
          endpoint: err.endpoint,
        });
      } else {
        setApiError({
          message:
            err instanceof Error
              ? err.message
              : 'An unexpected error occurred while contacting the backend.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCheckAnother = () => {
    setPredictionResult(null);
    setApiError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="text-xs font-medium text-sky-700 hover:text-sky-800 hover:underline mb-2 cursor-pointer"
          >
            &larr; Back to Dashboard
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
            Transaction Fraud Detection
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Enter transaction parameters to run real-time classification via the
            Python FastAPI Random Forest model.
          </p>
        </div>
      </div>

      {/* Python FastAPI Endpoint Configuration */}
      <section
        aria-label="Backend API Configuration"
        className="rounded-xl bg-white border border-slate-200 p-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-navy-900 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
              <Server className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <label
                htmlFor="fastapi-url"
                className="block text-sm font-semibold text-navy-900"
              >
                Python FastAPI Backend URL
              </label>
              <p className="text-xs text-slate-500 mt-0.5">
                Predictions are sent to{' '}
                <code className="font-mono text-slate-700">/predict</code>. No
                predictions are simulated locally.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 md:max-w-lg">
            <input
              id="fastapi-url"
              type="url"
              value={apiBaseUrl}
              onChange={(e) => {
                setApiBaseUrl(e.target.value);
                setConnectionState({ status: 'idle' });
              }}
              placeholder="http://127.0.0.1:8000"
              className="flex-1 min-w-0 px-3.5 py-2 text-sm font-mono text-navy-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
            <button
              type="button"
              onClick={handleCheckConnection}
              disabled={connectionState.status === 'checking'}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-navy-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {connectionState.status === 'checking' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  Checking...
                </>
              ) : (
                'Test Connection'
              )}
            </button>
          </div>
        </div>

        {/* Real Health Check Result (only shown after user clicks Test Connection) */}
        {connectionState.status === 'connected' && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-[#16A34A]">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Backend reachable ·{' '}
              {connectionState.info.model_loaded
                ? `Model loaded (${connectionState.info.algorithm || 'RandomForestClassifier'})`
                : 'Server responded, but trained model artifacts are not loaded yet'}
            </span>
          </div>
        )}

        {connectionState.status === 'error' && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2 text-xs font-medium text-[#DC2626]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{connectionState.message}</span>
          </div>
        )}
      </section>

      {/* Prediction Result Section (shown when backend returns 0 or 1) */}
      {predictionResult && (
        <PredictionResultCard
          result={predictionResult}
          onCheckAnother={handleCheckAnother}
        />
      )}

      {/* Backend Unavailable / Validation Error Alert */}
      {apiError && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 p-5 sm:p-6 text-slate-900"
        >
          <div className="flex items-start gap-3.5">
            <AlertCircle
              className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-2 flex-1 min-w-0">
              <h2 className="font-display text-base font-bold text-[#DC2626]">
                Backend Unavailable — Prediction Could Not Be Completed
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {apiError.message}
              </p>
              {apiError.endpoint && (
                <p className="text-xs font-mono text-slate-600 break-all">
                  Target endpoint: {apiError.endpoint}
                </p>
              )}
              <div className="mt-3 pt-3 border-t border-red-200/80">
                <p className="text-xs font-semibold text-navy-900 flex items-center gap-1.5 mb-1.5">
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  How to start the included Python FastAPI backend:
                </p>
                <pre className="text-xs font-mono bg-navy-900 text-sky-200 p-3 rounded-lg overflow-x-auto">
                  {`cd backend\npip install -r requirements.txt\npython train_model.py\nuvicorn main:app --reload --port 8000`}
                </pre>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Transaction Input Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        {/* Form header + sample input helpers */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h2 className="font-display text-lg font-semibold text-navy-900">
              Transaction Features
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Required fields from the public Credit Card Fraud Detection dataset
              (Time, Amount, and PCA features V1–V28).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleLoadSample(SAMPLE_GENUINE_INPUT)}
              className="px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Load Genuine Sample
            </button>
            <button
              type="button"
              onClick={() => handleLoadSample(SAMPLE_FRAUD_INPUT)}
              className="px-3 py-1.5 text-xs font-medium text-red-800 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Load Fraud Sample
            </button>
            <button
              type="button"
              onClick={handleResetForm}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Reset Fields
            </button>
          </div>
        </div>

        {/* Primary Transaction Fields: Amount & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="tx-amount"
              className="block text-sm font-semibold text-navy-900 mb-1.5"
            >
              Transaction Amount ($)
            </label>
            <input
              id="tx-amount"
              type="number"
              step="0.01"
              min="0"
              required
              value={formValues.Amount}
              onChange={(e) => handleFieldChange('Amount', e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-navy-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="e.g. 149.62"
            />
            <p className="text-xs text-slate-500 mt-1">
              Total transaction monetary value.
            </p>
          </div>

          <div>
            <label
              htmlFor="tx-time"
              className="block text-sm font-semibold text-navy-900 mb-1.5"
            >
              Transaction Time (seconds)
            </label>
            <input
              id="tx-time"
              type="number"
              step="1"
              min="0"
              required
              value={formValues.Time}
              onChange={(e) => handleFieldChange('Time', e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums text-navy-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="e.g. 406"
            />
            <p className="text-xs text-slate-500 mt-1">
              Seconds elapsed since the first dataset transaction.
            </p>
          </div>
        </div>

        {/* PCA Dataset Features V1 - V28 */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">
                Dataset PCA Features (V1 – V28)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Anonymized principal component inputs required by the Random
                Forest model.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllFeatures((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer whitespace-nowrap shrink-0"
            >
              {showAllFeatures ? (
                <>
                  Hide V1–V28
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show V1–V28
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          {showAllFeatures && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {PCA_FEATURE_KEYS.map((key) => (
                <div key={key}>
                  <label
                    htmlFor={`feature-${key}`}
                    className="block font-mono text-xs font-medium text-slate-600 mb-1"
                  >
                    {key}
                  </label>
                  <input
                    id={`feature-${key}`}
                    type="number"
                    step="any"
                    required
                    value={formValues[key]}
                    onChange={(e) => handleFieldChange(key, e.target.value)}
                    className="w-full px-2.5 py-2 text-xs font-mono tabular-nums text-navy-900 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Footer */}
        <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            All 30 numerical features will be sent as JSON to the FastAPI{' '}
            <code className="font-mono text-slate-700">/predict</code> endpoint.
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 disabled:opacity-60 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Detecting Fraud...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-sky-400" aria-hidden="true" />
                Detect Fraud
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
