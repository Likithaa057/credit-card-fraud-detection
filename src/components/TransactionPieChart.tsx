import { useState } from 'react';
import { motion } from 'motion/react';

interface TransactionPieChartProps {
  genuineCount: number;
  fraudulentCount: number;
}

type SliceKey = 'genuine' | 'fraud' | null;

export function TransactionPieChart({
  genuineCount,
  fraudulentCount,
}: TransactionPieChartProps) {
  const [hoveredSlice, setHoveredSlice] = useState<SliceKey>(null);

  const total = Math.max(genuineCount + fraudulentCount, 1);
  const genuineRatio = genuineCount / total;
  const fraudRatio = fraudulentCount / total;

  const genuinePercent = (genuineRatio * 100).toFixed(1);
  const fraudPercent = (fraudRatio * 100).toFixed(1);

  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const genuineLength = circumference * genuineRatio;
  const fraudLength = circumference * fraudRatio;

  const activeLabel =
    hoveredSlice === 'fraud'
      ? 'Fraudulent'
      : hoveredSlice === 'genuine'
        ? 'Genuine'
        : 'Total Sample';

  const activeValue =
    hoveredSlice === 'fraud'
      ? fraudulentCount.toLocaleString()
      : hoveredSlice === 'genuine'
        ? genuineCount.toLocaleString()
        : total.toLocaleString();

  const activePercent =
    hoveredSlice === 'fraud'
      ? `${fraudPercent}%`
      : hoveredSlice === 'genuine'
        ? `${genuinePercent}%`
        : '100%';

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-56 h-56 flex items-center justify-center">
        <svg
          viewBox="0 0 220 220"
          className="w-full h-full -rotate-90 overflow-visible"
          role="img"
          aria-label={`Pie chart showing ${genuinePercent}% Genuine Transactions and ${fraudPercent}% Fraudulent Transactions`}
        >
          {/* Base track */}
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="transparent"
            stroke="#f1f5f9"
            strokeWidth="32"
          />

          {/* Genuine slice (#16A34A) */}
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="transparent"
            stroke="#16A34A"
            strokeWidth={hoveredSlice === 'genuine' ? 36 : 32}
            strokeDasharray={`${genuineLength} ${circumference}`}
            strokeDashoffset={0}
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={{ strokeDasharray: `${genuineLength} ${circumference}` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-pointer transition-all duration-150"
            onMouseEnter={() => setHoveredSlice('genuine')}
            onMouseLeave={() => setHoveredSlice(null)}
          />

          {/* Fraudulent slice (#DC2626) */}
          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            fill="transparent"
            stroke="#DC2626"
            strokeWidth={hoveredSlice === 'fraud' ? 36 : 32}
            strokeDasharray={`${fraudLength} ${circumference}`}
            strokeDashoffset={-genuineLength}
            initial={{ strokeDasharray: `0 ${circumference}` }}
            animate={{ strokeDasharray: `${fraudLength} ${circumference}` }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="cursor-pointer transition-all duration-150"
            onMouseEnter={() => setHoveredSlice('fraud')}
            onMouseLeave={() => setHoveredSlice(null)}
          />
        </svg>

        {/* Center readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-6">
          <span className="text-xs font-medium text-slate-500">
            {activeLabel}
          </span>
          <span className="font-display text-2xl font-bold text-navy-900 tabular-nums mt-0.5">
            {activeValue}
          </span>
          <span className="font-mono text-xs font-medium text-slate-500 tabular-nums mt-0.5">
            {activePercent}
          </span>
        </div>
      </div>

      {/* Clean aligned legend */}
      <div className="w-full divide-y divide-slate-100 border-t border-slate-100 pt-2">
        <button
          type="button"
          onMouseEnter={() => setHoveredSlice('genuine')}
          onMouseLeave={() => setHoveredSlice(null)}
          onFocus={() => setHoveredSlice('genuine')}
          onBlur={() => setHoveredSlice(null)}
          className="w-full flex items-center justify-between py-2.5 px-2 rounded-md hover:bg-slate-50 transition-colors text-left"
        >
          <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
            <span
              className="w-3 h-3 rounded-sm bg-[#16A34A] shrink-0"
              aria-hidden="true"
            />
            Genuine Transactions
          </span>
          <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
            {genuineCount.toLocaleString()}{' '}
            <span className="text-slate-500 font-normal">({genuinePercent}%)</span>
          </span>
        </button>

        <button
          type="button"
          onMouseEnter={() => setHoveredSlice('fraud')}
          onMouseLeave={() => setHoveredSlice(null)}
          onFocus={() => setHoveredSlice('fraud')}
          onBlur={() => setHoveredSlice(null)}
          className="w-full flex items-center justify-between py-2.5 px-2 rounded-md hover:bg-slate-50 transition-colors text-left"
        >
          <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
            <span
              className="w-3 h-3 rounded-sm bg-[#DC2626] shrink-0"
              aria-hidden="true"
            />
            Fraudulent Transactions
          </span>
          <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
            {fraudulentCount.toLocaleString()}{' '}
            <span className="text-slate-500 font-normal">({fraudPercent}%)</span>
          </span>
        </button>
      </div>
    </div>
  );
}
