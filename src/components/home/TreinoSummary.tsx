import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Check,
  X,
  Pencil,
  Dumbbell,
  Plus,
  ExternalLink,
} from 'lucide-react';
import { useTrainingContext } from '../../context/TrainingContext';
import type { Training, ExerciseFormData } from '../../types';

interface Props {
  trainings: Training[];
  training: Training | null;
  selectedIndex: number;
  onSelectTraining: (index: number) => void;
}

export default function TreinoSummary({
  trainings,
  training,
  selectedIndex,
  onSelectTraining,
}: Props) {
  const { updateExercise } = useTrainingContext();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [editingPesoId, setEditingPesoId] = useState<number | null>(null);
  const [editPesoValue, setEditPesoValue] = useState('');

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const startEditingPeso = (ex: ExerciseFormData) => {
    if (!ex.id) return;
    setEditingPesoId(ex.id);
    setEditPesoValue(ex.peso || '');
  };

  const savePeso = (ex: ExerciseFormData) => {
    if (!ex.id) return;
    updateExercise(ex.id, {
      nomeExercicio: ex.nomeExercicio,
      serie: ex.serie,
      repeticoes: ex.repeticoes,
      peso: editPesoValue,
      jsonId: ex.jsonId,
    });
    setEditingPesoId(null);
    setEditPesoValue('');
  };

  const cancelPeso = () => {
    setEditingPesoId(null);
    setEditPesoValue('');
  };

  if (trainings.length === 0) {
    return (
      <section className="eg-card rounded-2xl p-8 text-center flex flex-col items-center">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
          <Dumbbell className="w-6 h-6" />
        </div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Nenhum treino cadastrado
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
          Crie sua primeira ficha de treino para acompanhar exercícios, cargas e registrar presença.
        </p>
        <Link
          to="/treino"
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          Criar primeiro treino
        </Link>
      </section>
    );
  }

  const totalSeries =
    training?.exercicios.reduce((acc, ex) => acc + (parseInt(ex.serie, 10) || 0), 0) || 0;

  return (
    <section className="eg-card rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200/75 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
              {training?.nome}
            </h2>
            <span className="shrink-0 text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              {training?.exercicios.length || 0} exerc.
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {totalSeries > 0 ? `${totalSeries} séries totais · ` : ''}
            Toque na carga para editar rapidamente
          </p>
        </div>

        {/* Selector dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="choose-training-btn"
            type="button"
            onClick={() => setShowDropdown((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#171e2c] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
          >
            <span>Trocar treino</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform ${
                showDropdown ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-full mt-2 z-30 w-64 rounded-xl bg-white dark:bg-[#161d2b] border border-slate-200 dark:border-slate-700 shadow-xl py-1.5 max-h-64 overflow-y-auto eg-scroll animate-eg-scale">
              {trainings.map((t, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onSelectTraining(index);
                      setShowDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate">{t.nome}</p>
                      <p className="text-[11px] text-slate-400 font-normal">
                        {t.exercicios.length} exercícios
                      </p>
                    </div>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Exercise Rows */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
        {training?.exercicios.map((ex, idx) => {
          const isEditing = editingPesoId === ex.id;
          return (
            <div
              key={ex.id ?? idx}
              className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/35 transition-colors"
            >
              {/* Exercise index + name */}
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                {ex.jsonId ? (
                  <button
                    type="button"
                    onClick={() => navigate(`/exercicio/${ex.jsonId}`)}
                    className="group flex items-center gap-1.5 text-left text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors min-w-0 cursor-pointer"
                  >
                    <span className="truncate">{ex.nomeExercicio}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 shrink-0 opacity-70" />
                  </button>
                ) : (
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {ex.nomeExercicio}
                  </span>
                )}
              </div>

              {/* Sets x Reps + Inline Editable Weight */}
              <div className="flex items-center justify-between sm:justify-end gap-2.5 pl-9 sm:pl-0 shrink-0">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold tabular-nums">
                  {ex.serie} × {ex.repeticoes}
                </span>

                {isEditing ? (
                  <div className="flex items-center gap-1.5">
                    <div className="relative">
                      <input
                        type="text"
                        inputMode="decimal"
                        className="eg-input w-20 rounded-lg pl-2 pr-7 py-1 text-xs font-bold tabular-nums text-center"
                        value={editPesoValue}
                        onChange={(e) => setEditPesoValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') savePeso(ex);
                          if (e.key === 'Escape') cancelPeso();
                        }}
                        autoFocus
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-slate-400 pointer-events-none">
                        kg
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => savePeso(ex)}
                      aria-label="Salvar peso"
                      className="w-7 h-7 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={cancelPeso}
                      aria-label="Cancelar edição"
                      className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => startEditingPeso(ex)}
                    title="Clique para editar a carga"
                    className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50/80 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-xs font-bold tabular-nums transition-colors cursor-pointer"
                  >
                    <span>{ex.peso ? `${ex.peso} kg` : 'Definir kg'}</span>
                    <Pencil className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}