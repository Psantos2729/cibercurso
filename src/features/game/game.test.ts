import { describe, expect, it } from 'vitest';
import { levelOf } from './game';
import { islandOf } from './islands';
import { MINI_BOSSES } from './minibosses';
import { SPRITES } from '@/ui/sprites';

describe('juego', () => {
  it('sube de nivel cada 500 XP', () => {
    expect(levelOf(0)).toEqual({ level: 1, into: 0 });
    expect(levelOf(499)).toEqual({ level: 1, into: 499 });
    expect(levelOf(1240)).toEqual({ level: 3, into: 240 });
  });

  it('pone cada módulo en su sector', () => {
    expect(islandOf(3).zone).toBe('Bases');
    expect(islandOf(4).zone).toBe('Cuentas y datos');
    expect(islandOf(13).zone).toBe('Software y web');
    expect(islandOf(15).zone).toBe('Privacidad y respuesta');
  });

  it('da un mini jefe a cada módulo, con dibujos rectangulares', () => {
    expect(MINI_BOSSES).toHaveLength(16);
    for (const { g } of Object.values(SPRITES)) expect(new Set(g.map((r) => r.length)).size).toBe(1);
  });
});
