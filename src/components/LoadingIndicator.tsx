export function LoadingIndicator() {
  return (
    <div className="flex items-center gap-3 py-2">
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="
              h-2.5 w-2.5 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500
              animate-pulse-soft dark:from-cyan-400 dark:to-fuchsia-400
            "
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
      <span className="font-mono text-sm font-medium text-slate-600 dark:text-slate-300">
        Анализ нейросети...
      </span>
    </div>
  );
}
