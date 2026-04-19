import { motion } from 'framer-motion';
import type { Prediction } from '../types';

interface ResultCardProps {
  prediction: Prediction;
}

export function ResultCard({ prediction }: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="
        relative overflow-hidden rounded-xl border border-indigo-200/60 bg-gradient-to-br
        from-white via-indigo-50 to-fuchsia-50 p-5
        dark:border-cyan-400/20 dark:from-slate-900 dark:via-indigo-950/40 dark:to-fuchsia-950/40
      "
    >
      <div
        className="
          pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full
          bg-fuchsia-400/30 blur-3xl dark:bg-fuchsia-500/20
        "
      />
      <div className="relative">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
          Предсказание модели
        </p>
        <p className="mb-4 text-2xl font-bold text-gradient">{prediction.label}</p>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              Уверенность
            </span>
            <span className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {prediction.confidence}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${prediction.confidence}%` }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="
                h-full rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-500
                dark:from-cyan-400 dark:via-fuchsia-400 dark:to-indigo-400
              "
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
