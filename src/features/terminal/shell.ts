/** Sistema de archivos falso de un ejercicio: ruta absoluta → contenido. Las carpetas salen de las rutas. */
export interface TerminalDef {
  user: string;
  cwd: string;
  files: Record<string, string>;
  /** Permisos estilo `ls -l` por ruta (p. ej. "-rw-------"); sin entrada: -rw-r--r--. */
  perms?: Record<string, string>;
  /** Dueño por ruta; sin entrada: el usuario. */
  owners?: Record<string, string>;
}

export interface Shell { def: TerminalDef; cwd: string }

const norm = (path: string) => {
  const out: string[] = [];
  for (const part of path.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') out.pop();
    else out.push(part);
  }
  return `/${out.join('/')}`;
};
const resolve = (sh: Shell, p = '.') => norm(p.startsWith('/') ? p : p.startsWith('~') ? `/home/${sh.def.user}${p.slice(1)}` : `${sh.cwd}/${p}`);
const isFile = (sh: Shell, p: string) => p in sh.def.files;
const isDir = (sh: Shell, p: string) => p === '/' || Object.keys(sh.def.files).some((f) => f.startsWith(`${p}/`));
const children = (sh: Shell, dir: string) => {
  const pre = dir === '/' ? '/' : `${dir}/`;
  return [...new Set(Object.keys(sh.def.files).filter((f) => f.startsWith(pre)).map((f) => f.slice(pre.length).split('/')[0]))].sort();
};
const perm = (sh: Shell, p: string) => sh.def.perms?.[p] ?? (isDir(sh, p) ? 'drwxr-xr-x' : '-rw-r--r--');
const owner = (sh: Shell, p: string) => sh.def.owners?.[p] ?? sh.def.user;
// Puede leer si es suyo con r en el dueño, o si "otros" tienen r.
const canRead = (sh: Shell, p: string) => (owner(sh, p) === sh.def.user ? perm(sh, p)[1] === 'r' : perm(sh, p)[7] === 'r');
const glob = (pat: string) => new RegExp(`^${pat.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`);

function readable(sh: Shell, cmd: string, arg: string | undefined): string | { err: string } {
  if (!arg) return { err: `${cmd}: falta el nombre del archivo` };
  const p = resolve(sh, arg);
  if (isDir(sh, p)) return { err: `${cmd}: ${arg}: es una carpeta` };
  if (!isFile(sh, p)) return { err: `${cmd}: ${arg}: no existe ese archivo` };
  if (!canRead(sh, p)) return { err: `${cmd}: ${arg}: permiso denegado` };
  return sh.def.files[p];
}

export const HELP = 'Comandos: pwd, ls [-a] [-l] [ruta], cd ruta, cat archivo, head archivo, grep texto archivo, find ruta -name patrón, wc -l archivo, whoami, echo, clear';

/** Corre una línea y devuelve el nuevo estado y lo que se imprime. */
export function run(sh: Shell, line: string): { sh: Shell; out: string } {
  const [cmd, ...args] = line.trim().split(/\s+/).filter(Boolean);
  const flags = args.filter((a) => a.startsWith('-')).join('');
  const rest = args.filter((a) => !a.startsWith('-'));
  const say = (out: string) => ({ sh, out });
  const text = (r: string | { err: string }, f: (s: string) => string) => say(typeof r === 'string' ? f(r) : r.err);
  switch (cmd) {
    case undefined: return say('');
    case 'help': return say(HELP);
    case 'pwd': return say(sh.cwd);
    case 'whoami': return say(sh.def.user);
    case 'echo': return say(args.join(' '));
    case 'cd': {
      const p = resolve(sh, rest[0] ?? '~');
      return isDir(sh, p) ? { sh: { ...sh, cwd: p }, out: '' } : say(`cd: ${rest[0]}: no existe esa carpeta`);
    }
    case 'ls': {
      const p = resolve(sh, rest[0]);
      if (!isDir(sh, p)) return say(isFile(sh, p) ? rest[0] : `ls: ${rest[0]}: no existe`);
      const names = children(sh, p).filter((n) => flags.includes('a') || !n.startsWith('.'));
      if (!flags.includes('l')) return say(names.join('  '));
      return say(names.map((n) => { const f = norm(`${p}/${n}`); return `${perm(sh, f)} ${owner(sh, f).padEnd(6)} ${n}`; }).join('\n'));
    }
    case 'cat': return text(readable(sh, 'cat', rest[0]), (s) => s);
    case 'head': return text(readable(sh, 'head', rest[0]), (s) => s.split('\n').slice(0, 10).join('\n'));
    case 'wc': return text(readable(sh, 'wc', rest[0]), (s) => `${s.split('\n').filter(Boolean).length} ${rest[0]}`);
    case 'grep': {
      if (rest.length < 2) return say('grep: uso: grep texto archivo');
      return text(readable(sh, 'grep', rest[1]), (s) => s.split('\n').filter((l) => (flags.includes('i') ? l.toLowerCase().includes(rest[0].toLowerCase()) : l.includes(rest[0]))).join('\n'));
    }
    case 'find': {
      const at = args[0] && !args[0].startsWith('-') ? args[0] : '.';
      const i = args.indexOf('-name');
      const re = i >= 0 && args[i + 1] ? glob(args[i + 1].replace(/^["']|["']$/g, '')) : /.*/;
      const base = resolve(sh, at);
      const all = Object.keys(sh.def.files).filter((f) => f === base || f.startsWith(base === '/' ? '/' : `${base}/`));
      const shown = (f: string) => (at.startsWith('/') ? f : `${at}${f.slice(base.length)}`);
      return say(all.filter((f) => re.test(f.split('/').pop()!)).map(shown).join('\n'));
    }
    case 'clear': return say('\u0000');
    default: return say(`${cmd}: comando no encontrado. Escribe help.`);
  }
}
