import { useMemo } from 'react';
import exerciciosJson from '../data/exercicios.json';
import type { ExercicioJSON } from '../types';

export type { ExercicioJSON };

const typedCatalog = exerciciosJson as ExercicioJSON[];

export function useExerciciosData(): ExercicioJSON[] {
  return useMemo(() => typedCatalog, []);
}