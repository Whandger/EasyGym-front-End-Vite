import { useSearchParams } from 'react-router-dom';
import { Settings, BarChart3, Sparkles } from 'lucide-react';
import ConfigSection from '../components/Conta/ConfigSection';
import StatusSection from '../components/Conta/StatusSection';
import IAOptimezeSection from '../components/Conta/IAOptimezeSection';

type ContaTab = 'config' | 'status' | 'ia';

const TABS: { id: ContaTab; label: string; icon: typeof Settings; subtitle: string }[] = [
  {
    id: 'config',
    label: 'Configurações',
    icon: Settings,
    subtitle: 'Gerencie seu perfil, senha, foto e tema do aplicativo.',
  },
  {
    id: 'status',
    label: 'Estatísticas',
    icon: BarChart3,
    subtitle: 'Visualize sua consistência anual, frequência semanal e evolução de carga.',
  },
  {
    id: 'ia',
    label: 'Consultoria IA',
    icon: Sparkles,
    subtitle: 'Receba recomendações personalizadas com base nos seus treinos.',
  },
];

export default function ContaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab: ContaTab =
    tabParam === 'status' || tabParam === 'ia' || tabParam === 'config'
      ? tabParam
      : 'config';

  const currentTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  const handleSelectTab = (tab: ContaTab) => {
    setSearchParams({ tab }, { replace: true });
  };

  return (
    <div className="space-y-6 animate-eg-fade">
      {/* Page Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Minha conta
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          {currentTabMeta.label}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {currentTabMeta.subtitle}
        </p>
      </div>

      {/* Segmented Tab Bar */}
      <div
        role="tablist"
        aria-label="Seções da conta"
        className="grid grid-cols-3 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-[#131822] border border-slate-200/80 dark:border-slate-800 max-w-xl"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              className={`inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-[#222c40] text-blue-600 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Panel */}
      <div>
        {activeTab === 'config' && <ConfigSection />}
        {activeTab === 'status' && <StatusSection />}
        {activeTab === 'ia' && <IAOptimezeSection />}
      </div>
    </div>
  );
}