import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, Dumbbell } from 'lucide-react';
import type { ExercicioJSON } from '../../types';

interface ExerciseSelectProps {
  exercises: ExercicioJSON[];
  selectedName: string;
  onSelect: (exercise: ExercicioJSON) => void;
  onNameChange: (name: string) => void;
  loading?: boolean;
}

function ExerciseThumbnail({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-14 h-14 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center shrink-0">
        <Dumbbell className="w-5 h-5" />
      </div>
    );
  }

  return (
    <div className="w-14 h-14 rounded-lg bg-white border border-slate-200 dark:border-slate-700 overflow-hidden shrink-0 flex items-center justify-center">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export default function ExerciseSelect({
  exercises,
  selectedName,
  onSelect,
  onNameChange,
  loading = false,
}: ExerciseSelectProps) {
  const [open, setOpen] = useState(false);
  const [portalStyle, setPortalStyle] = useState<React.CSSProperties>({});
  const inputRef = useRef<HTMLInputElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(e.target as Node) &&
        portalRef.current &&
        !portalRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const computePortalStyle = (): React.CSSProperties => {
    if (!inputRef.current) return {};
    const rect = inputRef.current.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;
    const padding = 12;

    if (isMobile) {
      const width = window.innerWidth - padding * 2;
      const spaceBelow = window.innerHeight - rect.bottom - padding;
      return {
        position: 'fixed',
        top: rect.bottom + 6,
        left: `${padding}px`,
        width: `${width}px`,
        maxHeight: `${Math.min(340, Math.max(180, spaceBelow))}px`,
        zIndex: 9999,
      };
    }

    const width = Math.max(rect.width, 340);
    let left = rect.left;
    if (left + width > window.innerWidth - padding) {
      left = window.innerWidth - width - padding;
    }
    if (left < padding) left = padding;

    const spaceBelow = window.innerHeight - rect.bottom - padding;

    return {
      position: 'fixed',
      top: rect.bottom + 6,
      left: `${left}px`,
      width: `${width}px`,
      maxHeight: `${Math.min(360, Math.max(200, spaceBelow))}px`,
      zIndex: 9999,
    };
  };

  const openDropdown = () => {
    setPortalStyle(computePortalStyle());
    setOpen(true);
  };

  const query = selectedName.trim().toLowerCase();
  const filtered = exercises
    .filter((ex) => !query || ex.nome.toLowerCase().includes(query))
    .slice(0, 60);

  return (
    <div className="w-full relative">
      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        ref={inputRef}
        type="text"
        placeholder="Buscar exercício no catálogo..."
        className="eg-input w-full rounded-xl pl-8 pr-3 py-2 text-xs sm:text-sm"
        value={selectedName}
        onChange={(e) => {
          onNameChange(e.target.value);
          if (!open) openDropdown();
        }}
        onFocus={openDropdown}
        required
      />

      {open &&
        createPortal(
          <div
            ref={portalRef}
            style={portalStyle}
            className="bg-white dark:bg-[#161d2b] border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-y-auto eg-scroll divide-y divide-slate-100 dark:divide-slate-800 animate-eg-scale"
          >
            {loading ? (
              <div className="px-4 py-6 text-center text-slate-400 text-sm">
                Carregando exercícios...
              </div>
            ) : filtered.length > 0 ? (
              filtered.map((ex) => (
                <button
                  key={ex.exerciseId}
                  type="button"
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-blue-50/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  onClick={() => {
                    onSelect(ex);
                    setOpen(false);
                  }}
                >
                  <ExerciseThumbnail src={ex.gifUrl} alt={ex.nome} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                      {ex.nome}
                    </p>
                    {ex.equipamentos && ex.equipamentos.length > 0 && (
                      <p className="text-[11px] text-slate-400 capitalize mt-0.5 truncate">
                        {ex.equipamentos.join(', ')}
                      </p>
                    )}
                  </div>
                </button>
              ))
            ) : (
              <div className="px-4 py-6 text-center text-slate-400 dark:text-slate-500 text-sm">
                Nenhum exercício encontrado para "{selectedName}"
              </div>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}