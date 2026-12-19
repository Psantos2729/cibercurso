import type { SpriteName } from '@/ui/sprites';

export interface Island {
  zone: string;
  name: string;
  /** Posición del primer y último módulo de la zona. */
  first: number;
  last: number;
  color: string;
  companion: { sprite: SpriteName; name: string };
  boss: { sprite: SpriteName; name: string };
}

/** Las 5 zonas de la ruta. El jefe de la zona es el examen de dominio de su último módulo. */
export const ISLANDS: Island[] = [
  { zone: 'Bases', name: 'Zona 1 · Bases', first: 0, last: 3, color: 'var(--green)',
    companion: { sprite: 'brote', name: 'Brote' }, boss: { sprite: 'golem', name: 'Guardián de la Terminal' } },
  { zone: 'Cuentas y datos', name: 'Zona 2 · Cuentas y datos', first: 4, last: 6, color: 'var(--accent)',
    companion: { sprite: 'nutria', name: 'Nudo' }, boss: { sprite: 'kraken', name: 'Kraken Cifrado' } },
  { zone: 'Sistemas', name: 'Zona 3 · Sistemas', first: 7, last: 9, color: 'var(--purple)',
    companion: { sprite: 'pluma', name: 'Pluma' }, boss: { sprite: 'dragon', name: 'Dragón de los Logs' } },
  { zone: 'Software y web', name: 'Zona 4 · Software y web', first: 10, last: 13, color: 'var(--amber)',
    companion: { sprite: 'chispa', name: 'Chispa' }, boss: { sprite: 'sierpe', name: 'Sierpe Inyectora' } },
  { zone: 'Privacidad y respuesta', name: 'Zona 5 · Privacidad y respuesta', first: 14, last: 15, color: 'var(--red, #ff5470)',
    companion: { sprite: 'cuervo', name: 'Cuervo' }, boss: { sprite: 'mimico', name: 'Mímico del CTF' } },
];

/** Zona de un módulo por su posición (M00 = 0). */
export function islandOf(index: number): Island {
  return ISLANDS.find((i) => index <= i.last) ?? ISLANDS[ISLANDS.length - 1];
}
