import { describe, expect, it } from 'vitest';
import type { ModuleDef } from '@/content/types';
import { buildExam, gradeExam, nextMastery, outputMatches, sha256, words, type Bank } from './bank';

const h = (s: string) => sha256(words(s).join(' '));

describe('banco del examen', () => {
  it('acepta texto extra alrededor de la salida esperada, como la práctica', async () => {
    const hash = await h('flag{hola} 3');
    expect(await outputMatches('Resultado:\nflag{hola},  3\n', 2, hash)).toBe(true);
    expect(await outputMatches('flag{hola} 4', 2, hash)).toBe(false);
  });

  it('arma, califica y aprueba con todo bien', async () => {
    const bank: Bank = {
      problems: [{ id: 'P1', title: 't', statement: 's', cases: [{ stdin: '1', n: 1, h: await h('2') }] }],
      questions: [{ question: '¿?', options: ['a', 'b'], h: await sha256('¿?|1') }],
    };
    const exam = buildExam('M00', bank, 'exam', () => 0.5, 0);
    expect(exam.expires_at).toBe(new Date(45 * 60_000).toISOString());
    const g = await gradeExam(exam, { 1: '2', 1000: '1' }, 85);
    expect(g.score).toBe(100);
    expect((await gradeExam(exam, { 1: '2', 1000: '0' }, 85)).passed).toBe(false);
  });

  it('reprobar un repaso reabre el módulo; aprobar el último lo consolida', () => {
    const m = { reviewDays: [3, 7] } as ModuleDef;
    expect(nextMastery(m, undefined, 'review', 50, false).status).toBe('reopened');
    const prev = { status: 'mastered' as const, best_score: 90, next_review_at: 'x', reviews: 1, retry_at: null };
    expect(nextMastery(m, prev, 'review', 100, true).next_review_at).toBeNull();
    expect(nextMastery(m, undefined, 'exam', 40, false, 0).retry_at).toBe(new Date(3_600_000).toISOString());
  });
});
