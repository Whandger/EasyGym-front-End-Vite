import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sun,
  Moon,
  Dumbbell,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import BrandLogo from '../components/shared/BrandLogo';

// Função auxiliar para validar email (formato básico)
const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

type AuthView = 'login' | 'register' | 'forgot';

export default function LoginPage() {
  const { login, register, forgotPassword } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const baseUrl = import.meta.env.BASE_URL;

  const [view, setView] = useState<AuthView>('login');

  // Estados do formulário de login
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Estados do formulário de registro
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  // Estados da recuperação
  const [forgotEmail, setForgotEmail] = useState('');

  // Estados de feedback
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const switchView = (nextView: AuthView) => {
    setView(nextView);
    setError('');
    setSuccess('');
  };

  const isRegisterFormValid = () =>
    isValidEmail(registerEmail) &&
    registerUsername.trim().length > 0 &&
    registerPassword.trim().length > 0;

  const isLoginFormValid = () =>
    loginUsername.trim().length > 0 && loginPassword.trim().length > 0;

  const isForgotFormValid = () => isValidEmail(forgotEmail);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const result = await login(loginUsername, loginPassword);
      if (result) {
        navigate('/');
      } else {
        setError('Usuário ou senha inválidos.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao fazer login. Tente novamente.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!isValidEmail(registerEmail)) {
      setError('Email inválido. Use o formato usuario@dominio.com');
      setLoading(false);
      return;
    }
    if (registerUsername.trim().length === 0) {
      setError('O nome de usuário é obrigatório.');
      setLoading(false);
      return;
    }
    if (registerPassword.trim().length === 0) {
      setError('A senha não pode estar vazia.');
      setLoading(false);
      return;
    }

    try {
      const result = await register(registerEmail, registerUsername, registerPassword);
      if (result) {
        setSuccess('Conta criada com sucesso!');
        navigate('/');
      } else {
        setError('Usuário ou email já cadastrado.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao cadastrar. Tente novamente.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (!isValidEmail(forgotEmail)) {
      setError('Digite um email válido.');
      setLoading(false);
      return;
    }

    try {
      const result = await forgotPassword(forgotEmail);
      if (result) {
        setSuccess('Instruções de recuperação enviadas para seu email!');
        setView('login');
      } else {
        setError('Email não encontrado.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erro ao enviar email. Tente novamente.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col lg:grid lg:grid-cols-12 bg-[#f5f7fa] dark:bg-[#0b0e14]">
      {/* Left / Top Visual Hero Panel */}
      <div className="relative lg:col-span-6 xl:col-span-6 h-48 sm:h-56 lg:h-auto lg:min-h-dvh overflow-hidden bg-slate-950 flex flex-col justify-between p-6 sm:p-8 lg:p-12">
        <img
          src={`${baseUrl}auth-hero.jpg`}
          alt="Ambiente de treino EasyGym"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/75" />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <BrandLogo size="md" inverted />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="lg:hidden w-9 h-9 rounded-xl bg-white/10 backdrop-blur-md text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Bottom Editorial Statement */}
        <div className="relative z-10 max-w-lg">
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-extrabold text-white leading-[1.12] tracking-tight">
            Treine com método. Evolua com dados.
          </h1>
          <p className="hidden sm:block mt-3 text-sm lg:text-base text-slate-300 leading-relaxed max-w-md">
            Organize suas fichas, acompanhe progressão de carga em cada exercício e receba orientações inteligentes baseadas no seu histórico.
          </p>

          <div className="hidden lg:grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/15">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-blue-300">
                <Dumbbell className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Rotinas</span>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Catálogo com +1.300 exercícios guiados
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-emerald-300">
                <TrendingUp className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Evolução</span>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Gráficos de carga e mapa anual
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-sky-300">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">IA Coach</span>
              </div>
              <p className="text-xs text-slate-300 leading-snug">
                Recomendações para seu objetivo
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right / Bottom Auth Form Panel */}
      <div className="relative flex-1 lg:col-span-6 xl:col-span-6 flex flex-col justify-center items-center px-4 py-8 sm:px-8 lg:px-12">
        {/* Desktop theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
          className="hidden lg:flex absolute top-6 right-6 w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131822] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 items-center justify-center transition-colors cursor-pointer"
        >
          {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
        </button>

        <div className="w-full max-w-[420px] animate-eg-slide-up">
          {/* Segmented Mode Switcher (Login / Register) */}
          {view !== 'forgot' && (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-200/75 dark:bg-[#161d2b] border border-slate-200/80 dark:border-slate-800 mb-6">
              <button
                type="button"
                onClick={() => switchView('login')}
                className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  view === 'login'
                    ? 'bg-white dark:bg-[#222c40] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => switchView('register')}
                className={`py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  view === 'register'
                    ? 'bg-white dark:bg-[#222c40] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Criar conta
              </button>
            </div>
          )}

          {/* Card */}
          <div className="eg-card rounded-2xl p-6 sm:p-8">
            {/* Feedback banners */}
            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900/70 text-rose-700 dark:text-rose-300 text-sm"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div
                role="status"
                className="mb-5 flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/70 text-emerald-700 dark:text-emerald-300 text-sm"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            {/* LOGIN VIEW */}
            {view === 'login' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Bem-vindo de volta
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Acesse sua conta para continuar seu plano de treino.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label
                      htmlFor="login-username"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Usuário
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-username"
                        type="text"
                        autoComplete="username"
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        className="eg-input w-full rounded-xl pl-10 pr-4 py-2.5 text-sm"
                        placeholder="Seu nome de usuário"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
                      >
                        Senha
                      </label>
                      <button
                        type="button"
                        onClick={() => switchView('forgot')}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        Esqueceu a senha?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-password"
                        type={showLoginPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="eg-input w-full rounded-xl pl-10 pr-11 py-2.5 text-sm"
                        placeholder="Digite sua senha"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword((prev) => !prev)}
                        aria-label={showLoginPassword ? 'Ocultar senha' : 'Mostrar senha'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 accent-blue-600 cursor-pointer"
                    />
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Manter conectado neste dispositivo
                    </span>
                  </label>

                  <button
                    id="login-submit-btn"
                    type="submit"
                    disabled={!isLoginFormValid() || loading}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Entrando...</span>
                      </>
                    ) : (
                      <>
                        <span>Entrar na conta</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* REGISTER VIEW */}
            {view === 'register' && (
              <div>
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Crie sua conta
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Comece a registrar seus treinos e acompanhar sua evolução.
                  </p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label
                      htmlFor="register-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-email"
                        type="email"
                        autoComplete="email"
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        className={`eg-input w-full rounded-xl pl-10 pr-4 py-2.5 text-sm ${
                          registerEmail && !isValidEmail(registerEmail)
                            ? '!border-rose-500'
                            : ''
                        }`}
                        placeholder="voce@exemplo.com"
                        required
                      />
                    </div>
                    {registerEmail && !isValidEmail(registerEmail) && (
                      <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5">
                        Formato inválido (ex: usuario@dominio.com)
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="register-username"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Usuário
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-username"
                        type="text"
                        autoComplete="username"
                        value={registerUsername}
                        onChange={(e) => setRegisterUsername(e.target.value)}
                        className="eg-input w-full rounded-xl pl-10 pr-4 py-2.5 text-sm"
                        placeholder="Escolha um nome de usuário"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="register-password"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Senha
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-password"
                        type={showRegisterPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        className="eg-input w-full rounded-xl pl-10 pr-11 py-2.5 text-sm"
                        placeholder="Crie uma senha segura"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegisterPassword((prev) => !prev)}
                        aria-label={showRegisterPassword ? 'Ocultar senha' : 'Mostrar senha'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
                      >
                        {showRegisterPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    id="register-submit-btn"
                    type="submit"
                    disabled={!isRegisterFormValid() || loading}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Cadastrando...</span>
                      </>
                    ) : (
                      <>
                        <span>Criar minha conta</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* FORGOT PASSWORD VIEW */}
            {view === 'forgot' && (
              <div>
                <button
                  type="button"
                  onClick={() => switchView('login')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Voltar para o login
                </button>

                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Recuperar acesso
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Informe o email cadastrado para receber o link de redefinição de senha.
                  </p>
                </div>

                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div>
                    <label
                      htmlFor="forgot-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
                    >
                      Email cadastrado
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="forgot-email"
                        type="email"
                        autoComplete="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className={`eg-input w-full rounded-xl pl-10 pr-4 py-2.5 text-sm ${
                          forgotEmail && !isValidEmail(forgotEmail) ? '!border-rose-500' : ''
                        }`}
                        placeholder="voce@exemplo.com"
                        required
                      />
                    </div>
                    {forgotEmail && !isValidEmail(forgotEmail) && (
                      <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5">
                        Digite um email válido.
                      </p>
                    )}
                  </div>

                  <button
                    id="forgot-submit-btn"
                    type="submit"
                    disabled={!isForgotFormValid() || loading}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold shadow-sm shadow-blue-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Enviando...</span>
                      </>
                    ) : (
                      <span>Enviar instruções</span>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>

          <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-6">
            EasyGym · Seu diário de treinos e performance
          </p>
        </div>
      </div>
    </div>
  );
}