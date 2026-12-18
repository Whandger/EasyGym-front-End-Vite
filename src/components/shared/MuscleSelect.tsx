import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check } from 'lucide-react';

interface MuscleSelectProps {
  muscles: string[];
  selected: string;
  onSelect: (muscle: string) => void;
}

export default function MuscleSelect({
  muscles,
  selected,
  onSelect,
}: MuscleSelectProps) {
  const [open, setOpen] = useState(false);
  const [portalStyle, setPortalStyle] = useState<React.CSSProperties>({});
  const buttonRef = useRef<HTMLButtonElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node) &&
        portalRef.current &&
        !portalRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleScrollOrResize = () => setOpen(false);

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('resize', handleScrollOrResize);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [open]);

  const computePortalStyle = (): React.CSSProperties => {
    if (!buttonRef.current) return {};
    const rect = buttonRef.current.getBoundingClientRect();
    const padding = 12;
    const width = Math.min(Math.max(rect.width, 220), window.innerWidth - padding * 2);
    let left = rect.left;
    if (left + width > window.innerWidth - padding) {
      left = window.innerWidth - width - padding;
    }
    if (left < padding) left = padding;

    const spaceBelow = window.innerHeight - rect.bottom - padding;
    const maxHeight = Math.min(280, Math.max(160, spaceBelow));

    return {
      position: 'fixed',
      top: rect.bottom + 6,
      left: `${left}px`,
      width: `${width}px`,
      maxHeight: `${maxHeight}px`,
      zIndex: 9999,
    };
  };

  const toggleOpen = () => {
    setOpen((prev) => {
      if (!prev) {
        setPortalStyle(computePortalStyle());
      }
      return !prev;
    });
  };

  const allOptions = ['Músculo', ...muscles];

  return (
    <div className="w-full">
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleOpen}
        className="eg-input w-full rounded-xl px-3 py-2 text-xs sm:text-sm text-left flex items-center justify-between gap-1.5 cursor-pointer"
      >
        <span
          className={`truncate ${
            selected === 'Músculo'
              ? 'text-slate-400 dark:text-slate-500'
              : 'text-slate-900 dark:text-slate-100 font-medium capitalize'
          }`}
        >
          {selected === 'Músculo' ? 'Manual' : selected}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open &&
        createPortal(
          <div
            ref={portalRef}
            style={portalStyle}
            className="bg-white dark:bg-[#161d2b] border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-y-auto eg-scroll py-1 animate-eg-scale"
          >
            {allOptions.map((option) => {
              const isSelected = option === selected;
              return (
                <button
                  key={option}
                  type="button"
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                  onClick={() => {
                    onSelect(option);
                    setOpen(false);
                  }}
                >
                  <span className={option === 'Músculo' ? 'italic text-slate-500 dark:text-slate-400' : 'capitalize'}>
                    {option === 'Músculo' ? 'Digitar manualmente' : option}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}