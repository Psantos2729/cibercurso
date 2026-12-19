import { ISLANDS } from '@/features/game/islands';
import type { ModuleView } from './masteryView';
import { ZoneFx } from './ZoneFx';

// Centro de cada zona en la pantalla de monitoreo (coordenadas del SVG de 880 × 470).
const NODES = [{ x: 105, y: 380 }, { x: 270, y: 190 }, { x: 440, y: 380 }, { x: 610, y: 190 }, { x: 775, y: 380 }];
const TAG = { done: 'asegurada', now: 'en curso', far: 'bloqueada' } as const;

/** Mapa de zonas como una pantalla del centro de operaciones: cada zona es un nodo de la red con un led por módulo. */
export function ZoneMap({ views, selectedId, currentId, onSelect }: {
  views: ModuleView[]; selectedId: string; currentId: string | undefined; onSelect: (id: string) => void;
}) {
  const at = Math.max(0, ISLANDS.findIndex((z) => views.findIndex((v) => v.module.id === currentId) <= z.last));
  const path = (n: number) => NODES.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  const safe = views.filter((v) => v.status === 'mastered').length;
  return (
    <div className="panel soc" role="group" aria-label="Mapa de zonas">
      <div className="soc__bar">
        <span className="accent">// red del curso</span>
        <span className="muted">{safe} de {views.length} módulos asegurados</span>
        <span className="soc__live">en vivo</span>
      </div>
      <div className="soc__screen">
        <div className="soc__world">
          <svg className="soc__links" viewBox="0 0 880 470" aria-hidden="true">
            <path d={path(5)} className="soc__link" />
            <path d={path(at + 1)} className="soc__link soc__link--on" />
          </svg>
          {ISLANDS.map((z, i) => {
            const mods = views.slice(z.first, z.last + 1);
            const done = mods.filter((v) => v.status === 'mastered').length;
            const tone = done === mods.length && mods.length ? 'done' : i === at ? 'now' : i < at ? 'done' : 'far';
            const first = mods.find((v) => v.open && v.status !== 'mastered') ?? mods[0];
            const here = mods.some((v) => v.module.id === selectedId);
            return (
              <button key={z.zone} type="button" className={`node node--${tone}`} aria-current={here}
                style={{ left: NODES[i].x - 90, top: NODES[i].y - 52 }}
                onClick={() => first && onSelect(first.module.id)}>
                <ZoneFx tone={tone} />
                <span className="node__head">
                  <span>ZONA-0{i + 1}</span>
                  <span className="node__tag">{TAG[tone]}</span>
                </span>
                <span className="node__name">{z.zone}</span>
                <span className="node__leds" aria-label={`${done} de ${mods.length} módulos dominados`}>
                  {mods.map((v) => (
                    <span key={v.module.id} className={`led led--${v.status === 'mastered' ? 'ok' : v.open ? 'open' : 'off'}`} />
                  ))}
                </span>
                <span className="node__sub">M{String(z.first).padStart(2, '0')}–M{String(z.last).padStart(2, '0')} · {z.boss.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
