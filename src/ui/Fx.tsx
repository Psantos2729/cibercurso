import { useEffect, useRef } from 'react';
import { clearFrame, composite, createAct, createFrame, createFx, type FxModule, type FxInstance } from 'pixelfx';

/** Un efecto de pixelfx: `act` lo actúa con personaje y blanco (golpes con pausa al impactar). */
export interface FxStep { mod: FxModule; act?: boolean; opts?: Record<string, unknown> }

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Lienzo pixel que reproduce efectos de pixelfx uno tras otro; el último queda en pantalla si es un bucle.
 * Cada efecto se dibuja centrado en su origen dentro de un cuadro de w×h; el CSS lo escala sin suavizar.
 */
export function Fx({ steps, w, h, className, onDone }: { steps: FxStep[]; w: number; h: number; className?: string; onDone?: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx || steps.length === 0) return;
    if (calm()) { done.current?.(); return; } // sin movimiento: no se dibuja nada

    const frame = createFrame(w, h);
    const img = new ImageData(w, h);
    const make = (s: FxStep): FxInstance => {
      const [ox, oy] = s.mod.meta.origin;
      const [sw, sh] = s.mod.meta.size;
      const o = { x: ox + (w - sw) / 2, y: oy + (h - sh) / 2, ...s.opts };
      return s.act ? createAct(s.mod, o) : createFx(s.mod, o);
    };
    let i = 0;
    let fx = make(steps[0]);
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      fx.update(Math.min(0.05, (now - last) / 1000)); // tope de 50 ms para que una pestaña dormida no salte
      last = now;
      if (fx.done()) {
        if (++i >= steps.length) { done.current?.(); return; } // queda el último cuadro (el cofre abierto)
        fx = make(steps[i]);
      }
      clearFrame(frame);
      fx.draw(frame);
      composite(frame, img.data, null);
      const [sx, sy] = fx.shake ?? [0, 0];
      ctx.clearRect(0, 0, w, h);
      ctx.putImageData(img, Math.round(sx), Math.round(sy));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [steps, w, h]);

  return <canvas ref={ref} width={w} height={h} className={`fx-canvas ${className ?? ''}`} aria-hidden="true" />;
}
