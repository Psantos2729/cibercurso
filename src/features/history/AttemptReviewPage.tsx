import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import { displayId } from '@/content/types';
import { useProgress, type AttemptRecord } from '@/state/progress';
import { ExamProblemCard } from '@/features/exam/ExamProblemCard';
import type { ExamReview } from '@/features/exam/types';
import '@/features/lesson/lesson.css';
import '@/features/exercise/exercise.css';
import '@/features/exam/exam.css';
import './history.css';

/** Arma la vista de revisión desde el intento guardado. */
function toReview(a: AttemptRecord): ExamReview {
  return {
    attempt_id: a.id, module_id: a.module_id, kind: a.kind, started_at: a.started_at, score: a.score, passed: a.passed,
    problems: a.exam.problems.map((p) => ({ ...p, code: a.code[p.id] ?? null,
      cases: p.cases.map((c) => ({ ...c, given: a.given[c.id] ?? null, good: !!a.good[c.id] })) })),
    questions: a.exam.questions.map((q) => ({ ...q, picked: a.given[q.id] ?? null, good: !!a.good[q.id] })),
  };
}

const mark = (good: boolean) => <span className={good ? 'ok' : 'warn'}>{good ? '✓' : '×'}</span>;

/** /historial/:attemptId: tu entrega de un examen o repaso. No muestra salidas esperadas ni la opción correcta. */
export function AttemptReviewPage() {
  const { attemptId = '' } = useParams();
  const rec = useProgress((s) => s.attempts.find((a) => String(a.id) === attemptId));
  const r = rec ? toReview(rec) : null;
  if (!r) {
    return (
      <p className="center muted">
        Este intento no tiene entrega guardada (es de antes de que se guardaran, o no se entregó).{' '}
        <Link to="/historial">volver al historial</Link>
      </p>
    );
  }

  return (
    <main className="lesson">
      <Link to="/historial" className="small">← historial</Link>
      <span className="accent small">
        {displayId(r.module_id)} · {r.kind === 'review' ? 'repaso' : 'examen'} del{' '}
        {new Date(r.started_at).toLocaleString('es', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
      </span>
      <h1 className="display">
        <span className={r.passed ? 'ok' : 'warn'}>{r.score}%</span> · {r.passed ? 'aprobado' : 'reprobado'}
      </h1>
      <p className="muted small">
        Aquí ves tu código y qué imprimió con cada entrada oculta. Las salidas esperadas y las respuestas
        correctas no se muestran porque esas preguntas vuelven a salir. Copia una entrada que falló en
        "entrada para probar" y corre tu código para encontrar el error.
      </p>

      {r.problems.map((p, i) => (
        <div key={p.id} className="history__problem">
          <ExamProblemCard problem={p} n={i + 1} initial={p.code ?? ''} note="Puedes cambiar tu código y correrlo; esto ya no se califica." />
          <section className="panel">
            <p className="strong">casos ocultos: {p.cases.filter((c) => c.good).length} de {p.cases.length}</p>
            <table className="history__table">
              <thead><tr><th></th><th>entrada</th><th>lo que imprimió tu programa</th></tr></thead>
              <tbody>
                {p.cases.map((c) => (
                  <tr key={c.id}>
                    <td>{mark(c.good)}</td>
                    <td><pre className="history__pre">{c.stdin}{Object.entries(c.files ?? {}).map(([n, t]) => `\n── ${n} ──\n${t}`).join('')}</pre></td>
                    <td><pre className="history__pre">{c.given || '(nada)'}</pre></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      ))}

      <section className="panel">
        <h2 className="display">Razonamiento: {r.questions.filter((q) => q.good).length} de {r.questions.length}</h2>
        {r.questions.map((q, i) => (
          <div key={q.id} className="predict">
            <p className="strong">{mark(q.good)} Pregunta {i + 1}</p>
            <div className="prose" dangerouslySetInnerHTML={{ __html: marked.parse(q.question, { async: false }) }} />
            {q.options.map((o, j) => (
              <p key={j} className={`history__option ${String(j) === q.picked ? 'history__option--picked' : ''}`}>
                <span aria-hidden="true">{String(j) === q.picked ? '●' : '○'}</span>
                <pre className="exam__option">{o}</pre>
              </p>
            ))}
            {q.picked === null && <p className="warn small">No contestaste esta pregunta.</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
