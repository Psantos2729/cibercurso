import { useProgress } from '@/state/progress';

/** Todos tus exámenes y repasos, el más reciente primero. */
export function useAttempts() {
  const attempts = useProgress((s) => s.attempts);
  return { attempts, isLoading: false, error: null };
}
