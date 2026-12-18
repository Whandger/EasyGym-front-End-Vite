import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-5">
        <Compass className="w-8 h-8" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
        Erro 404
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
        Página não encontrada
      </h1>
      <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-md mt-2">
        O endereço que você tentou acessar não existe ou foi movido. Volte ao painel inicial para continuar seus treinos.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar ao início
      </Link>
    </div>
  );
}