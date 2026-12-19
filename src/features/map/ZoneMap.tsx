import { ISLANDS } from '@/features/game/islands';
import type { ModuleView } from './masteryView';

// Posición de cada zona en el mapa (centro del círculo), como la propuesta A.
const NODES = [{ x: 125, y: 300 }, { x: 325, y: 170 }, { x: 525, y: 290 }, { x: 725, y: 150 }, { x: 895, y: 260 }];

/** Mapa de 5 zonas conectadas como una red. La línea encendida llega hasta la zona en curso. */
export function ZoneMap({ views, selectedId, currentId, onSelect }: {
  views: ModuleView[]; selectedId: string; currentId: string | undefined; onSelect: (id: string) => void;
}) {
  const at = Math.max(0, ISLANDS.findIndex((z) => views.findIndex((v) => v.module.id === currentId) <= z.last));
  const path = (n: number) => NODES.slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  return (
    <div className="panel zonemap" role="group" aria-label="Mapa de zonas">
      <div className="zonemap__world">
        <svg className="zonemap__lines" width="980" height="440" aria-hidden="true">
          <path d={path(5)} stroke="var(--line-strong)" strokeWidth="2" fill="none" strokeDasharray="6 6" />
          <path d={path(at + 1)} stroke="var(--accent)" strokeWidth="2" fill="none" />
        </svg>
        {ISLANDS.map((z, i) => {
          const mods = views.slice(z.first, z.last + 1);
          const done = mods.filter((v) => v.status === 'mastered').length;
          const tone = done === mods.length && mods.length ? 'done' : i === at ? 'now' : 'far';
          const first = mods.find((v) => v.open && v.status !== 'mastered') ?? mods[0];
          const here = mods.some((v) => v.module.id === selectedId);
          return (
            <button key={z.zone} type="button" className={`zone zone--${tone}`} aria-current={here}
              style={{ left: NODES[i].x - 85, top: NODES[i].y - 36 }}
              onClick={() => first && onSelect(first.module.id)}>
              <span className="zone__dot">{tone === 'done' ? 'OK' : i <= at ? `${done}/${mods.length}` : '--'}</span>
              <span className="zone__name">{z.name}</span>
              <span className="zone__sub">M{String(z.first).padStart(2, '0')}–M{String(z.last).padStart(2, '0')} · jefe: {z.boss.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
