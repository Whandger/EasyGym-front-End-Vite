import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Dumbbell,
  History,
  User,
  BarChart3,
  Sparkles,
  Settings,
  Sun,
  Moon,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import BrandLogo from './shared/BrandLogo';

interface FooterProps {
  variant?: 'sidebar' | 'bottom';
}

const primaryNav = [
  { to: '/', label: 'Início', icon: Home, exact: true },
  { to: '/treino', label: 'Treinos', icon: Dumbbell, exact: false },
  { to: '/historico', label: 'Histórico', icon: History, exact: false },
  { to: '/conta', label: 'Conta', icon: User, exact: false },
];

const desktopPrimaryNav = [
  { to: '/', label: 'Início', icon: Home },
  { to: '/treino', label: 'Meus Treinos', icon: Dumbbell },
  { to: '/historico', label: 'Histórico', icon: History },
];

const desktopAccountNav = [
  { to: '/conta?tab=status', tab: 'status', label: 'Estatísticas', icon: BarChart3 },
  { to: '/conta?tab=ia', tab: 'ia', label: 'Consultoria IA', icon: Sparkles },
  { to: '/conta?tab=config', tab: 'config', label: 'Configurações', icon: Settings },
];

export default function Footer({ variant = 'bottom' }: FooterProps) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const searchParams = new URLSearchParams(location.search);
  const activeTab = searchParams.get('tab') || 'config';

  if (variant === 'sidebar') {
    return (
      <nav
        aria-label="Navegação principal"
        className="w-full h-full flex flex-col bg-white dark:bg-[#0f141e] border-r border-slate-200/80 dark:border-slate-800/80 px-4 py-6"
      >
        {/* Brand */}
        <Link to="/" className="px-2 mb-8 focus:outline-none">
          <BrandLogo size="md" showTagline />
        </Link>

        {/* Primary Menu */}
        <div className="space-y-1">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Treinamento
          </p>
          {desktopPrimaryNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Analytics & Account shortcuts */}
        <div className="mt-7 space-y-1">
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Análise & Conta
          </p>
          {desktopAccountNav.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === '/conta' && activeTab === item.tab;
            return (
              <Link
                key={item.tab}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Bottom controls: Theme + User card */}
        <div className="mt-auto pt-6 space-y-3 border-t border-slate-200/80 dark:border-slate-800/80">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-blue-400" />
              ) : (
                <Sun className="w-4 h-4 text-amber-500" />
              )}
              <span>{theme === 'dark' ? 'Tema escuro' : 'Tema claro'}</span>
            </span>
            <span
              className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                theme === 'dark' ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </span>
          </button>

          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-[#161d2b] border border-slate-200/70 dark:border-slate-800">
            {user?.photoUrl ? (
              <img
                src={user.photoUrl}
                alt={user.username}
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {user?.username || 'Atleta'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user?.email || ''}
              </p>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Sair da conta"
              aria-label="Sair da conta"
              className="p-2 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>
    );
  }

  // Mobile & Tablet Bottom Tab Bar
  return (
    <nav
      aria-label="Navegação inferior"
      className="w-full bg-white/90 dark:bg-[#0f141e]/92 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 px-2 pt-1.5 pb-safe shadow-[0_-4px_24px_rgba(15,23,42,0.06)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.4)]"
    >
      <div className="grid grid-cols-4 max-w-lg mx-auto gap-1">
        {primaryNav.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to);

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all duration-150 ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <div
                className={`flex items-center justify-center w-11 h-7 rounded-full transition-colors ${
                  isActive ? 'bg-blue-600/12 dark:bg-blue-500/20' : ''
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  strokeWidth={isActive ? 2.4 : 1.9}
                />
              </div>
              <span
                className={`text-[11px] mt-0.5 leading-none ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}