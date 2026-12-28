import HistoryFilter from '../components/history/HistoryFilter';
import HistoryList from '../components/history/HistoryList';
import { useTrainingContext } from '../context/TrainingContext';
import { useHistoryFilter } from '../hooks/useHistoryFilter';

export default function HistoricoPage() {
  const { history } = useTrainingContext();
  const {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    filteredRecords,
    isFiltered,
    applyFilter,
    applyQuickRange,
    clearFilter,
  } = useHistoryFilter(history);

  return (
    <div className="space-y-6 animate-eg-fade">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Registro de atividades
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Histórico de Treinos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Consulte sessões passadas e ajuste cargas registradas sempre que precisar.
          </p>
        </div>

        <span className="self-start sm:self-auto px-3 py-1.5 rounded-full text-xs font-semibold tabular-nums bg-white dark:bg-[#131822] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
          {filteredRecords.length} {filteredRecords.length === 1 ? 'sessão' : 'sessões'}
          {isFiltered ? ` de ${history.length}` : ''}
        </span>
      </div>

      <HistoryFilter
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onSearch={applyFilter}
        onClear={clearFilter}
        onQuickRange={applyQuickRange}
        isFiltered={isFiltered}
      />

      <HistoryList records={filteredRecords} />
    </div>
  );
}