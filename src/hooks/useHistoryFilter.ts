import { useState, useCallback, useMemo } from 'react';
import type { TrainingRecord } from '../types';

function parseDate(dateStr: string): Date | null {
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts.map(Number);
    if (day && month && year) {
      return new Date(year, month - 1, day);
    }
  }
  return null;
}

export function useHistoryFilter(records: TrainingRecord[]) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [appliedStart, setAppliedStart] = useState('');
  const [appliedEnd, setAppliedEnd] = useState('');

  const filteredRecords = useMemo(() => {
    if (!appliedStart && !appliedEnd) return records;

    const start = appliedStart ? parseDate(appliedStart) : null;
    const end = appliedEnd ? parseDate(appliedEnd) : null;

    return records.filter((record) => {
      const recordDate = parseDate(record.data);
      if (!recordDate) return false;

      if (start && recordDate < start) return false;
      if (end) {
        const endOfDay = new Date(end);
        endOfDay.setHours(23, 59, 59, 999);
        if (recordDate > endOfDay) return false;
      }
      return true;
    });
  }, [records, appliedStart, appliedEnd]);

  const applyFilter = useCallback(() => {
    setAppliedStart(startDate);
    setAppliedEnd(endDate);
  }, [startDate, endDate]);

  const applyQuickRange = useCallback((start: string, end: string) => {
    setStartDate(start);
    setEndDate(end);
    setAppliedStart(start);
    setAppliedEnd(end);
  }, []);

  const clearFilter = useCallback(() => {
    setStartDate('');
    setEndDate('');
    setAppliedStart('');
    setAppliedEnd('');
  }, []);

  const isFiltered = Boolean(appliedStart || appliedEnd);

  return {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    filteredRecords,
    isFiltered,
    applyFilter,
    applyQuickRange,
    clearFilter,
  };
}