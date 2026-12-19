// Genera content/MXX-*/exam.json desde private/exam/MXX.json (fuente con soluciones, fuera del repo).
// Corre cada solución con python3 y guarda solo el sha-256 de la salida: el sitio nunca ve las respuestas.
// Uso: node tools/build-exam.mjs M00 M01 …   (sin argumentos: todos los de private/exam/)
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const words = (s) => s.split(/[\s,]+/).filter(Boolean);
export const sha = (s) => createHash('sha256').update(s).digest('hex');

function run(code, stdin, files = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'exam-'));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  writeFileSync(join(dir, 'sol.py'), code);
  // input() no imprime su mensaje al calificar (quietPrompts): aquí lo silenciamos igual.
  const pre = 'import builtins\nbuiltins.input = lambda *a: __import__("sys").stdin.readline().rstrip("\\n")\n';
  writeFileSync(join(dir, 'run.py'), pre + 'exec(open("sol.py").read())\n');
  return execFileSync('python3', ['-I', 'run.py'], { cwd: dir, input: stdin.endsWith('\n') ? stdin : `${stdin}\n`, encoding: 'utf8', timeout: 10_000 });
}

export function buildBank(src) {
  return {
    problems: src.problems.map((p) => ({
      id: p.id, title: p.title, statement: p.statement,
      cases: p.cases.map((c) => {
        const w = words(run(p.solution, c.stdin, c.files));
        if (!w.length) throw new Error(`${p.id}: la solución no imprimió nada con la entrada ${JSON.stringify(c.stdin)}`);
        return { stdin: c.stdin, ...(c.files && { files: c.files }), n: w.length, h: sha(w.join(' ')) };
      }),
    })),
    questions: src.questions.map((q) => ({ question: q.question, options: q.options, h: sha(`${q.question}|${q.answer}`) })),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = process.cwd();
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(join(root, 'private/exam')).map((f) => f.slice(0, 3));
  for (const id of ids) {
    const dir = readdirSync(join(root, 'content')).find((d) => d.startsWith(`${id}-`));
    if (!dir) throw new Error(`No existe content/${id}-*`);
    const bank = buildBank(JSON.parse(readFileSync(join(root, 'private/exam', `${id}.json`), 'utf8')));
    writeFileSync(join(root, 'content', dir, 'exam.json'), `${JSON.stringify(bank, null, 2)}\n`);
    console.log(`${id}: ${bank.problems.length} problemas, ${bank.questions.length} preguntas`);
  }
}
