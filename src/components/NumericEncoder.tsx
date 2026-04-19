import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  classifyNumeric,
  normalize,
  type Prediction,
} from '../utils/encoders';
import { EncodingStep } from './EncodingStep';
import { VectorDisplay } from './VectorDisplay';
import { LoadingIndicator } from './LoadingIndicator';
import { ResultCard } from './ResultCard';

const FEATURES = [
  { key: 'age', label: 'Возраст', placeholder: '28', range: [18, 70] as [number, number] },
  { key: 'income', label: 'Доход (₸/мес)', placeholder: '350000', range: [0, 2000000] as [number, number] },
  { key: 'experience', label: 'Опыт (лет)', placeholder: '3', range: [0, 40] as [number, number] },
];

interface EncodedNumeric {
  raw: number[];
  normalized: number[];
}

export function NumericEncoder() {
  const [values, setValues] = useState<Record<string, string>>({
    age: '28',
    income: '350000',
    experience: '3',
  });
  const [encoded, setEncoded] = useState<EncodedNumeric | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<Prediction | null>(null);

  const handleChange = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleEncode = () => {
    const raw = FEATURES.map((f) => Number(values[f.key]) || 0);
    const normalized = normalize(
      raw,
      FEATURES.map((f) => f.range),
    );
    setResult(null);
    setEncoded({ raw, normalized });

    setIsAnalyzing(true);
    const delay = 1200 + Math.random() * 600;
    setTimeout(() => {
      setResult(classifyNumeric(raw));
      setIsAnalyzing(false);
    }, delay);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <EncodingStep
        index={1}
        title="Ввод данных"
        subtitle="Введите числовые признаки кандидата"
      >
        <div className="space-y-3">
          {FEATURES.map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                {f.label}
                <span className="ml-2 font-mono text-[11px] font-normal text-slate-400">
                  [{f.range[0]}–{f.range[1]}]
                </span>
              </label>
              <input
                type="number"
                value={values[f.key]}
                onChange={(e) => handleChange(f.key, e.target.value)}
                placeholder={f.placeholder}
                className="
                  w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm
                  text-slate-900 shadow-sm outline-none transition-colors
                  focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
                  dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100
                  dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20
                "
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={handleEncode}
          className="
            mt-4 w-full rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2.5
            text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition-all
            hover:shadow-lg hover:shadow-indigo-500/40 active:scale-[0.98]
            dark:from-cyan-500 dark:to-fuchsia-500 dark:shadow-cyan-500/30
            dark:hover:shadow-cyan-500/40
          "
        >
          Кодировать
        </button>
      </EncodingStep>

      <EncodingStep
        index={2}
        title="Нормализация"
        subtitle="Min-max приводит все значения в диапазон [0, 1]"
      >
        <AnimatePresence mode="wait">
          {encoded ? (
            <div key={encoded.raw.join(',')} className="space-y-4">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Исходный массив
                </p>
                <VectorDisplay
                  vector={encoded.raw}
                  itemLabels={FEATURES.map((f) => f.label.split(' ')[0])}
                />
              </div>
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Нормализованный вектор
                </p>
                <div className="rounded-lg border border-fuchsia-200 bg-fuchsia-50/50 p-2 dark:border-fuchsia-500/20 dark:bg-fuchsia-500/5">
                  <VectorDisplay
                    vector={encoded.normalized}
                    itemLabels={FEATURES.map((f) => f.label.split(' ')[0])}
                  />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm italic text-slate-400 dark:text-slate-500">
              Нажмите "Кодировать" для запуска
            </p>
          )}
        </AnimatePresence>
      </EncodingStep>

      <div className="lg:col-span-2">
        <EncodingStep
          index={3}
          title="Результат"
          subtitle="Уровень специалиста по нормализованным признакам"
        >
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <LoadingIndicator key="loading" />
            ) : result ? (
              <ResultCard key={result.label} prediction={result} />
            ) : (
              <p className="text-sm italic text-slate-400 dark:text-slate-500">
                Здесь появится предсказание модели
              </p>
            )}
          </AnimatePresence>
        </EncodingStep>
      </div>
    </div>
  );
}
