import { Dumbbell, Plus } from 'lucide-react';
import type { Training, ExerciseFormData } from '../../types';
import TrainingCard from '../shared/TrainingCard';

interface Props {
  trainings: Training[];
  onDelete: (id: number) => void;
  onUpdateTraining: (id: number, data: { nome: string; exercicios: ExerciseFormData[] }) => void;
  onCreateNew?: () => void;
}

export default function TrainingList({
  trainings,
  onDelete,
  onUpdateTraining,
  onCreateNew,
}: Props) {
  if (trainings.length === 0) {
    return (
      <div className="eg-card rounded-2xl p-10 text-center flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
          <Dumbbell className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          Nenhuma ficha de treino ainda
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
          Monte suas fichas (ex: Treino A, B, C) com exercícios do catálogo, séries, repetições e cargas iniciais.
        </p>
        {onCreateNew && (
          <button
            type="button"
            onClick={onCreateNew}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Criar primeiro treino
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {trainings.map((training) => (
        <TrainingCard
          key={training.id}
          training={training}
          onDelete={onDelete}
          onUpdateTraining={onUpdateTraining}
        />
      ))}
    </div>
  );
}