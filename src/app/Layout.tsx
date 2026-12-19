import { Suspense, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Logo } from '@/ui/primitives/Logo';
import { XpBadge } from '@/features/game/XpBadge';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // cada pantalla nueva empieza arriba
  }, [pathname]);

  return (
    <div className="shell">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="cibercurso, ir al inicio">
          <Logo />
        </NavLink>
        <nav className="topbar__nav" aria-label="Principal">
          <NavLink to="/" end>inicio</NavLink>
          <NavLink to="/mapa">mapa de zonas</NavLink>
          <NavLink to="/practica">retos</NavLink>
          <NavLink to="/repaso">repasos</NavLink>
          <NavLink to="/historial">historial</NavLink>
          <NavLink to="/respaldo">respaldo</NavLink>
        </nav>
        <div className="topbar__user">
          <XpBadge />
        </div>
      </header>
      {/* key: cada ruta monta su pantalla de cero (sin estado de la anterior) y entra animada */}
      <div className="page" key={pathname}>
        <Suspense fallback={<p className="center muted">cargando…</p>}>
          <Outlet />
        </Suspense>
      </div>
      <footer className="footer muted small">
        Contenido propio basado en CS50 (Harvard), CS161 (Berkeley), MIT, CyBOK y OWASP. Ver LICENSE-CONTENT.md.
      </footer>
    </div>
  );
}
