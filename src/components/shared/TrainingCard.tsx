import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  ChevronDown,
  Pencil,
  Trash2,
  Check,
  X,
  Calendar,
  Clock,
  ExternalLink,
  Dumbbell,
} from 'lucide-react';
import type { Training, ExerciseFormData, ExercicioJSON } from '../../types';
import ExerciseRow from '../Training/ExerciseRow';
import { useExerciciosData } from '../../hooks/useExerciciosData';
import { useUI } from '../../context/UIContext';
import AddEXButton from '../shared/AddEXButton';
import ModalExercicioJson from '../shared/ExercicioJsonModal';
import { generateExerciseId } from '../../utils/generateId';
import { getExpandedIds, toggleExpandedId } from '../../utils/expandedCards';

interface Props {
  training: Training;
  onDelete?: (id: number) => void;
  onUpdateTraining?: (
    id: number,
    data: { nome: string; exercicios: ExerciseFormData[] }
  ) => void;
  // Histórico
  duracao?: string;
  dataTreino?: string;
  horaTreino?: string;
  isHistoryMode?: boolean;
  // Callbacks específicos do histórico
  onUpdateHistory?: (
    id: number,
    data: { nome: string; exercicios: ExerciseFormData[] }
  ) => void;
  onEditExercise?: (
    exerciseId: number,
    field: keyof ExerciseFormData,
    value: string
  ) => void;
}

export default function TrainingCard({
  training,
  onDelete,
  onUpdateTraining,
  duracao,
  dataTreino,
  horaTreino,
  isHistoryMode = false,
  onUpdateHistory,
  onEditExercise,
}: Props) {
  const exerciciosData = useExerciciosData();
  const navigate = useNavigate();
  const { confirm } = useUI();

  const [expanded, setExpanded] = useState(() => {
    const expandedIds = getExpandedIds();
    return expandedIds.includes(training.id);
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editableTraining, setEditableTraining] = useState<Training>(() => ({
    ...training,
  }));

  const [modalExercise, setModalExercise] = useState<ExercicioJSON | null>(null);
  // Edição rápida de peso no modo histórico
  const [editingPesoId, setEditingPesoId] = useState<number | null>(null);
  const [editPesoValue, setEditPesoValue] = useState('');

  const startEditing = () => {
    setEditableTraining({
      ...training,
      exercicios: training.exercicios.map((ex) => ({ ...ex })),
    });
    setIsEditing(true);
    if (!expanded) {
      setExpanded(toggleExpandedId(training.id));
    }
  };

  const cancelEditing = async () => {
    const ok = await confirm({
      title: 'Descartar alterações?',
      description: 'As mudanças feitas neste treino ainda não foram salvas.',
      confirmLabel: 'Descartar',
      cancelLabel: 'Continuar editando',
      variant: 'danger',
    });
    if (ok) {
      setIsEditing(false);
    }
  };

  const saveEditing = () => {
    const exerciciosComId = editableTraining.exercicios.map((ex) => ({
      ...ex,
      id: ex.id || generateExerciseId(),
    }));

    if (isHistoryMode) {
      onUpdateHistory?.(training.id, {
        nome: editableTraining.nome,
        exercicios: exerciciosComId,
      });
    } else {
      onUpdateTraining?.(training.id, {
        nome: editableTraining.nome,
        exercicios: exerciciosComId,
      });
    }
    setIsEditing(false);
  };

  const handleToggleExpand = async () => {
    if (isEditing) {
      const ok = await confirm({
        title: 'Descartar alterações?',
        description: 'Fechar o cartão descartará as alterações não salvas.',
        confirmLabel: 'Descartar',
        cancelLabel: 'Continuar editando',
        variant: 'danger',
      });
      if (ok) {
        setIsEditing(false);
        setExpanded(toggleExpandedId(training.id));
      }
    } else {
      setExpanded(toggleExpandedId(training.id));
    }
  };

  const updateEditableExercise = (
    index: number,
    field: keyof ExerciseFormData,
    value: string
  ) => {
    setEditableTraining((prev) => {
      const newExs = [...prev.exercicios];
      newExs[index] = { ...newExs[index], [field]: value };
      return { ...prev, exercicios: newExs };
    });
  };

  const removeEditableExercise = (index: number) => {
    setEditableTraining((prev) => ({
      ...prev,
      exercicios: prev.exercicios.filter((_, i) => i !== index),
    }));
  };

  const addEmptyExercise = () => {
    setEditableTraining((prev) => ({
      ...prev,
      exercicios: [
        ...prev.exercicios,
        {
          id: generateExerciseId(),
          nomeExercicio: '',
          serie: '',
          repeticoes: '',
          peso: '',
        },
      ],
    }));
  };

  const getInitialMuscle = (ex: ExerciseFormData): string | undefined => {
    if (!ex.jsonId) return undefined;
    const jsonEx = exerciciosData.find((e) => e.exerciseId === ex.jsonId);
    if (jsonEx && jsonEx.musculoAlvo.length > 0) {
      return jsonEx.musculoAlvo[0];
    }
    return undefined;
  };

  const startEditingPeso = (ex: ExerciseFormData) => {
    if (!ex.id) return;
    setEditingPesoId(ex.id);
    setEditPesoValue(ex.peso || '');
  };

  const savePeso = (ex: ExerciseFormData) => {
    if (!ex.id || !onEditExercise) return;
    onEditExercise(ex.id, 'peso', editPesoValue);
    setEditingPesoId(null);
    setEditPesoValue('');
  };

  const totalSeries = training.exercicios.reduce(
    (acc, ex) => acc + (parseInt(ex.serie, 10) || 0),
    0
  );

  return (
    <article className="eg-card rounded-2xl overflow-hidden transition-all">
      {/* Card Header */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleToggleExpand}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggleExpand();
          }
        }}
        className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/35 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Dumbbell className="w-5 h-5" />
          </div>

          <div className="min-w-0 flex-1">
            {isEditing ? (
              <input
                className="eg-input w-full max-w-sm rounded-lg px-2.5 py-1 text-sm sm:text-base font-bold"
                value={editableTraining.nome}
                onChange={(e) =>
                  setEditableTraining((prev) => ({
                    ...prev,
                    nome: e.target.value,
                  }))
                }
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
              />
            ) : (
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                {training.nome}
              </h3>
            )}

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-500 dark:text-slate-400">
              {dataTreino && (
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {dataTreino}
                  {horaTreino ? ` · ${horaTreino}` : ''}
                </span>
              )}
              {duracao && (
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {duracao}
                </span>
              )}
              <span className="tabular-nums">
                {training.exercicios.length} exerc.
                {totalSeries > 0 ? ` · ${totalSeries} séries` : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isEditing && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                startEditing();
              }}
              aria-label={`Editar ${training.nome}`}
              title="Editar"
              className="hidden sm:flex w-8 h-8 rounded-lg items-center justify-center text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 transition-transform duration-200 ${
              expanded ? 'rotate-180 text-slate-700 dark:text-slate-200' : ''
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Expanded Body */}
      {expanded && (
        <div className="border-t border-slate-200/80 dark:border-slate-800 animate-eg-fade">
          {isEditing ? (
            <div className="p-4 sm:p-5 space-y-3">
              <div className="hidden md:grid md:grid-cols-12 gap-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span className="col-span-3">Grupo muscular</span>
                <span className="col-span-4">Exercício</span>
                <span className="col-span-1 text-center">Séries</span>
                <span className="col-span-1 text-center">Reps</span>
                <span className="col-span-2 text-center">Carga</span>
                <span className="col-span-1" />
              </div>

              <div className="space-y-3 md:space-y-2">
                {editableTraining.exercicios.map((ex, idx) => (
                  <ExerciseRow
                    key={ex.id || idx}
                    values={ex}
                    exerciciosData={exerciciosData}
                    onChange={(field, value) => updateEditableExercise(idx, field, value)}
                    showDelete={true}
                    onDelete={() => removeEditableExercise(idx)}
                    initialMuscle={getInitialMuscle(ex)}
                    initialExerciseId={ex.jsonId}
                  />
                ))}
              </div>

              {!isHistoryMode && <AddEXButton onClick={addEmptyExercise} />}
            </div>
          ) : (
            <div>
              {/* Desktop column header */}
              <div className="hidden sm:grid sm:grid-cols-12 gap-3 px-5 py-2.5 bg-slate-50 dark:bg-[#171e2c] border-b border-slate-200/70 dark:border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span className="col-span-6">Exercício</span>
                <span className="col-span-2 text-center">Séries</span>
                <span className="col-span-2 text-center">Reps</span>
                <span className="col-span-2 text-right">Carga</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {training.exercicios.map((ex, idx) => (
                  <div
                    key={ex.id ?? idx}
                    className="px-4 sm:px-5 py-3 flex flex-col sm:grid sm:grid-cols-12 sm:items-center gap-2 sm:gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/25 transition-colors"
                  >
                    {/* Name */}
                    <div className="sm:col-span-6 min-w-0 flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[11px] font-bold tabular-nums flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      {ex.jsonId ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/exercicio/${ex.jsonId}`);
                          }}
                          className="group inline-flex items-center gap-1.5 text-left text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors min-w-0 cursor-pointer"
                        >
                          <span className="truncate">{ex.nomeExercicio || '—'}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 shrink-0 opacity-70" />
                        </button>
                      ) : (
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {ex.nomeExercicio || '—'}
                        </span>
                      )}
                    </div>

                    {/* Metrics: Desktop columns / Mobile pill bar */}
                    <div className="flex sm:contents items-center justify-between pl-7 sm:pl-0 gap-2">
                      <div className="flex sm:contents items-center gap-2">
                        <div className="sm:col-span-2 sm:text-center">
                          <span className="sm:hidden text-[11px] text-slate-400 mr-1">Séries:</span>
                          <span className="text-xs sm:text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                            {ex.serie || '—'}
                          </span>
                        </div>
                        <span className="sm:hidden text-slate-300 dark:text-slate-700">·</span>
                        <div className="sm:col-span-2 sm:text-center">
                          <span className="sm:hidden text-[11px] text-slate-400 mr-1">Reps:</span>
                          <span className="text-xs sm:text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                            {ex.repeticoes || '—'}
                          </span>
                        </div>
                      </div>

                      <div className="sm:col-span-2 flex justify-end">
                        {isHistoryMode && editingPesoId === ex.id ? (
                          <div
                            className="flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <input
                              type="text"
                              inputMode="decimal"
                              className="eg-input w-16 rounded-lg px-2 py-1 text-xs font-bold tabular-nums text-center"
                              value={editPesoValue}
                              onChange={(e) => setEditPesoValue(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') savePeso(ex);
                                if (e.key === 'Escape') {
                                  setEditingPesoId(null);
                                  setEditPesoValue('');
                                }
                              }}
                              onBlur={() => savePeso(ex)}
                              autoFocus
                            />
                            <span className="text-[11px] text-slate-400">kg</span>
                          </div>
                        ) : isHistoryMode && !isEditing && onEditExercise ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              startEditingPeso(ex);
                            }}
                            title="Clique para editar a carga registrada"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50/80 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-xs font-bold tabular-nums transition-colors cursor-pointer"
                          >
                            <span>{ex.peso ? `${ex.peso} kg` : '— kg'}</span>
                            <Pencil className="w-3 h-3 opacity-60" />
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold tabular-nums">
                            {ex.peso ? `${ex.peso} kg` : '—'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="px-4 sm:px-5 py-3 bg-slate-50/70 dark:bg-[#101520] border-t border-slate-200/75 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            {onDelete ? (
              <button
                type="button"
                onClick={() => onDelete(training.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Excluir</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              {!isEditing ? (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Editar {isHistoryMode ? 'registro' : 'treino'}</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Cancelar</span>
                  </button>
                  <button
                    type="button"
                    onClick={saveEditing}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-xs transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Salvar alterações</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {modalExercise && (
        <ModalExercicioJson
          exercise={modalExercise}
          onClose={() => setModalExercise(null)}
        />
      )}
    </article>
  );
}