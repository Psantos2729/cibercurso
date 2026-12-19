import { useProgress } from '@/state/progress';

/** Ids de las lecciones que ya leíste (en este navegador). */
export function useReadLessons() {
  const lessonsRead = useProgress((s) => s.lessonsRead);
  return { read: new Set(lessonsRead), isLoading: false };
}

/** Marca una lección como leída. */
export function useMarkLessonRead() {
  return useProgress((s) => s.markLesson);
}
