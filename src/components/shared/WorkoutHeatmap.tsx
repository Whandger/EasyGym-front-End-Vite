type Props = {
  treinosPorData: Record<string, number>;
};

export default function WorkoutHeatmap({ treinosPorData }: Props) {
  const WEEKS = 26;
  const today = new Date();

  const weeks: Date[][] = [];
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - today.getDay());
  startDate.setDate(startDate.getDate() - (WEEKS - 1) * 7);

  for (let w = 0; w < WEEKS; w++) {
    const week: Date[] = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + w * 7 + d);
      week.push(day);
    }
    weeks.push(week);
  }

  const getCount = (date: Date): number => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return treinosPorData[`${y}-${m}-${d}`] ?? 0;
  };

  const getLevel = (count: number): 0 | 1 | 2 | 3 | 4 => {
    if (count === 0) return 0;
    if (count === 1) return 2;
    if (count === 2) return 3;
    return 4;
  };

  const levelColors: Record<number, string> = {
    0: 'bg-slate-100 dark:bg-[#1c2436]',
    1: 'bg-blue-100 dark:bg-blue-950',
    2: 'bg-blue-300 dark:bg-blue-800',
    3: 'bg-blue-500 dark:bg-blue-600',
    4: 'bg-blue-700 dark:bg-blue-400',
  };

  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  const monthLabels: { index: number; label: string }[] = [];
  weeks.forEach((week, i) => {
    const firstDay = week[0];
    if (i === 0 || firstDay.getDate() <= 7) {
      monthLabels.push({ index: i, label: months[firstDay.getMonth()] });
    }
  });

  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
        <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Últimos 6 meses
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-slate-400 dark:text-slate-500">Menos</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <div key={l} className={`w-2.5 h-2.5 rounded-[3px] ${levelColors[l]}`} />
          ))}
          <span className="text-[10px] text-slate-400 dark:text-slate-500">Mais</span>
        </div>
      </div>

      <div className="overflow-x-auto eg-scroll pb-1">
        <div className="min-w-[440px]">
          {/* Month Labels */}
          <div className="grid grid-cols-[repeat(26,minmax(0,1fr))] gap-1 mb-1.5">
            {weeks.map((_, i) => {
              const found = monthLabels.find((m) => m.index === i);
              return (
                <div
                  key={i}
                  className="text-[10px] font-medium text-slate-400 dark:text-slate-500 overflow-visible whitespace-nowrap"
                >
                  {found ? found.label : ''}
                </div>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-[repeat(26,minmax(0,1fr))] gap-1">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1">
                {week.map((day, di) => {
                  const count = getCount(day);
                  const level = getLevel(count);
                  return (
                    <div
                      key={di}
                      title={`${day.toLocaleDateString('pt-BR')}: ${count} ${count === 1 ? 'treino' : 'treinos'}`}
                      className={`w-full aspect-square rounded-[3px] transition-transform hover:scale-125 ${levelColors[level]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}