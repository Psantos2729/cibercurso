import { useProgress } from '@/state/progress';
import type { Gear } from './game';

export interface RankRow {
  name: string;
  color: string;
  gear: Gear;
  xp: number;
  total_xp: number;
  mastered: number;
  is_me: boolean;
}

/** XP según las reglas de game.ts, calculado del avance local. Sin servidor no hay ranking: solo tu fila. */
export function useLeaderboard() {
  const s = useProgress();
  const solved = Object.values(s.practice).filter((a) => a.tests_passed === a.tests_total).length;
  const exams = s.attempts.filter((a) => a.passed && a.kind === 'exam').length;
  const reviews = s.attempts.filter((a) => a.passed && a.kind === 'review').length;
  const xp = s.lessonsRead.length * 10 + solved * 25 + exams * 200 + reviews * 100;
  const mastered = Object.values(s.mastery).filter((m) => m.status === 'mastered').length;
  const me: RankRow = { name: 'Tú', color: '#ffb347', gear: {}, xp, total_xp: xp, mastered, is_me: true };
  return { rows: [me], me, isGuest: false, isLoading: false, error: null };
}
