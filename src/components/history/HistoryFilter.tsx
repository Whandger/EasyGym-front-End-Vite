import { Search, RotateCcw, CalendarRange } from 'lucide-react';

interface Props {
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
  onQuickRange?: (start: string, end: string) => void;
  isFiltered?: boolean;
}

function toInputFormat(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  return '';
}

function toDisplayFormat(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function formatBr(date: Date): string {
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}

export default function HistoryFilter({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onSearch,
  onClear,
  onQuickRange,
  isFiltered = false,
}: Props) {
  const applyLastDays = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    if (onQuickRange) {
      onQuickRange(formatBr(start), formatBr(end));
    } else {
      onStartDateChange(formatBr(start));
      onEndDateChange(formatBr(end));
    }
  };

  const applyThisYear = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    if (onQuickRange) {
      onQuickRange(formatBr(start), formatBr(now));
    }
  };

  return (
    <section className="eg-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <CalendarRange className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <span>Filtrar por período</span>
        </div>

        {/* Quick presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => applyLastDays(7)}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            7 dias
          </button>
          <button
            type="button"
            onClick={() => applyLastDays(30)}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            30 dias
          </button>
          <button
            type="button"
            onClick={applyThisYear}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          >
            Este ano
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-4">
          <label
            htmlFor="history-start-date"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
          >
            Data inicial
          </label>
          <input
            id="history-start-date"
            type="date"
            value={toInputFormat(startDate)}
            onChange={(e) => onStartDateChange(toDisplayFormat(e.target.value))}
            className="eg-input w-full rounded-xl px-3 py-2 text-sm tabular-nums"
          />
        </div>

        <div className="sm:col-span-4">
          <label
            htmlFor="history-end-date"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1"
          >
            Data final
          </label>
          <input
            id="history-end-date"
            type="date"
            value={toInputFormat(endDate)}
            onChange={(e) => onEndDateChange(toDisplayFormat(e.target.value))}
            className="eg-input w-full rounded-xl px-3 py-2 text-sm tabular-nums"
          />
        </div>

        <div className="sm:col-span-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onSearch}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Filtrar</span>
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={!isFiltered && !startDate && !endDate}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Todos</span>
          </button>
        </div>
      </div>
    </section>
  );
}