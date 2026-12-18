interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  inverted?: boolean;
}

export default function BrandLogo({
  size = 'md',
  showTagline = false,
  inverted = false,
}: BrandLogoProps) {
  const iconSize =
    size === 'sm' ? 'w-8 h-8 rounded-lg' : size === 'lg' ? 'w-11 h-11 rounded-xl' : 'w-9 h-9 rounded-xl';
  const titleSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} bg-blue-600 flex items-center justify-center shrink-0 shadow-sm shadow-blue-600/25`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <rect x="10" y="21" width="6.5" height="22" rx="3.25" fill="#FFFFFF" />
          <rect x="19" y="15" width="6.5" height="34" rx="3.25" fill="#FFFFFF" />
          <rect x="25.5" y="28.5" width="13" height="7" rx="2" fill="#BFDBFE" />
          <rect x="38.5" y="15" width="6.5" height="34" rx="3.25" fill="#FFFFFF" />
          <rect x="47.5" y="21" width="6.5" height="22" rx="3.25" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`font-display font-extrabold tracking-tight ${titleSize} ${
            inverted
              ? 'text-white'
              : 'text-slate-900 dark:text-white'
          }`}
        >
          Easy<span className={inverted ? 'text-blue-300' : 'text-blue-600 dark:text-blue-400'}>Gym</span>
        </span>
        {showTagline && (
          <p
            className={`text-[11px] font-medium mt-0.5 tracking-wide ${
              inverted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Performance & Treinos
          </p>
        )}
      </div>
    </div>
  );
}
