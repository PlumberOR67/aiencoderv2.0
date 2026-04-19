import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { DataType } from '../types';
import { DataTypeSelector } from './DataTypeSelector';
import { CategoricalEncoder } from './CategoricalEncoder';
import { TextEncoder } from './TextEncoder';
import { NumericEncoder } from './NumericEncoder';
import { ThemeToggle } from './ThemeToggle';

export function NeuroEncodeDemo() {
  const [dataType, setDataType] = useState<DataType>('categorical');

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/80 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400 animate-pulse-soft" />
            Учебная демонстрация
          </div>
          <h1 className="text-3xl font-bold text-gradient sm:text-4xl">NeuroEncode Demo</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Интерактивная визуализация того, как разные типы данных кодируются перед подачей
            в нейросетевую модель: категориальные → one-hot, текстовые → embeddings,
            числовые → нормализация.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <div className="mb-6">
        <DataTypeSelector active={dataType} onChange={setDataType} />
      </div>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={dataType}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {dataType === 'categorical' && <CategoricalEncoder />}
            {dataType === 'text' && <TextEncoder />}
            {dataType === 'numeric' && <NumericEncoder />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="mt-12 border-t border-slate-200/60 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-500">
        Все предсказания и эмбеддинги — синтетические. Цель — показать сам процесс кодирования.
      </footer>
    </div>
  );
}
