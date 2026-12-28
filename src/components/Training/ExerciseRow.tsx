import { useState, useEffect, useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import MuscleSelect from '../shared/MuscleSelect';
import ExerciseSelect from '../shared/ExerciseSelect';
import type { ExerciseFormData, ExercicioJSON } from '../../types';

interface Props {
  values: ExerciseFormData;
  exerciciosData: ExercicioJSON[];
  onChange: (field: keyof ExerciseFormData, value: string) => void;
  showDelete?: boolean;
  onDelete?: () => void;
  initialMuscle?: string;
  initialExerciseId?: string;
}

export default function ExerciseRow({
  values,
  exerciciosData,
  onChange,
  showDelete = false,
  onDelete,
  initialMuscle,
  initialExerciseId,
}: Props) {
  const muscles = useMemo(
    () => [...new Set(exerciciosData.flatMap((e) => e.musculoAlvo))].sort(),
    [exerciciosData]
  );

  const [selectedMuscle, setSelectedMuscle] = useState<string>(() =>
    initialMuscle && muscles.includes(initialMuscle) ? initialMuscle : 'Músculo'
  );

  useEffect(() => {
    if (initialExerciseId && !values.nomeExercicio) {
      const ex = exerciciosData.find((e) => e.exerciseId === initialExerciseId);
      if (ex) {
        onChange('nomeExercicio', ex.nome);
        onChange('jsonId', ex.exerciseId);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMuscleSelect = (muscle: string) => {
    setSelectedMuscle(muscle);
    onChange('nomeExercicio', '');
    onChange('jsonId', '');
  };

  const handleExerciseSelect = (ex: ExercicioJSON) => {
    onChange('nomeExercicio', ex.nome);
    onChange('jsonId', ex.exerciseId);
  };

  const isMuscleSelected = selectedMuscle !== 'Músculo';

  const filteredExercises = useMemo(
    () =>
      isMuscleSelected
        ? exerciciosData.filter((e) => e.musculoAlvo.includes(selectedMuscle))
        : [],
    [exerciciosData, isMuscleSelected, selectedMuscle]
  );

  return (
    <div className="p-3 md:p-0 rounded-xl md:rounded-none bg-slate-50/90 dark:bg-[#171e2c] md:bg-transparent md:dark:bg-transparent border border-slate-200/80 dark:border-slate-800 md:border-0">
      <div className="grid grid-cols-12 gap-2.5 md:gap-2 items-end md:items-center">
        {/* Músculo */}
        <div className="col-span-5 md:col-span-3">
          <label className="md:hidden block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Grupo muscular
          </label>
          <MuscleSelect
            muscles={muscles}
            selected={selectedMuscle}
            onSelect={handleMuscleSelect}
          />
        </div>

        {/* Exercício */}
        <div className={showDelete && onDelete ? 'col-span-6 md:col-span-4' : 'col-span-7 md:col-span-4'}>
          <label className="md:hidden block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Exercício
          </label>
          {isMuscleSelected ? (
            <ExerciseSelect
              exercises={filteredExercises}
              selectedName={values.nomeExercicio}
              onSelect={handleExerciseSelect}
              onNameChange={(name) => onChange('nomeExercicio', name)}
            />
          ) : (
            <input
              type="text"
              placeholder="Nome do exercício"
              className="eg-input w-full rounded-xl px-3 py-2 text-xs sm:text-sm"
              value={values.nomeExercicio}
              onChange={(e) => onChange('nomeExercicio', e.target.value)}
              required
            />
          )}
        </div>

        {/* Mobile delete button inline with row 1 */}
        {showDelete && onDelete && (
          <div className="col-span-1 flex justify-end md:hidden">
            <button
              type="button"
              onClick={onDelete}
              aria-label="Remover exercício"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Séries */}
        <div className="col-span-4 md:col-span-1">
          <label className="md:hidden block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Séries
          </label>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="4"
            aria-label="Séries"
            className="eg-input w-full rounded-xl px-2 py-2 text-xs sm:text-sm text-center font-semibold tabular-nums"
            value={values.serie}
            onChange={(e) => {
              const onlyNumbers = e.target.value.replace(/\D/g, '');
              onChange('serie', onlyNumbers);
            }}
            required
          />
        </div>

        {/* Repetições */}
        <div className="col-span-4 md:col-span-1">
          <label className="md:hidden block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Reps
          </label>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            placeholder="12"
            aria-label="Repetições"
            className="eg-input w-full rounded-xl px-2 py-2 text-xs sm:text-sm text-center font-semibold tabular-nums"
            value={values.repeticoes}
            onChange={(e) => {
              const onlyNumbers = e.target.value.replace(/\D/g, '');
              onChange('repeticoes', onlyNumbers);
            }}
            required
          />
        </div>

        {/* Peso */}
        <div className={showDelete && onDelete ? 'col-span-4 md:col-span-2' : 'col-span-4 md:col-span-3'}>
          <label className="md:hidden block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Carga (kg)
          </label>
          <div className="relative">
            <input
              type="text"
              inputMode="decimal"
              pattern="[0-9]*\.?[0-9]*"
              placeholder="0"
              aria-label="Peso em kg"
              className="eg-input w-full rounded-xl pl-2 pr-7 py-2 text-xs sm:text-sm text-center font-semibold tabular-nums"
              value={values.peso || ''}
              onChange={(e) => {
                let val = e.target.value.replace(/[^0-9.]/g, '');
                const parts = val.split('.');
                if (parts.length > 2) val = parts[0] + '.' + parts.slice(1).join('');
                onChange('peso', val);
              }}
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-400 pointer-events-none">
              kg
            </span>
          </div>
        </div>

        {/* Desktop delete button */}
        {showDelete && onDelete && (
          <div className="hidden md:flex md:col-span-1 justify-end">
            <button
              type="button"
              onClick={onDelete}
              aria-label="Remover exercício"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}