// Emblema de cibercurso: escudo pixel de 16 × 16 con cerradura. Una línea verde lo escanea a saltos
// y, de vez en cuando, la cerradura se pone verde (acceso concedido). Se dibuja en línea para heredar el tema.
const EDGE = 'M5 0h6v1h-6zM2 1h3v1h-3zM11 1h3v1h-3zM1 2h1v1h-1zM14 2h1v1h-1zM1 3h1v1h-1zM14 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h1v1h-1zM11 13h1v1h-1zM5 14h2v1h-2zM9 14h2v1h-2zM7 15h2v1h-2z';
const LIT = 'M5 1h6v1h-6zM2 2h2v1h-2zM2 3h1v1h-1zM2 4h1v1h-1zM2 5h1v1h-1zM2 6h1v1h-1zM2 7h1v1h-1zM2 8h1v1h-1zM2 9h1v1h-1zM3 10h1v1h-1zM3 11h1v1h-1zM4 12h1v1h-1zM5 13h1v1h-1z';
const SHADE = 'M12 2h2v1h-2zM13 3h1v1h-1zM13 4h1v1h-1zM13 5h1v1h-1zM13 6h1v1h-1zM13 7h1v1h-1zM13 8h1v1h-1zM13 9h1v1h-1zM12 10h1v1h-1zM12 11h1v1h-1zM11 12h1v1h-1zM10 13h1v1h-1z';
const INSIDE = 'M4 2h8v1h-8zM3 3h10v1h-10zM3 4h10v1h-10zM3 5h4v1h-4zM9 5h4v1h-4zM3 6h3v1h-3zM10 6h3v1h-3zM3 7h3v1h-3zM10 7h3v1h-3zM3 8h4v1h-4zM9 8h4v1h-4zM3 9h4v1h-4zM9 9h4v1h-4zM4 10h2v1h-2zM10 10h2v1h-2zM4 11h8v1h-8zM5 12h6v1h-6zM6 13h4v1h-4zM7 14h2v1h-2zM7 5h2v1h-2zM6 6h4v1h-4zM6 7h4v1h-4zM7 8h2v1h-2zM7 9h2v1h-2zM6 10h4v1h-4z';
const KEY = 'M7 5h2v1h-2zM6 6h4v1h-4zM6 7h4v1h-4zM7 8h2v1h-2zM7 9h2v1h-2zM6 10h4v1h-4z';

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      <defs><clipPath id="logo-inside"><path d={INSIDE} /></clipPath></defs>
      <path d={EDGE} fill="#ff8a3d" />
      <path d={LIT} fill="#ffd08a" />
      <path d={SHADE} fill="#b8551f" />
      <path d={INSIDE} fill="#24160a" />
      <rect className="logo-mark__scan" x="2" y="2" width="12" height="1" fill="#3ddc97" clipPath="url(#logo-inside)" />
      <path className="logo-mark__key" d={KEY} fill="#ffb347" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span>ciber<span className="logo__lab">curso</span></span>
    </span>
  );
}
