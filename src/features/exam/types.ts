/** `n` y `h`: cuántas palabras tiene la salida esperada y su sha-256; la salida en sí no viaja al navegador. */
export interface ExamCase { id: number; stdin: string; files?: Record<string, string> | null; n: number; h: string }
export interface ExamProblem { id: string; title: string; statement: string; cases: ExamCase[] }
/** `h`: sha-256 de `pregunta|índice correcto` (ver tools/hash.mjs). */
export interface ExamQuestion { id: number; question: string; options: string[]; h: string }
/** Examen armado en el navegador desde el banco del módulo (ver bank.ts). */
export interface Exam {
  attempt_id: number;
  kind?: 'exam' | 'review';
  module_id: string;
  expires_at: string;
  problems: ExamProblem[];
  questions: ExamQuestion[];
}

/** Resultado de calificar: solo conteos. */
export interface ExamOutcome {
  kind?: 'exam' | 'review';
  next_review_at?: string | null;
  score: number;
  passed: boolean;
  pass_score: number;
  retry_at: string | null;
  problems: { id: string; passed: number; total: number }[];
  questions: { passed: number; total: number };
}

/** Tu entrega con ✓/×, sin respuestas correctas. */
export interface ExamReview {
  attempt_id: number;
  module_id: string;
  kind: 'exam' | 'review';
  started_at: string;
  score: number;
  passed: boolean;
  problems: (Omit<ExamProblem, 'cases'> & { code: string | null; cases: (ExamCase & { given: string | null; good: boolean })[] })[];
  questions: (ExamQuestion & { picked: string | null; good: boolean })[];
}
