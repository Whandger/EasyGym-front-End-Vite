import { useEffect, useState } from 'react';
import { X, Dumbbell, Target, Wrench, Layers } from 'lucide-react';
import type { ExercicioJSON } from '../../types';

interface Props {
  exercise: ExercicioJSON | null;
  onClose: () => void;
}

export default function ModalExercicioJson({ exercise, onClose }: Props) {
  const [failedId, setFailedId] = useState<string | null>(null);
  const imgError = failedId === exercise?.exerciseId;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!exercise) return null;

  const steps = Array.isArray(exercise.instrucoes)
    ? exercise.instrucoes
    : exercise.instrucoes
    ? [exercise.instrucoes]
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exercise-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-eg-fade"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90dvh] rounded-2xl bg-white dark:bg-[#131822] border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-eg-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Guia de execução
            </span>
            <h3
              id="exercise-modal-title"
              className="text-lg font-bold text-slate-900 dark:text-white leading-snug mt-0.5"
            >
              {exercise.nome}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto eg-scroll p-5 space-y-5">
          {/* Media frame */}
          <div className="rounded-xl bg-white border border-slate-200 dark:border-slate-700/80 overflow-hidden flex items-center justify-center min-h-[200px] max-h-72 p-2">
            {!imgError && exercise.gifUrl ? (
              <img
                src={exercise.gifUrl}
                alt={exercise.nome}
                onError={() => setFailedId(exercise.exerciseId)}
                className="max-h-64 w-auto object-contain rounded-lg"
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-slate-400 gap-2">
                <Dumbbell className="w-8 h-8" />
                <span className="text-xs">Demonstração indisponível offline</span>
              </div>
            )}
          </div>

          {/* Metadata chips */}
          <div className="flex flex-wrap gap-2">
            {exercise.musculoAlvo?.map((m) => (
              <span
                key={`target-${m}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 capitalize"
              >
                <Target className="w-3.5 h-3.5" />
                {m}
              </span>
            ))}
            {exercise.equipamentos?.map((eq) => (
              <span
                key={`eq-${eq}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize"
              >
                <Wrench className="w-3.5 h-3.5 text-slate-400" />
                {eq}
              </span>
            ))}
            {exercise.musculosSecundarios?.map((sec) => (
              <span
                key={`sec-${sec}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 capitalize"
              >
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                {sec}
              </span>
            ))}
          </div>

          {/* Step-by-step instructions */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Como realizar
            </h4>
            {steps.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Instruções em breve.
              </p>
            ) : (
              <ol className="space-y-2.5">
                {steps.map((passo, index) => {
                  const cleaned = passo.replace(/^Passo\s*\d+\s*:\s*/i, '');
                  return (
                    <li key={index} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <span className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="flex-1">{cleaned}</span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}