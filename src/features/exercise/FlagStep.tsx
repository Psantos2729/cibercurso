import { useState } from 'react';
import type { ExerciseDef } from '@/content/types';
import { sha256 } from '@/features/exam/bank';
import { Terminal } from '@/features/terminal/Terminal';
import { runPython, type RunResult } from '@/features/runner/runner';
import { ErrorExplain } from '@/features/runner/ErrorExplain';
import { Button } from '@/ui/primitives/Button';
import { Reminders } from '@/ui/Reminders';
import { CodeEditor } from './CodeEditor';

/** Reto de bandera: investiga con la terminal o con Python y pega la bandera que encuentres. */
export function FlagStep({ exercise, initialCode, onChecked }: {
  exercise: ExerciseDef; initialCode: string; onChecked: (code: string, ok: boolean) => void;
}) {
  const [code, setCode] = useState(initialCode);
  const [run, setRun] = useState<RunResult | null>(null);
  const [flag, setFlag] = useState('');
  const [verdict, setVerdict] = useState<boolean | null>(null);

  const check = async () => {
    const ok = (await sha256(flag.trim())) === exercise.flag;
    setVerdict(ok);
    onChecked(code, ok);
  };

  return (
    <section className="panel">
      {exercise.terminal ? <Terminal def={exercise.terminal} /> : (
        <>
          <p className="muted small">Laboratorio de Python: úsalo para descifrar, contar o probar lo que necesites.</p>
          <CodeEditor initial={initialCode} onChange={setCode} />
          <div className="runnable__bar">
            <Button variant="ghost" onClick={async () => setRun(await runPython(code, ''))}>▶ Correr</Button>
          </div>
          {run && <pre className="runnable__out" aria-live="polite">{run.stdout}{run.error && <span className="runnable__err">{run.error}</span>}</pre>}
          {run && <ErrorExplain error={run.error} withHint />}
        </>
      )}
      <form className="field" onSubmit={(e) => { e.preventDefault(); void check(); }}>
        <label htmlFor="flag" className="strong">Bandera</label>
        <input id="flag" className="input" placeholder="flag{...}" value={flag} onChange={(e) => setFlag(e.target.value)} spellCheck={false} autoComplete="off" />
        <Button type="submit" disabled={!flag.trim()}>Comprobar bandera</Button>
      </form>
      {verdict !== null && (
        <p role="status" className={verdict ? 'ok' : 'warn'}>{verdict ? '✓ Bandera correcta.' : '× Esa no es la bandera. Revisa con calma y vuelve a intentar.'}</p>
      )}
      <Reminders id={exercise.id} />
    </section>
  );
}
