import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  COLOR_CATEGORIES,
  classifyCategorical,
  oneHotEncode,
  type Color,
  type Prediction,
} from '../utils/encoders';
import { EncodingStep } from './EncodingStep';
import { VectorDisplay } from './VectorDisplay';
import { LoadingIndicator } from './LoadingIndicator';
import { ResultCard } from './ResultCard';

export function CategoricalEncoder() {
  const [color, setColor] = useState<Color>('Красный');
  const [encoded, setEncoded] = useState<number[] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<Prediction | null>(null);

  const handleEncode = () => {
    setResult(null);
    const vector = oneHotEncode<Color>(color, COLOR_CATEGORIES);
    setEncoded(vector);

    setIsAnalyzing(true);
    const delay = 1200 + Math.random() * 600;
    setTimeout(() => {
      setResult(classifyCategorical(color));
      setIsAnalyzing(false);
    }, delay);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <EncodingStep
        index={1}
        title="Ввод данных"
        subtitle="Выберите цвет автомобиля из списка категорий"
      >
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Цвет
        </label>
        <select
          value={color}
          onChange={(e) => setColor(e.target.value as Color)}
          className="
            w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm
            text-slate-900 shadow-sm outline-none transition-colors
            focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
            dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100
            dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20
          "
        >
          {COLOR_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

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
        title="One-hot encoding"
        subtitle="Категория превращается в бинарный вектор"
      >
        <AnimatePresence mode="wait">
          {encoded ? (
            <div key={color} className="space-y-4">
              <div>
                <p className="mb-1 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Исходное значение
                </p>
                <p className="font-mono text-base font-semibold text-slate-900 dark:text-slate-100">
                  "{color}"
                </p>
              </div>
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Вектор
                </p>
                <VectorDisplay
                  vector={encoded}
                  variant="binary"
                  itemLabels={COLOR_CATEGORIES.map((c) => c.slice(0, 3))}
                />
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
          subtitle="Имитация классификации нейросетью"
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
