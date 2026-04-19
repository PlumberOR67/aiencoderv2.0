import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface EncodingStepProps {
  index: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function EncodingStep({ index, title, subtitle, children }: EncodingStepProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="
        rounded-2xl border border-slate-200/80 bg-white/70 p-5 shadow-lg shadow-slate-200/40
        backdrop-blur transition-colors
        dark:border-slate-800/80 dark:bg-slate-900/60 dark:shadow-black/30
      "
    >
      <header className="mb-4 flex items-center gap-3">
        <span
          className="
            flex h-8 w-8 shrink-0 items-center justify-center rounded-lg
            bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-bold text-white
            shadow-md shadow-indigo-500/30
            dark:from-cyan-500 dark:to-fuchsia-500 dark:shadow-cyan-500/30
          "
        >
          {index}
        </span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
      </header>
      <div>{children}</div>
    </motion.section>
  );
}
