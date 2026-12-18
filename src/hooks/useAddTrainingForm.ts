import { useState } from 'react';
import type { ExerciseFormData } from '../types';
import { generateExerciseId } from '../utils/generateId';
import { useUI } from '../context/UIContext';

interface AddTrainingData {
  nome: string;
  exercicios: ExerciseFormData[];
}

interface Params {
  onAdd: (data: AddTrainingData) => void;
}

export function useAddTrainingForm({ onAdd }: Params) {
  const { toast } = useUI();
  const [nomeTreino, setNomeTreino] = useState('');

  const [exercicios, setExercicios] = useState<ExerciseFormData[]>([
    {
      id: generateExerciseId(),
      nomeExercicio: '',
      serie: '',
      repeticoes: '',
      peso: '',
    },
  ]);

  function addRow() {
    setExercicios((prev) => [
      ...prev,
      {
        id: generateExerciseId(),
        nomeExercicio: '',
        serie: '',
        repeticoes: '',
        peso: '',
      },
    ]);
  }

  function removeRow(index: number) {
    setExercicios((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev));
  }

  function updateRow(
    index: number,
    field: keyof ExerciseFormData,
    value: string
  ) {
    setExercicios((prev) => {
      const newExercicios = [...prev];
      newExercicios[index] = {
        ...newExercicios[index],
        [field]: value,
      };
      return newExercicios;
    });
  }

  function resetForm() {
    setNomeTreino('');
    setExercicios([
      {
        id: generateExerciseId(),
        nomeExercicio: '',
        serie: '',
        repeticoes: '',
        peso: '',
      },
    ]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!nomeTreino.trim()) {
      toast('Informe o nome do treino.', 'error');
      return;
    }

    const validExercises = exercicios.filter((ex) => ex.nomeExercicio.trim());

    if (validExercises.length === 0) {
      toast('Adicione pelo menos um exercício ao treino.', 'error');
      return;
    }

    onAdd({
      nome: nomeTreino.trim(),
      exercicios: validExercises,
    });

    resetForm();
  }

  return {
    nomeTreino,
    exercicios,
    setNomeTreino,
    addRow,
    removeRow,
    updateRow,
    handleSubmit,
  };
}