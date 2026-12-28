import { History as HistoryIcon } from 'lucide-react';
import { useTrainingContext } from '../../context/TrainingContext';
import TrainingCard from '../shared/TrainingCard';
import type { ExerciseFormData, TrainingRecord } from '../../types';

interface Props {
  records: TrainingRecord[];
}

export default function HistoryList({ records }: Props) {
  const { history: totalHistory, updateTrainingRecord, deleteTrainingRecord } =
    useTrainingContext();

  if (records.length === 0) {
    return (
      <section className="eg-card rounded-2xl p-10 text-center flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 flex items-center justify-center mb-4">
          <HistoryIcon className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          {totalHistory.length > 0
            ? 'Nenhum treino neste período'
            : 'Nenhum treino registrado ainda'}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
          {totalHistory.length > 0
            ? 'Tente ampliar o intervalo de datas ou clique em "Todos" para visualizar todo o histórico.'
            : 'Marque presença na tela inicial após concluir um treino para começar a construir seu histórico.'}
        </p>
      </section>
    );
  }

  // Ordenar do mais recente para o mais antigo (considerando data + hora)
  const sortedRecords = [...records].sort((a, b) => {
    const dateA = new Date(`${a.data.split('/').reverse().join('-')}T${a.hora || '00:00'}:00`);
    const dateB = new Date(`${b.data.split('/').reverse().join('-')}T${b.hora || '00:00'}:00`);
    return dateB.getTime() - dateA.getTime();
  });

  const handleEditExercise = (
    exerciseId: number,
    field: keyof ExerciseFormData,
    value: string
  ) => {
    const record = records.find((r) => r.exercicios.some((ex) => ex.id === exerciseId));
    if (record) {
      const updatedExercicios = record.exercicios.map((ex) =>
        ex.id === exerciseId ? { ...ex, [field]: value } : ex
      );
      updateTrainingRecord(record.id, {
        nome: record.nome,
        exercicios: updatedExercicios,
      });
    }
  };

  const handleUpdateHistory = (
    id: number,
    data: { nome: string; exercicios: ExerciseFormData[] }
  ) => {
    updateTrainingRecord(id, data);
  };

  const handleDelete = (id: number) => {
    deleteTrainingRecord(id);
  };

  return (
    <section className="space-y-4">
      {sortedRecords.map((record) => (
        <TrainingCard
          key={record.id}
          training={{
            id: record.id,
            nome: record.nome,
            exercicios: record.exercicios,
          }}
          duracao={record.duracao}
          dataTreino={record.data}
          horaTreino={record.hora}
          isHistoryMode={true}
          onUpdateHistory={handleUpdateHistory}
          onEditExercise={handleEditExercise}
          onDelete={handleDelete}
        />
      ))}
    </section>
  );
}