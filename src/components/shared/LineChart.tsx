import { useState, useMemo } from 'react';
import { Calendar, TrendingUp, TrendingDown, Minus, Inbox } from 'lucide-react';

interface LineChartProps {
  data: { data: string; peso: number }[];
}

function parseDate(str: string): Date | null {
  const partes = str.split('/');
  if (partes.length === 3) {
    const [d, m, a] = partes.map(Number);
    return new Date(a, m - 1, d);
  }
  return null;
}

function toInputDate(brDate: string): string {
  if (!brDate) return '';
  const parts = brDate.split('/');
  if (parts.length !== 3) return '';
  const [d, m, y] = parts;
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
}

export default function LineChart({ data }: LineChartProps) {
  const defaultRange = useMemo(() => {
    if (data.length === 0) return { start: '', end: '' };
    const sorted = [...data].sort((a, b) => {
      const da = parseDate(a.data);
      const db = parseDate(b.data);
      if (!da || !db) return 0;
      return da.getTime() - db.getTime();
    });
    const lastItems: typeof data = [];
    const seenDates = new Set<string>();
    for (let i = sorted.length - 1; i >= 0; i--) {
      if (!seenDates.has(sorted[i].data)) {
        seenDates.add(sorted[i].data);
        lastItems.unshift(sorted[i]);
      }
      if (lastItems.length === 8) break;
    }
    if (lastItems.length >= 2) {
      return { start: lastItems[0].data, end: lastItems[lastItems.length - 1].data };
    }
    if (sorted.length >= 2) {
      return { start: sorted[0].data, end: sorted[sorted.length - 1].data };
    }
    return { start: '', end: '' };
  }, [data]);

  const [manualStart, setManualStart] = useState<string | null>(null);
  const [manualEnd, setManualEnd] = useState<string | null>(null);
  const startDate = manualStart !== null ? manualStart : defaultRange.start;
  const endDate = manualEnd !== null ? manualEnd : defaultRange.end;
  const setStartDate = (val: string) => setManualStart(val);
  const setEndDate = (val: string) => setManualEnd(val);

  const filteredData = useMemo(() => {
    if (!startDate && !endDate) return data;
    return data.filter((item) => {
      const itemDate = parseDate(item.data);
      if (!itemDate) return false;
      let keep = true;
      if (startDate) {
        const start = parseDate(startDate);
        if (start) keep = keep && itemDate >= start;
      }
      if (endDate) {
        const end = parseDate(endDate);
        if (end) {
          end.setHours(23, 59, 59, 999);
          keep = keep && itemDate <= end;
        }
      }
      return keep;
    });
  }, [data, startDate, endDate]);

  const renderContent = () => {
    if (data.length < 2) {
      return (
        <div className="flex flex-col items-center justify-center py-10 text-slate-400 dark:text-slate-500">
          <Inbox className="w-8 h-8 mb-2 opacity-70" />
          <p className="text-sm">Sem dados suficientes para exibir evolução.</p>
        </div>
      );
    }

    if (filteredData.length < 2) {
      return (
        <div className="flex flex-col items-center justify-center py-10 text-slate-400 dark:text-slate-500">
          <Inbox className="w-8 h-8 mb-2 opacity-70" />
          <p className="text-sm">Nenhum dado suficiente no período selecionado.</p>
        </div>
      );
    }

    const width = Math.max(540, filteredData.length * 72);
    const height = 250;
    const padding = { top: 32, right: 28, bottom: 42, left: 48 };

    const maxPeso = Math.max(...filteredData.map((d) => d.peso));
    const minPeso = Math.min(...filteredData.map((d) => d.peso));
    const spread = maxPeso - minPeso || 10;
    const yMin = Math.max(0, minPeso - spread * 0.15);
    const yMax = maxPeso + spread * 0.15;
    const range = yMax - yMin || 1;

    const getPoint = (index: number) => {
      const x =
        padding.left +
        (index / (filteredData.length - 1)) * (width - padding.left - padding.right);
      const y =
        height -
        padding.bottom -
        ((filteredData[index].peso - yMin) / range) * (height - padding.top - padding.bottom);
      return { x, y };
    };

    const points = filteredData.map((_, i) => getPoint(i));
    const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
    const areaPoints =
      `${padding.left},${height - padding.bottom} ` +
      points.map((p) => `${p.x},${p.y}`).join(' ') +
      ` ${points[points.length - 1].x},${height - padding.bottom}`;

    const horizontalLines = 4;
    const stepValue = range / horizontalLines;

    const firstWeight = filteredData[0].peso;
    const lastWeight = filteredData[filteredData.length - 1].peso;
    const totalDelta = lastWeight - firstWeight;

    return (
      <div className="space-y-5">
        {/* Quick evolution strip */}
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          <div className="rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 px-2.5 sm:px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Inicial</p>
            <p className="text-sm sm:text-base font-bold tabular-nums whitespace-nowrap text-slate-900 dark:text-white mt-0.5">
              {firstWeight} kg
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 px-2.5 sm:px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Atual</p>
            <p className="text-sm sm:text-base font-bold tabular-nums whitespace-nowrap text-slate-900 dark:text-white mt-0.5">
              {lastWeight} kg
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 px-2.5 sm:px-3.5 py-2.5">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Variação</p>
            <p
              className={`text-sm sm:text-base font-bold tabular-nums whitespace-nowrap mt-0.5 flex items-center gap-1 ${
                totalDelta > 0
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : totalDelta < 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {totalDelta > 0 ? (
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              ) : totalDelta < 0 ? (
                <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              ) : (
                <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              )}
              <span>
                {totalDelta > 0 ? '+' : ''}
                {totalDelta.toFixed(1)} kg
              </span>
            </p>
          </div>
        </div>

        {/* SVG Chart */}
        <div className="w-full rounded-xl bg-slate-50/70 dark:bg-[#101622] border border-slate-200/80 dark:border-slate-800 p-3 overflow-x-auto eg-scroll">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[460px] h-auto"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="egAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {Array.from({ length: horizontalLines + 1 }).map((_, i) => {
              const valor = yMin + stepValue * i;
              const y =
                height -
                padding.bottom -
                ((valor - yMin) / range) * (height - padding.top - padding.bottom);
              return (
                <g key={`hline-${i}`}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="currentColor"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                    className="text-slate-200 dark:text-slate-800"
                  />
                  <text
                    x={padding.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11"
                    className="fill-slate-400 dark:fill-slate-500 font-mono"
                  >
                    {valor.toFixed(0)}
                  </text>
                </g>
              );
            })}

            <polygon points={areaPoints} fill="url(#egAreaGrad)" />
            <polyline
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.75"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={polylinePoints}
            />

            {filteredData.map((d, i) => {
              const { x, y } = points[i];
              const showLabel =
                i % Math.ceil(filteredData.length / 8) === 0 ||
                i === 0 ||
                i === filteredData.length - 1;
              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    fill="#2563EB"
                    stroke="white"
                    strokeWidth="2.2"
                    className="dark:stroke-[#101622] cursor-pointer"
                  >
                    <title>{`${d.data}: ${d.peso} kg`}</title>
                  </circle>
                  {showLabel && (
                    <text
                      x={x}
                      y={y - 12}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      className="fill-slate-800 dark:fill-slate-100 font-mono"
                    >
                      {d.peso}kg
                    </text>
                  )}
                </g>
              );
            })}

            {filteredData.map((d, i) => {
              const step = Math.ceil(filteredData.length / 6);
              if (i % step !== 0 && i !== 0 && i !== filteredData.length - 1) return null;
              const { x } = points[i];
              return (
                <text
                  key={`x-${i}`}
                  x={x}
                  y={height - 12}
                  textAnchor="middle"
                  fontSize="11"
                  className="fill-slate-400 dark:fill-slate-500 font-mono"
                >
                  {d.data.substring(0, 5)}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Session-by-session variation list */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
            Variação sessão a sessão
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredData.map((d, i) => {
              if (i === 0) return null;
              const anterior = filteredData[i - 1].peso;
              const diff = d.peso - anterior;
              const badgeStyle =
                diff > 0
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                  : diff < 0
                  ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400';

              return (
                <div
                  key={i}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#171e2c] border border-slate-200/70 dark:border-slate-800 text-xs"
                >
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                      {d.data}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500 ml-2 tabular-nums">
                      {anterior} → {d.peso} kg
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md font-bold tabular-nums ${badgeStyle}`}>
                    {diff > 0 ? '+' : diff < 0 ? '-' : ''}
                    {Math.abs(diff).toFixed(1)} kg
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1 block">
            Data inicial
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={toInputDate(startDate)}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) {
                  setStartDate('');
                  return;
                }
                const [year, month, day] = val.split('-');
                setStartDate(`${day}/${month}/${year}`);
              }}
              className="eg-input w-full rounded-xl pl-9 pr-3 py-2 text-sm tabular-nums"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1 block">
            Data final
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={toInputDate(endDate)}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) {
                  setEndDate('');
                  return;
                }
                const [year, month, day] = val.split('-');
                setEndDate(`${day}/${month}/${year}`);
              }}
              className="eg-input w-full rounded-xl pl-9 pr-3 py-2 text-sm tabular-nums"
            />
          </div>
        </div>
      </div>

      {renderContent()}
    </div>
  );
}