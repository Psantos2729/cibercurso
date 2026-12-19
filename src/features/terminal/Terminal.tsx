import { useRef, useState } from 'react';
import { HELP, run, type Shell, type TerminalDef } from './shell';
import './terminal.css';

/** Terminal simulada sobre los archivos falsos del ejercicio. Nada sale del navegador. */
export function Terminal({ def }: { def: TerminalDef }) {
  const [sh, setSh] = useState<Shell>({ def, cwd: def.cwd });
  const [lines, setLines] = useState<string[]>([HELP]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [back, setBack] = useState(0);
  const end = useRef<HTMLDivElement>(null);
  const prompt = `${def.user}@cibercurso:${sh.cwd.replace(`/home/${def.user}`, '~')}$`;

  const submit = () => {
    const r = run(sh, input);
    setSh(r.sh);
    setLines((l) => (r.out === '\u0000' ? [] : [...l, `${prompt} ${input}`, ...(r.out ? [r.out] : [])]));
    if (input.trim()) setHistory((h) => [...h, input]);
    setBack(0);
    setInput('');
    requestAnimationFrame(() => end.current?.scrollIntoView({ block: 'nearest' }));
  };

  return (
    <div className="term">
      <pre className="term__out" aria-live="polite">{lines.join('\n')}</pre>
      <div className="term__line" ref={end}>
        <label htmlFor="term-in" className="term__prompt">{prompt}</label>
        <input id="term-in" className="term__in" value={input} autoComplete="off" spellCheck={false} autoCapitalize="off"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
            if (e.key === 'ArrowUp' && history.length) {
              e.preventDefault();
              const b = Math.min(back + 1, history.length);
              setBack(b);
              setInput(history[history.length - b]);
            }
          }} />
      </div>
    </div>
  );
}
