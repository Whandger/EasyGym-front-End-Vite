import { useMemo } from 'react';
import { Flame, CalendarCheck2, Dumbbell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTrainingContext } from '../../context/TrainingContext';
import { useFrequenciaCalendar } from '../../hooks/useFrequenciaCalendar';

export default function Introducao() {
  const { user } = useAuth();
  const { trainings, history } = useTrainingContext();
  const weekDays = useFrequenciaCalendar();

  const { greeting, formattedDate } = useMemo(() => {
    const now = new Date();
    const hour = now.getHours();
    const g = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
    const dateStr = now.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    return {
      greeting: g,
      formattedDate: dateStr.charAt(0).toUpperCase() + dateStr.slice(1),
    };
  }, []);

  const weekCount = useMemo(() => {
    const weekSet = new Set(weekDays.map((d) => d.fullDateBr));
    return history.filter((r) => weekSet.has(r.data)).length;
  }, [history, weekDays]);

  return (
    <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {formattedDate}
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
          {greeting}, {user?.username || 'Atleta'}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Acompanhe sua frequência semanal, ajuste cargas e registre o treino de hoje.
        </p>
      </div>

      {/* Compact live KPI strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0">
        <div className="eg-card rounded-xl px-3 py-2.5 sm:px-3.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5">
          <div className="flex items-center justify-between sm:contents">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <span className="sm:hidden text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {weekCount}
            </span>
          </div>
          <div className="min-w-0">
            <p className="hidden sm:block text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {weekCount}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:mt-0.5 whitespace-nowrap">
              Semana
            </p>
          </div>
        </div>

        <div className="eg-card rounded-xl px-3 py-2.5 sm:px-3.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5">
          <div className="flex items-center justify-between sm:contents">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <CalendarCheck2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <span className="sm:hidden text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {history.length}
            </span>
          </div>
          <div className="min-w-0">
            <p className="hidden sm:block text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {history.length}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:mt-0.5 whitespace-nowrap">
              Sessões
            </p>
          </div>
        </div>

        <div className="eg-card rounded-xl px-3 py-2.5 sm:px-3.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5">
          <div className="flex items-center justify-between sm:contents">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
              <Dumbbell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <span className="sm:hidden text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {trainings.length}
            </span>
          </div>
          <div className="min-w-0">
            <p className="hidden sm:block text-lg font-bold text-slate-900 dark:text-white tabular-nums leading-none">
              {trainings.length}
            </p>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:mt-0.5 whitespace-nowrap">
              Fichas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}