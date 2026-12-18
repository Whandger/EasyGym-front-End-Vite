import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import AddTrainingForm from '../components/Training/AddTrainingForm';
import TrainingList from '../components/Training/TrainingList';
import { useTrainings } from '../hooks/useTrainings';
import type { ExerciseFormData } from '../types';

export default function TreinoPage() {
  const [showForm, setShowForm] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const { trainings, addTraining, deleteTraining, updateTraining } = useTrainings();

  async function handleAddTraining(data: { nome: string; exercicios: ExerciseFormData[] }) {
    const success = await addTraining(data);
    if (success) {
      setShowForm(false);
      setFormKey((prev) => prev + 1);
    }
  }

  const handleCancelForm = () => {
    setShowForm(false);
    setFormKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-6 animate-eg-fade">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Biblioteca pessoal
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Meus Treinos
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {trainings.length === 0
              ? 'Monte suas fichas de treino personalizadas.'
              : `${trainings.length} ${trainings.length === 1 ? 'ficha ativa' : 'fichas ativas'} configuradas.`}
          </p>
        </div>

        <button
          id="new-training-btn"
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer shrink-0 ${
            showForm
              ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-700'
              : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white shadow-sm shadow-blue-600/25'
          }`}
        >
          {showForm ? (
            <>
              <X className="w-4 h-4" />
              <span>Fechar formulário</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Novo treino</span>
            </>
          )}
        </button>
      </div>

      <AddTrainingForm
        key={formKey}
        visible={showForm}
        onAdd={handleAddTraining}
        onCancel={handleCancelForm}
        onToggle={() => setShowForm((prev) => !prev)}
      />

      <TrainingList
        trainings={trainings}
        onDelete={deleteTraining}
        onUpdateTraining={updateTraining}
        onCreateNew={() => setShowForm(true)}
      />
    </div>
  );
}