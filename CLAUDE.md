# Reglas del proyecto cibercurso

Plataforma personal para aprender ciberseguridad desde cero, con Python en el navegador.
Hermana de Estudio-Labs (pylab), de la que copia la base educativa, y de prep-olimpiadas.

## Reglas que no se rompen

1. **Ningún archivo de más de 250 líneas.** `npm run check-lines` lo verifica (también CI).
2. **Sin servidor.** Todo el avance vive en `localStorage` (`src/state/progress.ts`) con respaldo en
   `/respaldo`. Si cambias la forma de los datos, sube `version` y migra.
3. **Nunca subir soluciones.** Las fuentes del examen (con soluciones) van en `private/` (ignorado).
   Al sitio solo llegan hashes: `node tools/build-exam.mjs MXX` genera `content/MXX-*/exam.json`.
4. **Contenido con redacción propia.** Cada módulo cita sus fuentes en `sources`. Nada copiado tal cual
   de fuentes sin licencia abierta. Ver LICENSE-CONTENT.md.
5. **Ética:** los ataques se practican solo sobre lo simulado del curso o sitios hechos para eso.
6. **Todo en español** (interfaz, contenido, commits y documentación).
7. Programar con la skill ponytail.

## Contenido

- `content/MXX-slug/module.json`, `lessons/NN-nombre.md`, `exercises/ENN.json`, `exam.json` (generado).
- Ejercicio de código: `tests` públicos. Reto de bandera: `flag` (sha-256 de `node tools/hash.mjs`) y,
  si se juega en la terminal simulada, `terminal` con sus archivos falsos.
- `recordatorios/*.md`: tarjetas con tablas y funciones ya vistas; `recordatorios/usos.json` dice en qué ejercicio, problema
  de práctica o lección sale cada una. Todo ejercicio nuevo lleva las suyas (lo exige `reminders.test.ts`).
- Todo ```python de una lección debe correr solo; si usa input(), empieza con `// entrada: v1 v2 …`.

## Comandos

- `npm run dev`: servidor local
- `npm run verify`: líneas + lint + tipos + pruebas
