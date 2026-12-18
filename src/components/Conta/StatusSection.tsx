import { Calendar, BarChart3, TrendingUp, Activity, Inbox } from 'lucide-react';
import { useStatusData } from '../../hooks/useStatusData';
import BarChart from '../shared/BarChart';
import LineChart from '../shared/LineChart';
import WorkoutHeatmap from '../shared/WorkoutHeatmap';

export default function StatusSection() {
  const {
    selectedYear,
    setSelectedYear,
    selectedMuscle,
    setSelectedMuscle,
    selectedExercise,
    setSelectedExercise,
    anosDisponiveis,
    totalTreinos,
    diasDoAno,
    percentualDiasTreinados,
    freqPorDia,
    musculos,
    exerciciosDoMusculo,
    pesoAoLongoTempo,
    treinosPorData,
  } = useStatusData();

  return (
    <div className="space-y-6 animate-eg-fade">
      {/* Year filter bar */}
      <div className="eg-card rounded-2xl px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
              Período de análise
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filtre seus indicadores de consistência e carga por ano
            </p>
          </div>
        </div>

        <select
          aria-label="Filtrar estatísticas por ano"
          className="eg-input rounded-xl px-3.5 py-2 text-sm font-semibold sm:w-48 cursor-pointer"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="">Todos os anos</option>
          {anosDisponiveis.map((ano) => (
            <option key={ano} value={ano}>
              Ano de {ano}
            </option>
          ))}
        </select>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[
          {
            label: 'Total de treinos',
            shortLabel: 'Treinos',
            value: totalTreinos,
            accent: 'text-blue-600 dark:text-blue-400',
          },
          {
            label: 'Dias no período',
            shortLabel: 'Dias',
            value: selectedYear ? diasDoAno : '—',
            accent: 'text-slate-900 dark:text-white',
          },
          {
            label: 'Frequência anual',
            shortLabel: 'Frequência',
            value: percentualDiasTreinados !== null ? `${percentualDiasTreinados}%` : '—',
            accent: 'text-emerald-600 dark:text-emerald-400',
          },
        ].map(({ label, shortLabel, value, accent }) => (
          <div key={label} className="eg-card rounded-2xl p-4 sm:p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{shortLabel}</span>
            </p>
            <p className={`text-2xl sm:text-3xl font-extrabold tabular-nums mt-1.5 leading-none ${accent}`}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Heatmap + Weekly Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 eg-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Mapa de consistência
            </h3>
          </div>
          <WorkoutHeatmap treinosPorData={treinosPorData} />
        </div>

        <div className="lg:col-span-5 eg-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Frequência por dia da semana
            </h3>
          </div>
          <BarChart data={freqPorDia} />
        </div>
      </div>

      {/* Weight Evolution */}
      <div className="eg-card rounded-2xl p-5 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-tight">
              Evolução de carga por exercício
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha um exercício registrado no histórico para acompanhar sua progressão
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Grupo muscular (opcional)
            </label>
            <select
              className="eg-input w-full rounded-xl px-3.5 py-2 text-sm cursor-pointer"
              value={selectedMuscle}
              onChange={(e) => {
                setSelectedMuscle(e.target.value);
                setSelectedExercise('');
              }}
            >
              <option value="">Todos os exercícios</option>
              {musculos.map((m) => (
                <option key={m} value={m}>
                  {m.charAt(0).toUpperCase() + m.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Exercício
            </label>
            <select
              className="eg-input w-full rounded-xl px-3.5 py-2 text-sm cursor-pointer"
              value={selectedExercise}
              onChange={(e) => setSelectedExercise(e.target.value)}
            >
              <option value="">Selecione um exercício</option>
              {exerciciosDoMusculo.map((ex) => (
                <option key={ex.jsonId} value={ex.jsonId}>
                  {ex.nome}
                </option>
              ))}
            </select>
          </div>
        </div>

        {pesoAoLongoTempo.length > 1 && <LineChart data={pesoAoLongoTempo} />}

        {!selectedExercise && (
          <div className="rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-dashed border-slate-200 dark:border-slate-800 py-8 px-4 text-center">
            <TrendingUp className="w-7 h-7 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Selecione um exercício acima
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
              O gráfico de evolução será exibido assim que houver 2 ou mais registros de carga.
            </p>
          </div>
        )}

        {selectedExercise && pesoAoLongoTempo.length <= 1 && (
          <div className="flex flex-col items-center justify-center py-8 gap-2 text-slate-400 dark:text-slate-500">
            <Inbox className="w-8 h-8 opacity-70" />
            <p className="text-sm">
              Sem dados suficientes para exibir evolução deste exercício.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
