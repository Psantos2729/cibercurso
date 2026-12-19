import { describe, expect, it } from 'vitest';
import { parseBackup } from './backup';
import { EMPTY } from './progress';

describe('parseBackup', () => {
  it('acepta un respaldo vacío válido', () => {
    expect(parseBackup(JSON.stringify(EMPTY)).lessonsRead).toEqual([]);
  });
  it('rechaza JSON roto u otra app', () => {
    expect(() => parseBackup('{')).toThrow('JSON');
    expect(() => parseBackup('{"version":2}')).toThrow('cibercurso');
  });
});
