import type { ProgressData } from './progress';

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Valida un respaldo importado. Lanza Error con un mensaje en español si no sirve. */
export function parseBackup(text: string): ProgressData {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('El archivo no es un JSON válido.');
  }
  if (!isObj(data) || data.version !== 1) throw new Error('No es un respaldo de cibercurso (versión 1).');
  const { lessonsRead, practice, mastery, attempts, running, lastBackupAt } = data;
  if (!Array.isArray(lessonsRead) || !lessonsRead.every((x) => typeof x === 'string'))
    throw new Error('El respaldo tiene las lecciones dañadas.');
  if (!isObj(practice) || !Object.values(practice).every((p) => isObj(p) && typeof p.tests_passed === 'number'))
    throw new Error('El respaldo tiene la práctica dañada.');
  if (!isObj(mastery) || !Object.values(mastery).every((m) => isObj(m) && typeof m.status === 'string'))
    throw new Error('El respaldo tiene el dominio de módulos dañado.');
  if (!Array.isArray(attempts)) throw new Error('El respaldo tiene el historial dañado.');
  return {
    version: 1,
    lessonsRead,
    practice: practice as ProgressData['practice'],
    mastery: mastery as ProgressData['mastery'],
    attempts: attempts as ProgressData['attempts'],
    running: isObj(running) ? (running as ProgressData['running']) : {},
    ...(typeof lastBackupAt === 'string' ? { lastBackupAt } : {}),
  };
}

export const backupFileName = (d = new Date()) => `cibercurso-${d.toISOString().slice(0, 10)}.json`;

/** Días desde el último respaldo; null si nunca se hizo. */
export function daysSinceBackup(lastBackupAt: string | undefined, now = Date.now()): number | null {
  return lastBackupAt ? Math.floor((now - Date.parse(lastBackupAt)) / 86_400_000) : null;
}
