import { useMemo } from 'react';
import { CalendarDays, Check } from 'lucide-react';
import { useFrequenciaCalendar } from '../../hooks/useFrequenciaCalendar';
import { useTrainingContext } from '../../context/TrainingContext';

export default function FrequenciaCalendar() {
  const days = useFrequenciaCalendar();
  const { history } = useTrainingContext();

  const trainedDates = useMemo(() => {
    return new Set(history.map((record) => record.data));
  }, [history]);

  const completedThisWeek = days.filter((day) => trainedDates.has(day.fullDateBr)).length;

  return (
    <section className="eg-card rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <CalendarDays className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-tight">
              Frequência da semana
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {completedThisWeek} de 7 dias com treino registrado
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold tabular-nums px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {Math.round((completedThisWeek / 7) * 100)}%
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
        {days.map((day) => {
          const trained = trainedDates.has(day.fullDateBr);

          return (
            <div
              key={day.fullDateBr}
              title={
                trained
                  ? `${day.diaSemana} (${day.dataFormatada}) — Treino concluído`
                  : `${day.diaSemana} (${day.dataFormatada})`
              }
              className={`relative flex flex-col items-center justify-center py-2.5 sm:py-3 px-1 rounded-xl border transition-all ${
                day.isHoje
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-600/25'
                  : trained
                  ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70 text-emerald-900 dark:text-emerald-200'
                  : 'bg-slate-50 dark:bg-[#171e2c] border-slate-200/70 dark:border-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <span
                className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wide ${
                  day.isHoje
                    ? 'text-blue-100'
                    : trained
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {day.diaSemana}
              </span>

              <span className="text-sm sm:text-base font-bold tabular-nums mt-1 leading-none">
                {day.diaNumero}
              </span>

              <div className="mt-1.5 h-4 flex items-center justify-center">
                {trained ? (
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      day.isHoje
                        ? 'bg-white text-blue-600'
                        : 'bg-emerald-500 text-white'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                ) : day.isHoje ? (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-blue-100">
                    Hoje
                  </span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}