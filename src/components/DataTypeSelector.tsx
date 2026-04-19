import type { DataType } from '../types';

interface DataTypeSelectorProps {
  active: DataType;
  onChange: (type: DataType) => void;
}

const TABS: Array<{ type: DataType; icon: string; title: string; subtitle: string }> = [
  { type: 'categorical', icon: '🎨', title: 'Категориальные', subtitle: 'one-hot encoding' },
  { type: 'text', icon: '📝', title: 'Текстовые', subtitle: 'токены + embeddings' },
  { type: 'numeric', icon: '📊', title: 'Числовые', subtitle: 'min-max нормализация' },
];

export function DataTypeSelector({ active, onChange }: DataTypeSelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {TABS.map((tab) => {
        const isActive = active === tab.type;
        return (
          <button
            key={tab.type}
            type="button"
            onClick={() => onChange(tab.type)}
            className={`
              group relative overflow-hidden rounded-xl border p-4 text-left transition-all
              ${
                isActive
                  ? 'border-transparent bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/30 dark:from-cyan-500 dark:to-fuchsia-500 dark:shadow-cyan-500/30'
                  : 'border-slate-200 bg-white/60 text-slate-700 hover:border-indigo-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-cyan-500/40 dark:hover:bg-slate-900'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{tab.icon}</span>
              <div>
                <p className="text-sm font-semibold">{tab.title}</p>
                <p className={`text-xs ${isActive ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`}>
                  {tab.subtitle}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
