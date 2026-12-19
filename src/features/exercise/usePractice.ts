import { useProgress, type Attempt } from '@/state/progress';

export type { Attempt };

/** Último intento guardado del ejercicio (null si nunca lo intentó). */
export function useLastAttempt(exerciseId: string) {
  const attempt = useProgress((s) => s.practice[exerciseId] ?? null);
  return { attempt, isLoading: false, canSave: true };
}

/** Guarda un intento. Misma forma que una mutación de react-query para no tocar a quien la usa. */
export function useSavePractice(exerciseId: string) {
  const save = useProgress((s) => s.savePractice);
  return { mutate: (a: Attempt) => save(exerciseId, a), isPending: false, error: null as Error | null };
}

/** Resumen de toda la práctica: qué ejercicios resolviste y cuántos intentaste. */
export function usePracticeSummary() {
  const practice = useProgress((s) => s.practice);
  const rows = Object.entries(practice);
  return {
    passed: new Set(rows.filter(([, a]) => a.tests_passed === a.tests_total).map(([id]) => id)),
    attempts: rows.length,
    isLoading: false,
  };
}
