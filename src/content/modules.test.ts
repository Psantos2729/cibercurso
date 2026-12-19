import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ModuleDef } from './types';
import { displayId } from './types';
import { validateModules } from './validate';

const root = join(__dirname, '../../content');
const modules: ModuleDef[] = readdirSync(root)
  .filter((dir) => /^M\d/.test(dir))
  .map((dir) => JSON.parse(readFileSync(join(root, dir, 'module.json'), 'utf8')) as ModuleDef)
  .sort((a, b) => a.position - b.position);

describe('ruta de módulos', () => {
  it('los módulos van en orden, de M00 en adelante', () => {
    expect(modules.map((m) => m.id)).toEqual(modules.map((_, i) => `M${String(i).padStart(2, '0')}`));
  });

  it('es coherente y cada módulo cita sus fuentes', () => {
    expect(validateModules(modules)).toEqual([]);
  });

  it('cada módulo trae su examen generado (tools/build-exam.mjs)', () => {
    for (const dir of readdirSync(root).filter((d) => /^M\d/.test(d))) {
      const bank = JSON.parse(readFileSync(join(root, dir, 'exam.json'), 'utf8')) as { problems: unknown[]; questions: unknown[] };
      expect(bank.problems.length, dir).toBeGreaterThanOrEqual(2);
      expect(bank.questions.length, dir).toBeGreaterThanOrEqual(4);
    }
  });

  it('detecta un módulo sin fuentes', () => {
    expect(validateModules([{ ...modules[0], sources: [] }])).toContain(`${modules[0].id}: falta citar sus fuentes`);
  });
});

describe('displayId', () => {
  it('quita el cero a la izquierda', () => {
    expect(displayId('M06')).toBe('M6');
    expect(displayId('M12')).toBe('M12');
  });
});
