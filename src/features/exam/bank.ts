import type { ModuleDef } from '@/content/types';
import type { Mastery } from '@/state/progress';
import type { Exam, ExamProblem, ExamQuestion } from './types';

/** Banco de un módulo tal como está en content/MXX-slug/exam.json (lo genera tools/build-exam.mjs). */
export interface Bank {
  problems: (Omit<ExamProblem, 'cases'> & { cases: Omit<ExamProblem['cases'][number], 'id'>[] })[];
  questions: Omit<ExamQuestion, 'id'>[];
}

export const words = (s: string) => s.split(/[\s,]+/).filter(Boolean);

export async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Misma regla que la práctica (sameOutput): pasa si las palabras esperadas aparecen seguidas y en
 * orden en la salida. Como solo tenemos su hash, se prueba cada tramo de n palabras seguidas.
 */
export async function outputMatches(output: string, n: number, h: string): Promise<boolean> {
  const w = words(output);
  for (let i = 0; i + n <= w.length; i++) if ((await sha256(w.slice(i, i + n).join(' '))) === h) return true;
  return n === 0 && h === (await sha256(''));
}

const shuffle = <T,>(xs: T[], rand: () => number) => xs.map((x) => [rand(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

/** Examen: 2 problemas y 4 preguntas al azar. Repaso: 1 problema y 3 preguntas; 45 y 20 minutos. */
export function buildExam(moduleId: string, bank: Bank, kind: 'exam' | 'review', rand = Math.random, now = Date.now()): Exam {
  const [np, nq, minutes] = kind === 'exam' ? [2, 4, 45] : [1, 3, 20];
  let caseId = 1;
  const problems = shuffle(bank.problems, rand).slice(0, np).map((p) => ({ ...p, cases: p.cases.map((c) => ({ ...c, id: caseId++ })) }));
  const questions = shuffle(bank.questions, rand).slice(0, nq).map((q, i) => ({ ...q, id: 1000 + i }));
  return { attempt_id: now, module_id: moduleId, expires_at: new Date(now + minutes * 60_000).toISOString(), problems, questions, kind };
}

/** Califica las respuestas (salidas por caso e índices por pregunta) y dice qué estuvo bien. */
export async function gradeExam(exam: Exam, answers: Record<string, string>, passScore: number) {
  const good: Record<string, boolean> = {};
  const problems = [];
  for (const p of exam.problems) {
    let passed = 0;
    for (const c of p.cases) {
      good[c.id] = answers[c.id] !== undefined && (await outputMatches(answers[c.id], c.n, c.h));
      if (good[c.id]) passed++;
    }
    problems.push({ id: p.id, passed, total: p.cases.length });
  }
  let right = 0;
  for (const q of exam.questions) {
    good[q.id] = answers[q.id] !== undefined && (await sha256(`${q.question}|${answers[q.id]}`)) === q.h;
    if (good[q.id]) right++;
  }
  const total = problems.reduce((s, p) => s + p.total, 0) + exam.questions.length;
  const hits = problems.reduce((s, p) => s + p.passed, 0) + right;
  const score = total ? Math.round((100 * hits) / total) : 0;
  return { good, problems, questions: { passed: right, total: exam.questions.length }, score, passed: score >= passScore };
}

const HOUR = 3_600_000;
const DAY = 86_400_000;

/** Nuevo estado del módulo tras entregar. Reprobar el examen: 1 hora de espera. Reprobar un repaso: se reabre. */
export function nextMastery(m: ModuleDef, prev: Mastery | undefined, kind: 'exam' | 'review', score: number, passed: boolean, now = Date.now()): Mastery {
  const best = Math.max(score, prev?.best_score ?? 0);
  const at = (days: number | undefined) => (days === undefined ? null : new Date(now + days * DAY).toISOString());
  if (kind === 'exam')
    return passed
      ? { status: 'mastered', best_score: best, next_review_at: at(m.reviewDays[0]), reviews: 0, retry_at: null }
      : { status: prev?.status === 'reopened' ? 'reopened' : 'in_progress', best_score: prev?.best_score ?? null, next_review_at: null, reviews: 0, retry_at: new Date(now + HOUR).toISOString() };
  const reviews = (prev?.reviews ?? 0) + (passed ? 1 : 0);
  return passed
    ? { status: 'mastered', best_score: best, next_review_at: at(m.reviewDays[reviews]), reviews, retry_at: null }
    : { status: 'reopened', best_score: prev?.best_score ?? null, next_review_at: null, reviews: 0, retry_at: null };
}

