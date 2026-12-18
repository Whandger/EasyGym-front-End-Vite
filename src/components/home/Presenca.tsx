import { Clock, CheckCircle2, AlertCircle, Dumbbell, Play } from 'lucide-react';
import { usePresenca } from '../../hooks/usePresenca';
import type { Training } from '../../types';

interface PresencaProps {
  training: Training | null;
}

const DURATION_PRESETS = [
  { label: '30m', h: '0', m: '30' },
  { label: '45m', h: '0', m: '45' },
  { label: '1h', h: '1', m: '0' },
  { label: '1h15', h: '1', m: '15' },
  { label: '1h30', h: '1', m: '30' },
];

export default function Presenca({ training }: PresencaProps) {
  const {
    dateLabel,
    clockLabel,
    horas,
    minutos,
    handleHoras,
    handleMinutos,
    setPresetDuration,
    feedback,
    loading,
    marcarPresenca,
  } = usePresenca({ training });

  return (
    <section
      aria-label="Registro de presença"
      className="eg-card rounded-2xl p-5 flex flex-col gap-5"
    >
      {/* Header with live clock */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Check-in diário
          </span>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-0.5">
            Registrar presença
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {dateLabel || 'Carregando data...'}
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span className="font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
            {clockLabel || '--:--'}
          </span>
        </div>
      </div>

      {/* Selected workout indicator */}
      <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800">
        <div className="w-9 h-9 rounded-lg bg-blue-600/10 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
          <Dumbbell className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Treino selecionado
          </p>
          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
            {training ? training.nome : 'Nenhum treino cadastrado'}
          </p>
        </div>
      </div>

      {/* Duration input */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Duração da sessão
        </label>

        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <input
              id="presenca-horas"
              type="text"
              inputMode="numeric"
              value={horas}
              onChange={handleHoras}
              aria-label="Horas de duração do treino"
              className="eg-input w-full rounded-xl pl-4 pr-12 py-2.5 text-base font-bold tabular-nums text-center"
              placeholder="0"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 pointer-events-none">
              hrs
            </span>
          </div>

          <div className="relative">
            <input
              id="presenca-minutos"
              type="text"
              inputMode="numeric"
              value={minutos}
              onChange={handleMinutos}
              aria-label="Minutos de duração do treino"
              className="eg-input w-full rounded-xl pl-4 pr-12 py-2.5 text-base font-bold tabular-nums text-center"
              placeholder="00"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 pointer-events-none">
              min
            </span>
          </div>
        </div>

        {/* 1-tap presets */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {DURATION_PRESETS.map((preset) => {
            const isSelected = horas === preset.h && minutos === preset.m;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPresetDuration(preset.h, preset.m)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Action */}
      <button
        id="marcar-presenca-btn"
        type="button"
        onClick={marcarPresenca}
        disabled={loading || !training}
        title={
          !training
            ? 'Escolha um treino antes de marcar presença'
            : 'Registrar presença no treino de hoje'
        }
        aria-busy={loading}
        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-blue-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Registrando...</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4 fill-current" />
            <span>Marcar presença</span>
          </>
        )}
      </button>

      {/* Inline feedback */}
      {feedback === 'success' && (
        <div
          role="status"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-medium animate-eg-fade"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Presença registrada com sucesso no histórico!</span>
        </div>
      )}

      {feedback === 'error' && (
        <div
          role="alert"
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-medium animate-eg-fade"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>
            {!training
              ? 'Cadastre ou selecione um treino antes de marcar presença.'
              : !horas.trim() && !minutos.trim()
              ? 'Informe a duração do treino (ou toque em um atalho acima).'
              : 'Erro ao registrar presença. Tente novamente.'}
          </span>
        </div>
      )}
    </section>
  );
}