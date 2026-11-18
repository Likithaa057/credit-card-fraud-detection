import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { INITIAL_DASHBOARD_SAMPLE } from '../data/sampleData';
import { TransactionPieChart } from './TransactionPieChart';

interface DashboardViewProps {
  onCheckTransaction: () => void;
  onViewModelInfo: () => void;
}

export function DashboardView({
  onCheckTransaction,
  onViewModelInfo,
}: DashboardViewProps) {
  const {
    totalTransactions,
    genuineTransactions,
    fraudulentTransactions,
    recentSampleRows,
  } = INITIAL_DASHBOARD_SAMPLE;

  const genuinePct = ((genuineTransactions / totalTransactions) * 100).toFixed(1);
  const fraudPct = ((fraudulentTransactions / totalTransactions) * 100).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Dark Navy Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-navy-900 text-white border border-navy-800 px-6 py-8 sm:px-10 sm:py-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-sky-300 tracking-wide">
              Machine Learning Security Dashboard · Sample Preview
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              Credit Card Fraud Detection System
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Detect suspicious credit card transactions using Machine Learning.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span>Random Forest Classifier</span>
              <span aria-hidden="true">·</span>
              <span>Scikit-learn &amp; FastAPI</span>
              <span aria-hidden="true">·</span>
              <span>Public Credit Card Fraud Dataset</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onCheckTransaction}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-950 bg-sky-400 hover:bg-sky-300 active:bg-sky-500 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              Check Transaction
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onViewModelInfo}
              className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-slate-200 hover:text-white border border-navy-700 hover:border-sky-400/50 rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              API &amp; Model Info
            </button>
          </div>
        </div>
      </motion.section>

      {/* 3 Primary Metric Cards */}
      <section aria-label="Transaction Summary Metrics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Total Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-600">
                Total Transactions
              </span>
              <span className="w-9 h-9 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <Activity className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-navy-900 tabular-nums">
                {totalTransactions.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Sample dataset preview batch
              </p>
            </div>
          </motion.div>

          {/* Genuine Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-600">
                Genuine Transactions
              </span>
              <span className="w-9 h-9 rounded-lg bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[#16A34A] tabular-nums">
                {genuineTransactions.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {genuinePct}% of sample transactions · Class 0
              </p>
            </div>
          </motion.div>

          {/* Fraudulent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-600">
                Fraudulent Transactions
              </span>
              <span className="w-9 h-9 rounded-lg bg-red-50 text-[#DC2626] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-[#DC2626] tabular-nums">
                {fraudulentTransactions.toLocaleString()}
              </p>
              <p className="text-xs text-slate-500 mt-1 tabular-nums">
                {fraudPct}% of sample transactions · Class 1
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pie Chart + Sample Transaction Preview Table */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Pie Chart Card */}
        <div className="lg:col-span-5 rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
          <div className="mb-4">
            <h2 className="font-display text-lg font-semibold text-navy-900">
              Genuine vs Fraudulent Split
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Initial dashboard preview distribution across sample records
            </p>
          </div>

          <TransactionPieChart
            genuineCount={genuineTransactions}
            fraudulentCount={fraudulentTransactions}
          />
        </div>

        {/* Sample Transactions Table */}
        <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-navy-900">
                  Sample Transaction Preview
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Illustrative records only. Use Check Transaction for real ML
                  predictions.
                </p>
              </div>
              <button
                type="button"
                onClick={onCheckTransaction}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Run live check &rarr;
              </button>
            </div>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-2.5 pr-3">Transaction</th>
                    <th className="py-2.5 px-3">Card</th>
                    <th className="py-2.5 px-3 text-right">Time (s)</th>
                    <th className="py-2.5 px-3 text-right">Amount</th>
                    <th className="py-2.5 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {recentSampleRows.map((row) => {
                    const isFraud = row.status === 'fraud';
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3 pr-3">
                          <div className="font-mono text-xs font-medium text-navy-900">
                            {row.id}
                          </div>
                          <div className="text-xs text-slate-500">
                            {row.category}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono text-xs text-slate-600 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5">
                            <CreditCard
                              className="w-3.5 h-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            {row.cardMasked}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {row.timeSeconds.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-xs font-semibold text-navy-900 tabular-nums whitespace-nowrap">
                          ${row.amount.toFixed(2)}
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <span
                            className={`inline-flex items-center justify-end gap-1.5 text-xs font-semibold ${
                              isFraud ? 'text-[#DC2626]' : 'text-[#16A34A]'
                            }`}
                          >
                            {isFraud ? (
                              <ShieldAlert
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <CheckCircle2
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            {isFraud ? 'Potential Fraud' : 'Genuine'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>
              Note: Dashboard counters and table rows show static sample preview
              data.
            </span>
            <button
              type="button"
              onClick={onCheckTransaction}
              className="font-semibold text-navy-900 hover:text-sky-700 transition-colors cursor-pointer"
            >
              Test real FastAPI model &rarr;
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
