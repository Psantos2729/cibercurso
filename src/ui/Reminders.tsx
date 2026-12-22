import { marked } from 'marked';
import { Link } from 'react-router-dom';
import { remindersOf } from '@/content/reminders';
import './reminders.css';

/** Tablas y funciones ya vistas que hacen falta aquí. Abiertas de entrada: nadie se las sabe de memoria. */
export function Reminders({ id }: { id: string }) {
  const cards = remindersOf(id);
  if (!cards.length) return null;
  return (
    <aside className="reminders" aria-label="Recordatorios">
      <p className="reminders__intro muted small">Para recordar. No tienes que saberlo de memoria; toca un título para cerrarlo o abrirlo.</p>
      {cards.map((c) => (
        <details key={c.id} className="reminders__card" open>
          <summary>{c.title}</summary>
          {/* Viene de content/ en este repo, no del usuario. */}
          <div className="prose reminders__body" dangerouslySetInnerHTML={{ __html: marked.parse(c.body, { async: false }) }} />
          {/* En otra pestaña, para no perder lo que ya escribió en el ejercicio. */}
          {c.lessonId !== id && <Link className="small" to={`/leccion/${c.lessonId}`} target="_blank">ver la lección completa ↗</Link>}
        </details>
      ))}
    </aside>
  );
}
