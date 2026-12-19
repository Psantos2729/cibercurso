import { useMutation } from '@tanstack/react-query';
import { getModule } from '@/content/modules';
import { useProgress } from '@/state/progress';
import { buildExam, gradeExam, nextMastery, type Bank } from './bank';
import type { Exam, ExamOutcome } from './types';

// Cada banco baja solo al empezar su examen.
const banks = import.meta.glob<Bank>('../../../content/*/exam.json', { import: 'default' });

async function start(moduleId: string, kind: 'exam' | 'review'): Promise<Exam> {
  const s = useProgress.getState();
  const running = s.running[moduleId];
  if (running && (running.kind ?? 'exam') === kind) return running; // se retoma; si ya venció, ExamRun lo entrega solo
  const retry = s.mastery[moduleId]?.retry_at;
  if (kind === 'exam' && retry && Date.parse(retry) > Date.now()) throw new Error(`Podrás repetir el examen a las ${localTime(retry)}.`);
  const load = Object.entries(banks).find(([path]) => path.includes(`/${moduleId}-`))?.[1];
  if (!load) throw new Error('Este módulo todavía no tiene banco de examen.');
  const exam = buildExam(moduleId, await load(), kind);
  s.setRunning(moduleId, exam);
  return exam;
}

/** Empieza o retoma el examen de dominio. */
export function useStartExam(moduleId: string) {
  return useMutation({ mutationFn: () => start(moduleId, 'exam') });
}

/** Empieza o retoma el repaso de un módulo dominado. */
export function useStartReview(moduleId: string) {
  return useMutation({ mutationFn: (): Promise<Exam | { expired: true }> => start(moduleId, 'review') });
}

/** Califica aquí mismo, guarda el intento y actualiza el dominio del módulo. */
export function useSubmitExam() {
  return useMutation({
    mutationFn: async ({ attemptId, answers, code }: { attemptId: number; answers: Record<string, string>; code: Record<string, string> }): Promise<ExamOutcome> => {
      const s = useProgress.getState();
      const exam = Object.values(s.running).find((e) => e.attempt_id === attemptId);
      if (!exam) throw new Error('No encontré este examen; recarga la página.');
      const m = getModule(exam.module_id)!;
      const kind = exam.kind ?? 'exam';
      const g = await gradeExam(exam, answers, m.passScore);
      const mastery = nextMastery(m, s.mastery[m.id], kind, g.score, g.passed);
      const now = new Date().toISOString();
      s.finish({ id: attemptId, module_id: m.id, kind, started_at: new Date(attemptId).toISOString(), submitted_at: now, expires_at: exam.expires_at,
        score: g.score, passed: g.passed, exam, code, given: answers, good: g.good }, mastery);
      return { kind, score: g.score, passed: g.passed, pass_score: m.passScore, retry_at: mastery.retry_at,
        next_review_at: mastery.next_review_at, problems: g.problems, questions: g.questions };
    },
  });
}

const localTime = (iso: string) => new Date(iso).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
