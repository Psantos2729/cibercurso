import { describe, expect, it } from 'vitest';
import { run, type Shell } from './shell';

const sh: Shell = {
  cwd: '/home/ana',
  def: {
    user: 'ana', cwd: '/home/ana',
    files: { '/home/ana/notas.txt': 'hola\nclave: 123', '/home/ana/.oculto/flag.txt': 'flag{x}', '/etc/shadow': 'secreto' },
    perms: { '/etc/shadow': '-rw-------' }, owners: { '/etc/shadow': 'root' },
  },
};

describe('terminal simulada', () => {
  it('ls esconde los archivos con punto salvo con -a', () => {
    expect(run(sh, 'ls').out).toBe('notas.txt');
    expect(run(sh, 'ls -la').out).toContain('.oculto');
  });
  it('cd, cat y grep sobre rutas relativas', () => {
    const { sh: s2 } = run(sh, 'cd .oculto');
    expect(s2.cwd).toBe('/home/ana/.oculto');
    expect(run(s2, 'cat flag.txt').out).toBe('flag{x}');
    expect(run(sh, 'grep clave notas.txt').out).toBe('clave: 123');
  });
  it('respeta permisos y encuentra por nombre', () => {
    expect(run(sh, 'cat /etc/shadow').out).toContain('permiso denegado');
    expect(run(sh, 'find / -name "*.txt"').out.split('\n')).toEqual(['/home/ana/notas.txt', '/home/ana/.oculto/flag.txt']);
  });
});
