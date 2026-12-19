// pixelfx (github.com/patch-gg/pixelfx, MIT) no trae tipos: declaramos solo lo que usamos.
declare module 'pixelfx' {
  export interface FxModule { meta: { size: [number, number]; origin: [number, number]; loop?: boolean } }
  export interface Frame { w: number; h: number }
  export interface FxInstance { update(dt: number): void; draw(frame: Frame, layer?: unknown): void; done(): boolean; shake?: [number, number] }
  export function createFrame(w: number, h: number): Frame;
  export function clearFrame(f: Frame): Frame;
  export function composite(f: Frame, out: Uint8ClampedArray, bg?: null): void;
  export function createFx(mod: FxModule, o?: Record<string, unknown>): FxInstance;
  export function createAct(mod: FxModule, o?: Record<string, unknown>): FxInstance;
}
declare module 'pixelfx/fx/*' {
  export const meta: import('pixelfx').FxModule['meta'];
}
