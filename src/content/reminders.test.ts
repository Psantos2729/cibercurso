import { describe, expect, it } from 'vitest';
import { PROBLEMS } from '@/features/practice/problems';
import { exercisesOf, getExercise, getLesson } from './lessons';
import { MODULES } from './modules';
import { REMINDERS, USES, parseReminder } from './reminders';

describe('recordatorios', () => {
  it('todo ejercicio y problema de práctica tiene al menos uno', () => {
    const ids = [...MODULES.flatMap((m) => exercisesOf(m.id)), ...PROBLEMS].map((e) => e.id);
    expect(ids.filter((id) => !USES[id]?.length)).toEqual([]);
  });

  it('usos.json solo nombra contenido y tarjetas que existen, y no adelanta temas', () => {
    for (const [id, cards] of Object.entries(USES)) {
      expect(getLesson(id) ?? getExercise(id) ?? PROBLEMS.find((p) => p.id === id), id).toBeDefined();
      for (const c of cards) {
        const card = REMINDERS.get(c);
        expect(card, `${id}: ${c}`).toBeDefined();
        // En la práctica general se mezclan temas de todo el curso; M04-E05 usa un hash antes de M06 a propósito.
        if (!id.startsWith('P') && id !== 'M04-E05') expect(card!.lessonId.slice(0, 3) <= id.slice(0, 3), `${id}: ${c} es de ${card!.lessonId}`).toBe(true);
      }
    }
  });

  it('cada tarjeta enlaza a una lección que existe', () => {
    for (const r of REMINDERS.values()) expect(getLesson(r.lessonId), r.id).toBeDefined();
  });

  it('parseReminder exige título y lección', () => {
    expect(parseReminder('x/ascii.md', '# Tabla\nlección: M01-L02\n\nhola\n')).toEqual({ id: 'ascii', title: 'Tabla', lessonId: 'M01-L02', body: 'hola' });
    expect(() => parseReminder('x/ascii.md', '# Tabla\n\nhola')).toThrow();
  });
});
