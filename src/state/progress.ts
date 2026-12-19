import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Exam } from '@/features/exam/types';
import type { MasteryStatus } from '@/features/map/masteryView';

/** Último intento de un ejercicio de práctica. */
export interface Attempt {
  code: string;
  notes: Record<string, string>;
  tests_passed: number;
  tests_total: number;
}

export interface Mastery {
  status: MasteryStatus;
  best_score: number | null;
  next_review_at: string | null;
  /** Cuántos repasos aprobó desde el último examen (índice en module.reviewDays). */
  reviews: number;
  retry_at: string | null;
}

/** Un examen o repaso entregado, con lo necesario para revisarlo después. */
export interface AttemptRecord {
  id: number;
  module_id: string;
  kind: 'exam' | 'review';
  started_at: string;
  submitted_at: string;
  expires_at: string;
  score: number;
  passed: boolean;
  exam: Exam;
  code: Record<string, string>;
  given: Record<string, string>;
  good: Record<string, boolean>;
}

export interface ProgressData {
  version: 1;
  lessonsRead: string[];
  practice: Record<string, Attempt>;
  mastery: Record<string, Mastery>;
  attempts: AttemptRecord[];
  /** Examen o repaso en curso por módulo: sobrevive a recargar la página. */
  running: Record<string, Exam>;
  lastBackupAt?: string;
}

export const EMPTY: ProgressData = { version: 1, lessonsRead: [], practice: {}, mastery: {}, attempts: [], running: {} };

interface Actions {
  markLesson: (id: string) => void;
  savePractice: (id: string, a: Attempt) => void;
  setRunning: (moduleId: string, exam: Exam | null) => void;
  finish: (rec: AttemptRecord, mastery: Mastery) => void;
  markBackup: () => void;
  replaceAll: (data: ProgressData) => void;
}

// shortcut: todo el avance en un solo objeto de localStorage; si pasa de ~1 MB, mover los intentos a IndexedDB.
export const useProgress = create<ProgressData & Actions>()(
  persist(
    (set) => ({
      ...EMPTY,
      markLesson: (id) => set((s) => (s.lessonsRead.includes(id) ? s : { lessonsRead: [...s.lessonsRead, id] })),
      savePractice: (id, a) =>
        set((s) => {
          const prev = s.practice[id];
          // Un ejercicio resuelto no se "desresuelve": un intento peor no pisa al que pasó todo.
          if (prev && prev.tests_passed === prev.tests_total && a.tests_passed < a.tests_total) return s;
          return { practice: { ...s.practice, [id]: a } };
        }),
      setRunning: (moduleId, exam) =>
        set((s) => {
          const running = { ...s.running };
          if (exam) running[moduleId] = exam;
          else delete running[moduleId];
          return { running };
        }),
      finish: (rec, mastery) =>
        set((s) => {
          const running = { ...s.running };
          delete running[rec.module_id];
          return { attempts: [rec, ...s.attempts], mastery: { ...s.mastery, [rec.module_id]: mastery }, running };
        }),
      markBackup: () => set({ lastBackupAt: new Date().toISOString() }),
      replaceAll: (data) => set({ ...EMPTY, ...data }),
    }),
    { name: 'cibercurso', version: 1 },
  ),
);

/** Solo los datos (sin las funciones), para el respaldo. */
export function snapshot(s: ProgressData): ProgressData {
  const { version, lessonsRead, practice, mastery, attempts, running, lastBackupAt } = s;
  return { version, lessonsRead, practice, mastery, attempts, running, ...(lastBackupAt ? { lastBackupAt } : {}) };
}
