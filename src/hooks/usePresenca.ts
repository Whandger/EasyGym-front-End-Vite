import { useState, useEffect, useRef, useCallback } from 'react';
import { useTrainingContext } from '../context/TrainingContext';
import { useUI } from '../context/UIContext';
import type { Training } from '../types';

interface UsePresencaProps {
  training: Training | null;
}

export function usePresenca({ training }: UsePresencaProps) {
  const { saveTrainingRecord } = useTrainingContext();
  const { toast } = useUI();

  // Cronômetro e data/hora
  const [timeString, setTimeString] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [clockLabel, setClockLabel] = useState('');
  const [duracaoAutomatica, setDuracaoAutomatica] = useState('0h0m');
  const startTimeRef = useRef<Date | null>(null);

  // Duração informada pelo usuário
  const [horas, setHoras] = useState('');
  const [minutos, setMinutos] = useState('');

  // Feedback visual e loading
  const [feedback, setFeedback] = useState<'success' | 'error' | null>(null);
  const [loading, setLoading] = useState(false);

  // Cronômetro automático
  useEffect(() => {
    const agora = new Date();
    startTimeRef.current = agora;

    function update() {
      const now = new Date();

      const diaSemana = now
        .toLocaleDateString('pt-BR', { weekday: 'short' })
        .replace('.', '');

      const data = now.toLocaleDateString('pt-BR');
      const horaFormatada = String(now.getHours()).padStart(2, '0');
      const minutoFormatado = String(now.getMinutes()).padStart(2, '0');

      setTimeString(`${diaSemana} ${data} ${horaFormatada}:${minutoFormatado}`);
      setDateLabel(`${diaSemana.charAt(0).toUpperCase() + diaSemana.slice(1)}, ${data}`);
      setClockLabel(`${horaFormatada}:${minutoFormatado}`);

      if (startTimeRef.current) {
        const diffMs = now.getTime() - startTimeRef.current.getTime();
        const diffMin = Math.floor(diffMs / 60000);
        const h = Math.floor(diffMin / 60);
        const m = diffMin % 60;
        setDuracaoAutomatica(`${h}h${m}m`);
      }
    }

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handlers para os campos de hora/minuto com validação
  const handleHoras = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 24)) {
      setHoras(val);
    }
  }, []);

  const handleMinutos = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 59)) {
      setMinutos(val);
    }
  }, []);

  const setPresetDuration = useCallback((h: string, m: string) => {
    setHoras(h);
    setMinutos(m);
    setFeedback(null);
  }, []);

  // Função principal para marcar presença
  const marcarPresenca = useCallback(async () => {
    setFeedback(null);

    if (!training) {
      setFeedback('error');
      return;
    }

    if (!horas.trim() && !minutos.trim()) {
      setFeedback('error');
      return;
    }

    setLoading(true);
    try {
      const agora = new Date();
      const data = agora.toLocaleDateString('pt-BR');
      const hora = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;

      const horasFinal = horas.trim() || '0';
      const minutosFinal = minutos.trim() || '0';
      const duracaoFinal = `${horasFinal}h${minutosFinal}m`;

      await saveTrainingRecord(training, duracaoFinal, data, hora);

      setFeedback('success');
      setHoras('');
      setMinutos('');
      toast(`Presença registrada em "${training.nome}"!`, 'success');
    } catch {
      setFeedback('error');
      toast('Erro ao registrar presença. Tente novamente.', 'error');
    } finally {
      setLoading(false);
      setTimeout(() => setFeedback(null), 3500);
    }
  }, [training, horas, minutos, saveTrainingRecord, toast]);

  return {
    timeString,
    dateLabel,
    clockLabel,
    duracaoAutomatica,
    horas,
    minutos,
    handleHoras,
    handleMinutos,
    setPresetDuration,
    feedback,
    loading,
    marcarPresenca,
  };
}