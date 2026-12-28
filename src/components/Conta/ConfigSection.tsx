import { useState } from 'react';
import {
  Camera,
  User,
  Lock,
  Sun,
  Moon,
  LogOut,
  Trash2,
  Check,
  X,
  Eye,
  EyeOff,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useUI } from '../../context/UIContext';
import { api } from '../../services/api';

export default function ConfigSection() {
  const { user, updateProfile, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { toast, confirm } = useUI();

  const [editingName, setEditingName] = useState(false);
  const [editingPassword, setEditingPassword] = useState(false);
  const [newName, setNewName] = useState(user?.username || '');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSaveName = async () => {
    if (newName.trim() && newName.trim() !== user?.username) {
      setSaving(true);
      try {
        await updateProfile({ username: newName.trim() });
        toast('Nome atualizado com sucesso!', 'success');
      } catch {
        toast('Não foi possível atualizar o nome.', 'error');
      } finally {
        setSaving(false);
      }
    }
    setEditingName(false);
  };

  const handleSavePassword = async () => {
    if (newPassword.trim()) {
      setSaving(true);
      try {
        await updateProfile({ password: newPassword.trim() });
        toast('Senha alterada com sucesso!', 'success');
        setNewPassword('');
      } catch {
        toast('Não foi possível alterar a senha.', 'error');
      } finally {
        setSaving(false);
      }
    }
    setEditingPassword(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          await updateProfile({ photoUrl: reader.result as string });
          toast('Foto de perfil atualizada!', 'success');
        } catch {
          toast('Erro ao atualizar a foto de perfil.', 'error');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteAccount = async () => {
    const ok = await confirm({
      title: 'Excluir conta permanentemente?',
      description:
        'Todos os seus treinos, histórico e dados pessoais serão removidos. Esta ação é irreversível.',
      confirmLabel: 'Sim, excluir conta',
      cancelLabel: 'Manter conta',
      variant: 'danger',
    });

    if (ok) {
      try {
        await api.del('/account');
        logout();
      } catch {
        toast('Erro ao excluir a conta. Tente novamente.', 'error');
      }
    }
  };

  return (
    <div className="space-y-6 max-w-3xl animate-eg-fade">
      {/* Profile Hero Card */}
      <section className="eg-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-center gap-4 text-center sm:text-left">
        <div className="relative group shrink-0">
          {user?.photoUrl ? (
            <img
              src={user.photoUrl}
              alt="Foto de perfil"
              className="w-20 h-20 rounded-2xl object-cover shadow-md ring-2 ring-slate-200 dark:ring-slate-700"
            />
          ) : (
            <div className="w-20 h-20 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-2xl font-extrabold shadow-md shadow-blue-600/25">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
          )}
          <label
            title="Alterar foto de perfil"
            className="absolute inset-0 flex items-center justify-center bg-slate-950/55 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <Camera className="w-5 h-5 text-white" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </label>
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white truncate">
            {user?.username || 'Atleta'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 truncate mt-0.5">
            {user?.email || 'email@exemplo.com'}
          </p>
        </div>

        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#171e2c] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0">
          <Camera className="w-3.5 h-3.5" />
          <span>Trocar foto</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
        </label>
      </section>

      {/* Profile & Security Group */}
      <section className="eg-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200/75 dark:border-slate-800">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Perfil e segurança
          </h3>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {/* Alterar nome */}
          <div className="px-5 py-3.5">
            {editingName ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveName();
                    if (e.key === 'Escape') setEditingName(false);
                  }}
                  className="eg-input flex-1 rounded-xl px-3.5 py-2 text-sm"
                  placeholder="Novo nome de usuário"
                  autoFocus
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={handleSaveName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Salvar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNewName(user?.username || '');
                      setEditingName(false);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setNewName(user?.username || '');
                  setEditingName(true);
                }}
                className="w-full flex items-center justify-between gap-3 text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Nome de usuário
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {user?.username || 'Usuário'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors" />
              </button>
            )}
          </div>

          {/* Alterar senha */}
          <div className="px-5 py-3.5">
            {editingPassword ? (
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div className="relative flex-1">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSavePassword();
                      if (e.key === 'Escape') setEditingPassword(false);
                    }}
                    placeholder="Digite a nova senha"
                    className="eg-input w-full rounded-xl pl-3.5 pr-10 py-2 text-sm"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saving || !newPassword.trim()}
                    onClick={handleSavePassword}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Atualizar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNewPassword('');
                      setEditingPassword(false);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEditingPassword(true)}
                className="w-full flex items-center justify-between gap-3 text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Alterar senha
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Atualize sua senha de acesso
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Appearance Group */}
      <section className="eg-card rounded-2xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200/75 dark:border-slate-800">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Aparência
          </h3>
        </div>

        <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0">
              {theme === 'dark' ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Tema do aplicativo
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Escolha entre visual claro ou escuro
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 sm:w-52">
            <button
              type="button"
              onClick={() => theme === 'dark' && toggleTheme()}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Claro
            </button>
            <button
              type="button"
              onClick={() => theme === 'light' && toggleTheme()}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#222c40] text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Escuro
            </button>
          </div>
        </div>
      </section>

      {/* Session & Danger Zone */}
      <section className="eg-card rounded-2xl overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
          <button
            type="button"
            onClick={logout}
            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center">
                <LogOut className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Sair da conta
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Encerrar sessão neste dispositivo
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={handleDeleteAccount}
            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-rose-50/70 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                  Excluir conta
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Apagar permanentemente conta e histórico
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-rose-400" />
          </button>
        </div>
      </section>
    </div>
  );
}
