import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  averageVectors,
  classifyText,
  generateFakeEmbedding,
  tokenizeText,
  type Prediction,
  type TokenEmbedding,
} from '../utils/encoders';
import { EncodingStep } from './EncodingStep';
import { VectorDisplay } from './VectorDisplay';
import { LoadingIndicator } from './LoadingIndicator';
import { ResultCard } from './ResultCard';

interface EncodedText {
  tokens: TokenEmbedding[];
  averaged: number[];
}

export function TextEncoder() {
  const [text, setText] = useState('Python, SQL, Pandas');
  const [encoded, setEncoded] = useState<EncodedText | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<Prediction | null>(null);

  const handleEncode = () => {
    const tokens = tokenizeText(text);
    if (tokens.length === 0) return;

    setResult(null);
    const tokenEmbeddings: TokenEmbedding[] = tokens.map((t) => ({
      token: t,
      vector: generateFakeEmbedding(t, 8),
    }));
    const averaged = averageVectors(tokenEmbeddings.map((t) => t.vector));
    setEncoded({ tokens: tokenEmbeddings, averaged });

    setIsAnalyzing(true);
    const delay = 1200 + Math.random() * 600;
    setTimeout(() => {
      setResult(classifyText(tokens, averaged));
      setIsAnalyzing(false);
    }, delay);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <EncodingStep
        index={1}
        title="Ввод данных"
        subtitle="Введите навыки через запятую"
      >
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Навыки кандидата
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Python, SQL, Pandas"
          className="
            w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm
            text-slate-900 shadow-sm outline-none transition-colors
            focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
            dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100
            dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20
          "
        />
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Попробуйте: <span className="font-mono">JavaScript, React, Tailwind</span> ·{' '}
          <span className="font-mono">Unity, C#, Blender</span> ·{' '}
          <span className="font-mono">Docker, AWS, Terraform</span>
        </p>
        <button
          type="button"
          onClick={handleEncode}
          disabled={tokenizeText(text).length === 0}
          className="
            mt-4 w-full rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2.5
            text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition-all
            hover:shadow-lg hover:shadow-indigo-500/40 active:scale-[0.98]
            disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-md
            dark:from-cyan-500 dark:to-fuchsia-500 dark:shadow-cyan-500/30
            dark:hover:shadow-cyan-500/40
          "
        >
          Кодировать
        </button>
      </EncodingStep>

      <EncodingStep
        index={2}
        title="Токены и эмбеддинги"
        subtitle="Каждый токен преобразуется в вектор, затем усредняется"
      >
        <AnimatePresence mode="wait">
          {encoded ? (
            <div key={text} className="space-y-4">
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Токены ({encoded.tokens.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {encoded.tokens.map((t, i) => (
                    <motion.span
                      key={`${t.token}-${i}`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                      className="
                        rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1
                        font-mono text-sm text-indigo-700
                        dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300
                      "
                    >
                      {t.token}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Embedding векторы (dim=8)
                </p>
                {encoded.tokens.map((t, i) => (
                  <div key={`emb-${i}`} className="rounded-lg bg-slate-100/60 p-2 dark:bg-slate-800/40">
                    <p className="mb-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {t.token}
                    </p>
                    <VectorDisplay vector={t.vector} />
                  </div>
                ))}
              </div>

              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Усреднённый вектор
                </p>
                <div className="rounded-lg border border-fuchsia-200 bg-fuchsia-50/50 p-2 dark:border-fuchsia-500/20 dark:bg-fuchsia-500/5">
                  <VectorDisplay vector={encoded.averaged} />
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
          subtitle="Классификация профессии на основе ключевых навыков"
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
