export interface CalendarDay {
  diaSemana: string;
  diaNumero: string;
  dataFormatada: string;
  fullDateBr: string;
  isHoje: boolean;
}

export function useFrequenciaCalendar(): CalendarDay[] {
  const hoje = new Date();
  const diasSemana = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  const segunda = new Date(hoje);
  const diaSemanaAtual = hoje.getDay() === 0 ? 7 : hoje.getDay();
  segunda.setDate(hoje.getDate() - diaSemanaAtual + 1);

  return Array.from({ length: 7 }, (_, i) => {
    const data = new Date(segunda);
    data.setDate(segunda.getDate() + i);

    const isHoje =
      data.getDate() === hoje.getDate() &&
      data.getMonth() === hoje.getMonth() &&
      data.getFullYear() === hoje.getFullYear();

    const dd = String(data.getDate()).padStart(2, '0');
    const mm = String(data.getMonth() + 1).padStart(2, '0');
    const yyyy = String(data.getFullYear());

    return {
      diaSemana: diasSemana[i],
      diaNumero: dd,
      dataFormatada: `${dd}/${mm}`,
      fullDateBr: `${dd}/${mm}/${yyyy}`,
      isHoje,
    };
  });
}