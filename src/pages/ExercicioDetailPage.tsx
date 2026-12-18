import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Wrench, Layers, Dumbbell } from 'lucide-react';
import { useExerciciosData } from '../hooks/useExerciciosData';

export default function ExercicioDetailPage() {
  const { exerciseId } = useParams<{ exerciseId: string }>();
  const exercicios = useExerciciosData();
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const exercise = exercicios.find((e) => e.exerciseId === exerciseId) || null;

  if (!exercise) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mb-4">
          <Dumbbell className="w-7 h-7" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Exercício não encontrado
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          O exercício solicitado não está disponível no catálogo.
        </p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
      </div>
    );
  }

  const steps = Array.isArray(exercise.instrucoes)
    ? exercise.instrucoes
    : exercise.instrucoes
    ? [exercise.instrucoes]
    : [];

  return (
    <div className="space-y-6 animate-eg-fade max-w-4xl mx-auto">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Voltar</span>
      </button>

      <div className="eg-card rounded-2xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-200/80 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Guia de execução
          </p>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {exercise.nome}
          </h1>

          <div className="flex flex-wrap gap-2 mt-4">
            {exercise.musculoAlvo?.map((m) => (
              <span
                key={`target-${m}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 capitalize"
              >
                <Target className="w-3.5 h-3.5" />
                {m}
              </span>
            ))}
            {exercise.equipamentos?.map((eq) => (
              <span
                key={`eq-${eq}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 capitalize"
              >
                <Wrench className="w-3.5 h-3.5 text-slate-400" />
                {eq}
              </span>
            ))}
            {exercise.musculosSecundarios?.map((sec) => (
              <span
                key={`sec-${sec}`}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 capitalize"
              >
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                {sec}
              </span>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Media */}
          <div className="md:col-span-5 rounded-xl bg-white border border-slate-200 dark:border-slate-700/80 overflow-hidden flex items-center justify-center p-3 min-h-[240px]">
            {!imgError && exercise.gifUrl ? (
              <img
                src={exercise.gifUrl}
                alt={exercise.nome}
                onError={() => setImgError(true)}
                className="w-full max-h-80 object-contain rounded-lg"
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-slate-400 gap-2">
                <Dumbbell className="w-9 h-9" />
                <span className="text-xs">Demonstração indisponível</span>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="md:col-span-7">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Passo a passo
            </h2>
            {steps.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Instruções detalhadas em breve.
              </p>
            ) : (
              <ol className="space-y-3">
                {steps.map((passo, index) => {
                  const cleaned = passo.replace(/^Passo\s*\d+\s*:\s*/i, '');
                  return (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                    >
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