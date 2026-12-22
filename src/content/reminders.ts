import uses from '../../content/recordatorios/usos.json';

/** Tarjeta de recordatorio: una tabla o unas funciones que ya se vieron en una lección. */
export interface ReminderDef {
  id: string;
  title: string;
  lessonId: string; // dónde se explicó
  body: string; // markdown
}

const files = import.meta.glob<string>('../../content/recordatorios/*.md', { eager: true, query: '?raw', import: 'default' });

/** Primera línea `# Título`, segunda `lección: MXX-LNN` y luego el markdown. */
export function parseReminder(path: string, raw: string): ReminderDef {
  const [, title, lessonId, body] = raw.match(/^# (.+)\nlección: (M\d{2}-L\d{2})\n([\s\S]+)$/) ?? [];
  if (!title) throw new Error(`${path}: debe empezar con "# Título" y "lección: MXX-LNN"`);
  return { id: path.replace(/^.*\/|\.md$/g, ''), title, lessonId, body: body.trim() };
}

export const REMINDERS = new Map(Object.entries(files).map(([path, raw]) => parseReminder(path, raw)).map((r) => [r.id, r]));
export const USES: Record<string, string[]> = uses;

/** Recordatorios de un ejercicio, problema de práctica o lección (content/recordatorios/usos.json). */
export const remindersOf = (id: string) => (USES[id] ?? []).flatMap((r) => REMINDERS.get(r) ?? []);
