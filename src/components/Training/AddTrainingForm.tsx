import { Save, X, Dumbbell } from 'lucide-react';
import type { ExerciseFormData } from '../../types';
import ExerciseRow from './ExerciseRow';
import { useAddTrainingForm } from '../../hooks/useAddTrainingForm';
import { useExerciciosData } from '../../hooks/useExerciciosData';
import AddEXButton from '../shared/AddEXButton';

interface Props {
  visible: boolean;
  onAdd: (data: { nome: string; exercicios: ExerciseFormData[] }) => void;
  onCancel: () => void;
  onToggle: () => void;
}

export default function AddTrainingForm({
  visible,
  onAdd,
  onCancel,
}: Props) {
  const exerciciosJSON = useExerciciosData();
  const {
    nomeTreino,
    exercicios,
    setNomeTreino,
    addRow,
    removeRow,
    updateRow,
    handleSubmit,
  } = useAddTrainingForm({ onAdd });

  if (!visible) return null;

  return (
    <section className="eg-card rounded-2xl overflow-hidden animate-eg-slide-up">
      <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Dumbbell className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
              Criar nova ficha de treino
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha exercícios do catálogo por grupo muscular ou digite manualmente
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Fechar formulário"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-5">
        {/* Nome do treino */}
        <div>
          <label
            htmlFor="new-training-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5"
          >
            Nome da ficha
          </label>
          <input
            id="new-training-name"
            type="text"
            placeholder="Ex: Treino A — Peito e Tríceps"
            className="eg-input w-full rounded-xl px-4 py-2.5 text-sm sm:text-base font-semibold"
            value={nomeTreino}
            onChange={(e) => setNomeTreino(e.target.value)}
            required
            autoFocus
          />
        </div>

        {/* Exercícios */}
        <div className="space-y-2.5">
          <div className="hidden md:grid md:grid-cols-12 gap-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            <span className="col-span-3">Grupo muscular</span>
            <span className="col-span-4">Exercício</span>
            <span className="col-span-1 text-center">Séries</span>
            <span className="col-span-1 text-center">Reps</span>
            <span className="col-span-2 text-center">Carga</span>
            <span className="col-span-1" />
          </div>

          <div className="space-y-3 md:space-y-2">
            {exercicios.map((ex, idx) => (
              <ExerciseRow
                key={ex.id ?? idx}
                values={ex}
                exerciciosData={exerciciosJSON}
                onChange={(field, val) => updateRow(idx, field, val)}
                showDelete={exercicios.length > 1}
                onDelete={() => removeRow(idx)}
              />
            ))}
          </div>
        </div>

        <AddEXButton onClick={addRow} />

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            id="save-training-btn"
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Salvar treino</span>
          </button>
        </div>
      </form>
    </section>
  );
}