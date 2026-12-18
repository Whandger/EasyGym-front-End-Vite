import { Plus } from 'lucide-react';

interface Props {
  onClick: () => void;
}

export default function AddEXButton({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-dashed border-blue-300 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/30 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold transition-colors self-start cursor-pointer"
    >
      <Plus className="w-4 h-4" />
      <span>Adicionar exercício</span>
    </button>
  );
}