import { describe, expect, it } from 'vitest';
import { buildBank, sha } from './build-exam.mjs';

describe('build-exam', () => {
  it('guarda el hash de las palabras de la salida, sin el mensaje de input()', () => {
    const bank = buildBank({
      problems: [{ id: 'P', title: 't', statement: 's', solution: 'n = int(input("n: "))\nprint("doble,", n * 2)', cases: [{ stdin: '4' }] }],
      questions: [{ question: 'q', options: ['a', 'b'], answer: 1 }],
    });
    expect(bank.problems[0].cases[0]).toEqual({ stdin: '4', n: 2, h: sha('doble 8') });
    expect(bank.questions[0].h).toBe(sha('q|1'));
  });
});
