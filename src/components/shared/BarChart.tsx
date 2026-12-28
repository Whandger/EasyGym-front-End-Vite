interface BarChartProps {
  data: { dia: string; qtd: number }[];
}

export default function BarChart({ data }: BarChartProps) {
  const maxQtd = Math.max(...data.map((d) => d.qtd), 1);

  return (
    <div className="w-full pt-2">
      <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-44">
        {data.map((item) => {
          const pct = Math.round((item.qtd / maxQtd) * 100);
          const isPeak = item.qtd > 0 && item.qtd === maxQtd;

          return (
            <div key={item.dia} className="flex flex-col items-center h-full justify-end gap-2">
              <span
                className={`text-xs font-bold tabular-nums leading-none ${
                  isPeak
                    ? 'text-blue-600 dark:text-blue-400'
                    : item.qtd > 0
                    ? 'text-slate-700 dark:text-slate-200'
                    : 'text-slate-400 dark:text-slate-600'
                }`}
              >
                {item.qtd}
              </span>

              <div className="w-full max-w-[36px] h-28 rounded-xl bg-slate-100 dark:bg-[#1a2232] flex items-end p-1 overflow-hidden">
                <div
                  className={`w-full rounded-lg transition-all duration-500 ease-out ${
                    isPeak
                      ? 'bg-blue-600 dark:bg-blue-500 shadow-xs shadow-blue-600/30'
                      : item.qtd > 0
                      ? 'bg-blue-400/85 dark:bg-blue-500/60'
                      : 'bg-transparent'
                  }`}
                  style={{
                    height: item.qtd > 0 ? `${Math.max(pct, 12)}%` : '0%',
                  }}
                />
              </div>

              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {item.dia}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}