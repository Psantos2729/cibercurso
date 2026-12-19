import type { ExerciseDef, ModuleDef } from './types';

/** Revisa que la ruta de módulos sea coherente. Devuelve la lista de problemas. */
export function validateModules(modules: ModuleDef[]): string[] {
  const problems: string[] = [];
  const ids = new Set(modules.map((m) => m.id));

  modules.forEach((m, i) => {
    if (m.position !== i) problems.push(`${m.id}: position ${m.position}, se esperaba ${i}`);
    for (const p of m.prerequisites) {
      if (!ids.has(p)) problems.push(`${m.id}: prerrequisito desconocido ${p}`);
      const pre = modules.find((x) => x.id === p);
      if (pre && pre.position >= m.position) problems.push(`${m.id}: ${p} no va antes`);
    }
  });

  for (const m of modules) if (!m.sources?.length) problems.push(`${m.id}: falta citar sus fuentes`);
  return problems;
}

/** Revisa un ejercicio del módulo `moduleId`. Devuelve la lista de problemas. */
export function validateExercise(e: ExerciseDef, moduleId: string): string[] {
  const p: string[] = [];
  if (!new RegExp(`^${moduleId}-E\\d{2}$`).test(e.id)) p.push(`${e.id}: id debe ser ${moduleId}-ENN`);
  if (!e.title?.trim() || !e.statement?.trim()) p.push(`${e.id}: falta título o enunciado`);
  if (typeof e.starter !== 'string') p.push(`${e.id}: falta starter`);
  if (!e.hints?.length) p.push(`${e.id}: necesita al menos una pista`);
  if (!e.flag && !e.tests?.length) p.push(`${e.id}: necesita al menos una prueba pública`);
  if (e.flag && !/^[0-9a-f]{64}$/.test(e.flag)) p.push(`${e.id}: flag debe ser el sha-256 de la bandera`);
  e.tests?.forEach((t, i) => {
    if (typeof t.stdin !== 'string' || typeof t.stdout !== 'string') p.push(`${e.id}: prueba ${i} mal formada`);
    if (t.files && Object.values(t.files).some((f) => typeof f !== 'string')) p.push(`${e.id}: prueba ${i} con archivos mal formados`);
  });
  e.predict?.forEach((q, i) => {
    if (!(q.answer >= 0 && q.answer < q.options.length)) p.push(`${e.id}: predicción ${i} sin respuesta válida`);
    if (!q.why?.trim()) p.push(`${e.id}: predicción ${i} sin explicación`);
  });
  return p;
}
