import { useEffect, useState } from 'react';
import type { FxModule } from 'pixelfx';
import { Fx, type FxStep } from '@/ui/Fx';

type Tone = 'done' | 'now' | 'far';
const AMBER = ['#1a0f05', '#3d2208', '#6b3a0c', '#a85c14', '#e08a2a', '#ffb866', '#ffe2b0', '#ffffff'];
const GREEN = ['#04140c', '#08301c', '#0c5230', '#108048', '#2ab468', '#5ee89a', '#c4ffdc', '#ffffff'];

// Cada estado de zona tiene su máquina pixel (pixelfx, scifi/*): escudo asegurado, núcleo activo, láseres de bloqueo.
const LOAD: Record<Tone, () => Promise<FxModule>> = {
  done: () => import('pixelfx/fx/scifi/force-field'),
  now: () => import('pixelfx/fx/scifi/energy-core'),
  far: () => import('pixelfx/fx/scifi/laser-grid'),
};
const OPTS: Record<Tone, Record<string, unknown>> = {
  done: { palette: GREEN, radius: 40 },
  now: { palette: AMBER },
  far: { light: 0.6 },
};

/** La escena animada sobre el nodo de una zona; se baja aparte para no pesar en la primera carga. */
export function ZoneFx({ tone }: { tone: Tone }) {
  const [steps, setSteps] = useState<FxStep[]>([]);
  useEffect(() => {
    let live = true;
    LOAD[tone]().then((mod) => live && setSteps([{ mod, opts: OPTS[tone] }]));
    return () => { live = false; };
  }, [tone]);
  return <Fx steps={steps} w={128} h={104} className="node__fx" />;
}
