import { motion } from 'framer-motion';

interface VectorDisplayProps {
  vector: number[];
  label?: string;
  variant?: 'binary' | 'numeric';
  itemLabels?: string[];
}

export function VectorDisplay({ vector, label, variant = 'numeric', itemLabels }: VectorDisplayProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {label && (
        <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {label}
        </span>
      )}
      <div className="flex flex-wrap gap-2">
        {vector.map((value, i) => {
          const isHotOne = variant === 'binary' && value === 1;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06, duration: 0.25 }}
              className="flex flex-col items-center gap-1"
            >
              <div
                className={`
                  min-w-[3.5rem] rounded-lg px-3 py-1.5 text-center font-mono text-sm font-medium
                  border transition-colors
                  ${
                    isHotOne
                      ? 'border-fuchsia-400 bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-md shadow-fuchsia-500/30 dark:from-cyan-500 dark:to-fuchsia-500 dark:shadow-cyan-500/30'
                      : variant === 'binary'
                        ? 'border-slate-200 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                  }
                `}
              >
                {variant === 'binary' ? value : formatNumber(value)}
              </div>
              {itemLabels?.[i] && (
                <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {itemLabels[i]}
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(2);
}
