import { useState, useMemo } from 'react';
import {
  Sparkles,
  Check,
  Dumbbell,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  TrendingUp,
  Lightbulb,
  ClipboardList,
  CheckSquare,
} from 'lucide-react';
import { api } from '../../services/api';
import { useExerciciosData } from '../../hooks/useExerciciosData';
import { useTrainingContext } from '../../context/TrainingContext';
import { useUI } from '../../context/UIContext';
import ModalExercicioJson from '../shared/ExercicioJsonModal';
import type { ExercicioJSON } from '../../types';

interface ExercicioResumo {
  nome: string;
  series: number;
  repeticoes: number;
  peso_atual: number;
  maior_carga_historica: number;
  menor_carga_historica: number;
}

interface ResumoTreino {
  treino: string;
  exercicios: ExercicioResumo[];
}

interface Evolucao {
  exercicio: string;
  peso_inicial: number;
  peso_final: number;
  variacao_percentual: number;
  historico_suficiente: boolean;
  descricao: string;
}

interface SugestaoExercicio {
  exercicio: string;
  grupo_muscular: string;
  justificativa: string;
}

interface Recomendacao {
  problema: string;
  recomendacao: string;
  justificativa: string;
  prioridade: 'alta' | 'media' | 'baixa';
}

interface RelatorioIA {
  resumo: ResumoTreino[];
  analise: {
    pontos_fortes: string[];
    pontos_atencao: string[];
    dados_ausentes: string[];
  };
  evolucao: Evolucao[];
  recomendacoes: Recomendacao[];
  sugestoes_exercicios: SugestaoExercicio[];
}

type Objetivo = 'hipertrofia' | 'forca' | 'potencia' | 'resistencia';

const OBJETIVOS: { value: Objetivo; label: string; desc: string }[] = [
  { value: 'hipertrofia', label: 'Hipertrofia', desc: 'Volume & massa' },
  { value: 'forca', label: 'Força', desc: 'Cargas máximas' },
  { value: 'potencia', label: 'Potência', desc: 'Explosão muscular' },
  { value: 'resistencia', label: 'Resistência', desc: 'Tolerância & fôlego' },
];

const PRIORIDADE_BADGE: Record<Recomendacao['prioridade'], string> = {
  alta: 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300',
  media: 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300',
  baixa: 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
};

const PRIORIDADE_LABEL: Record<Recomendacao['prioridade'], string> = {
  alta: 'Alta prioridade',
  media: 'Média prioridade',
  baixa: 'Baixa prioridade',
};

const removerAcentos = (str: string): string => {
  if (!str) return '';
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};

export default function IAOptimezeSection() {
  const { toast } = useUI();
  const { trainings: treinos } = useTrainingContext();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [objetivo, setObjetivo] = useState<Objetivo>('hipertrofia');
  const [relatorio, setRelatorio] = useState<RelatorioIA | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [modalExercise, setModalExercise] = useState<ExercicioJSON | null>(null);

  const exerciciosData = useExerciciosData();

  const exercicioPorNome = useMemo(() => {
    const map = new Map<string, ExercicioJSON>();
    exerciciosData.forEach((ex) => {
      const nome = ex.nome;
      if (!nome) return;
      const nomeLower = nome.toLowerCase();
      const nomeSemAcento = removerAcentos(nomeLower);

      map.set(nome, ex);
      map.set(nomeLower, ex);
      map.set(nomeSemAcento, ex);

      const semPontuacao = nomeLower.replace(/[,.;!?)$]$/, '');
      map.set(semPontuacao, ex);
    });
    return map;
  }, [exerciciosData]);

  const handleToggleTreino = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((tid) => tid !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (selectedIds.length === treinos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(treinos.map((t) => t.id));
    }
  };

  const renderTextoComLinks = (texto: string) => {
    if (!texto) return <span />;
    const palavras = texto.split(/(\s+)/);
    const elementos: React.ReactNode[] = [];
    let i = 0;

    while (i < palavras.length) {
      let encontrado = false;
      for (let j = i; j < Math.min(i + 6, palavras.length); j++) {
        const candidato = palavras.slice(i, j + 1).join('');
        let nomeLimpo = candidato.trim();
        if (!nomeLimpo) continue;
        nomeLimpo = nomeLimpo.replace(/[,.;:!?)$]$/, '');
        nomeLimpo = nomeLimpo.replace(/^["']|["']$/g, '');
        nomeLimpo = nomeLimpo.replace(/\*\*/g, '');
        nomeLimpo = nomeLimpo.replace(/^\(|\)$/g, '');

        if (nomeLimpo.length < 3) continue;

        const lower = nomeLimpo.toLowerCase();
        const semAcento = removerAcentos(lower);

        const ex =
          exercicioPorNome.get(nomeLimpo) ||
          exercicioPorNome.get(lower) ||
          exercicioPorNome.get(semAcento);

        if (ex) {
          const nomeExato = palavras.slice(i, j + 1).join('').trim();
          elementos.push(
            <button
              key={i}
              type="button"
              className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline font-semibold inline"
              onClick={() => setModalExercise(ex)}
            >
              {nomeExato}
            </button>
          );
          i = j + 1;
          encontrado = true;
          break;
        }
      }

      if (!encontrado) {
        elementos.push(<span key={i}>{palavras[i]}</span>);
        i++;
      }
    }

    return elementos;
  };

  const renderNomeExercicio = (nome: string) => {
    if (!nome) return <span>—</span>;
    const lower = nome.toLowerCase();
    const semAcento = removerAcentos(lower);
    const ex =
      exercicioPorNome.get(nome) ||
      exercicioPorNome.get(lower) ||
      exercicioPorNome.get(semAcento);

    if (!ex) return <span>{nome}</span>;

    return (
      <button
        type="button"
        className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline font-semibold text-left"
        onClick={() => setModalExercise(ex)}
      >
        {nome}
      </button>
    );
  };

  const handleAnalisar = async () => {
    if (selectedIds.length === 0) {
      toast('Selecione ao menos um treino para analisar.', 'info');
      return;
    }

    setLoading(true);
    setError(null);
    setRelatorio(null);

    try {
      const response = await api.post('/ai/dicas', {
        treino_ids: selectedIds,
        objetivo,
      });
      if (response && typeof response === 'object' && 'dica' in response) {
        setRelatorio(response.dica as RelatorioIA);
      } else {
        setError('Resposta inesperada da IA.');
      }
    } catch {
      setError('Erro ao gerar análise. Tente novamente em instantes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-eg-fade">
      {/* Selection & Configuration Card */}
      <section className="eg-card rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                Consultoria Inteligente de Treino
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Selecione seus treinos da semana e defina o objetivo para avaliar volume, cargas e equilíbrio muscular.
              </p>
            </div>
          </div>

          {treinos.length > 1 && (
            <button
              type="button"
              onClick={handleToggleAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-950/70 transition-colors cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>
                {selectedIds.length === treinos.length ? 'Limpar seleção' : 'Selecionar todos'}
              </span>
            </button>
          )}
        </div>

        {/* Workout Selection Grid */}
        {treinos.length === 0 && !error ? (
          <div className="rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-dashed border-slate-200 dark:border-slate-800 py-8 flex flex-col items-center text-slate-400 dark:text-slate-500">
            <Dumbbell className="w-7 h-7 mb-2 opacity-70" />
            <p className="text-sm font-medium">Nenhum treino cadastrado ainda.</p>
          </div>
        ) : (
          treinos.length > 0 && (
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                1. Escolha os treinos ({selectedIds.length} selecionado{selectedIds.length === 1 ? '' : 's'})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {treinos.map((treino) => {
                  const checked = selectedIds.includes(treino.id);
                  return (
                    <button
                      key={treino.id}
                      type="button"
                      onClick={() => handleToggleTreino(treino.id)}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        checked
                          ? 'border-blue-600 dark:border-blue-500 bg-blue-50/80 dark:bg-blue-950/40'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#171e2c] hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-[#0f141e]'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {treino.nome}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          {treino.exercicios?.length || 0} exercícios
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )
        )}

        {/* Objective Picker */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            2. Objetivo principal
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {OBJETIVOS.map((opt) => {
              const active = objetivo === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setObjetivo(opt.value)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-600/20'
                      : 'bg-white dark:bg-[#171e2c] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <p className="text-sm font-bold leading-tight">{opt.label}</p>
                  <p
                    className={`text-[11px] mt-0.5 ${
                      active ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2.5 p-3.5 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 rounded-xl text-sm border border-rose-200 dark:border-rose-900"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/75 dark:border-slate-800">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Dica: selecione todos os treinos da semana para avaliar o volume semanal completo.
          </p>
          <button
            id="ia-analisar-btn"
            type="button"
            onClick={handleAnalisar}
            disabled={loading || treinos.length === 0 || selectedIds.length === 0}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-blue-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analisando treinos...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>
                  Gerar análise{selectedIds.length > 1 ? ` (${selectedIds.length} treinos)` : ''}
                </span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Loading skeleton */}
      {loading && (
        <div className="eg-card rounded-2xl p-6 space-y-4 animate-eg-fade">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Processando seus dados de treino...
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Avaliando distribuição de séries, cargas históricas e recomendações para {objetivo}.
              </p>
            </div>
          </div>
          <div className="space-y-2.5 pt-2">
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 w-3/4 animate-pulse" />
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 w-full animate-pulse" />
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 w-5/6 animate-pulse" />
          </div>
        </div>
      )}

      {/* Structured AI Report */}
      {relatorio && (
        <div className="space-y-5 animate-eg-slide-up">
          {/* Análise Crítica */}
          {relatorio.analise && (
            <section className="eg-card rounded-2xl p-5 sm:p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Diagnóstico do treino
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatorio.analise.pontos_fortes?.length > 0 && (
                  <div className="rounded-xl p-4 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/60 space-y-2.5">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Pontos fortes</span>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                      {relatorio.analise.pontos_fortes.map((p, idx) => (
                        <li key={idx} className="leading-relaxed">
                          • {renderTextoComLinks(p)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {relatorio.analise.pontos_atencao?.length > 0 && (
                  <div className="rounded-xl p-4 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/60 space-y-2.5">
                    <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Pontos de atenção</span>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                      {relatorio.analise.pontos_atencao.map((p, idx) => (
                        <li key={idx} className="leading-relaxed">
                          • {renderTextoComLinks(p)}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {relatorio.analise.dados_ausentes?.length > 0 && (
                <div className="rounded-xl p-4 bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                    <HelpCircle className="w-4 h-4" />
                    <span>Não foi possível avaliar</span>
                  </div>
                  <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                    {relatorio.analise.dados_ausentes.map((p, idx) => (
                      <li key={idx}>• {p}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Recomendações */}
          {relatorio.recomendacoes?.length > 0 && (
            <section className="eg-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Plano de ação recomendado
                </h3>
              </div>

              <div className="space-y-3">
                {relatorio.recomendacoes.map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/80 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {renderTextoComLinks(rec.problema)}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          PRIORIDADE_BADGE[rec.prioridade] || PRIORIDADE_BADGE.media
                        }`}
                      >
                        {PRIORIDADE_LABEL[rec.prioridade] || PRIORIDADE_LABEL.media}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {renderTextoComLinks(rec.recomendacao)}
                    </p>
                    {rec.justificativa && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {rec.justificativa}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Evolução & Sugestões side-by-side on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {relatorio.evolucao?.length > 0 && (
              <section className="eg-card rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Evolução observada
                  </h3>
                </div>
                <div className="space-y-3">
                  {relatorio.evolucao.map((e, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {renderNomeExercicio(e.exercicio)}
                        </span>
                        {!e.historico_suficiente ? (
                          <span className="text-[11px] font-medium bg-slate-200/80 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full">
                            Histórico insuficiente
                          </span>
                        ) : (
                          e.variacao_percentual !== 0 && (
                            <span
                              className={`text-xs font-bold tabular-nums px-2 py-0.5 rounded-md ${
                                e.variacao_percentual > 0
                                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                              }`}
                            >
                              {e.variacao_percentual > 0 ? '+' : ''}
                              {e.variacao_percentual}%
                            </span>
                          )
                        )}
                      </div>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                        {e.peso_inicial ?? '—'} kg → {e.peso_final ?? '—'} kg
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {e.descricao}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {relatorio.sugestoes_exercicios?.length > 0 && (
              <section className="eg-card rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Exercícios sugeridos
                  </h3>
                </div>
                <div className="space-y-3">
                  {relatorio.sugestoes_exercicios.map((s, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {renderNomeExercicio(s.exercicio)}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 capitalize">
                          {s.grupo_muscular}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {s.justificativa}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Resumo dos treinos */}
          {relatorio.resumo?.length > 0 && (
            <section className="eg-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Resumo analisado
                </h3>
              </div>

              <div className="space-y-5">
                {relatorio.resumo.map((treinoResumo) => (
                  <div key={treinoResumo.treino} className="space-y-2.5">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {treinoResumo.treino}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {(treinoResumo.exercicios || []).map((ex, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 space-y-2"
                        >
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            {renderNomeExercicio(ex.nome)}
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase">Volume</span>
                              <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {ex.series ?? '—'} × {ex.repeticoes ?? '—'}
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase">Atual</span>
                              <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {ex.peso_atual ?? '—'} kg
                              </span>
                            </div>
                            <div>
                              <span className="text-slate-400 block text-[10px] uppercase">Recorde</span>
                              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                {ex.maior_carga_historica ?? '—'} kg
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {modalExercise && (
        <ModalExercicioJson
          exercise={modalExercise}
          onClose={() => setModalExercise(null)}
        />
      )}
    </div>
  );
}