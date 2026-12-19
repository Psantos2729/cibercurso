# cibercurso

Plataforma personal para aprender ciberseguridad desde cero, con Python en el navegador. Hermana de
[Estudio-Labs](https://github.com/Psantos2729/Estudio-Labs) (pylab) y de prep-olimpiadas.

- 16 módulos en 5 zonas: bases, cuentas y datos, sistemas, software y web, privacidad y respuesta.
- Lecciones con ejemplos que corren, ejercicios con pruebas, retos de bandera y una terminal simulada.
- Examen de dominio (85 %) para abrir cada módulo y repasos a los 3, 7, 21 y 60 días.
- Sin servidor: el avance vive en el navegador (`localStorage`) y se respalda en `/respaldo`.

## Comandos

- `npm run dev`: servidor local
- `npm run verify`: líneas + lint + tipos + pruebas
- `node tools/build-exam.mjs M00 …`: genera `content/MXX-*/exam.json` desde `private/exam/MXX.json`
- `node tools/hash.mjs "flag{...}"`: hash de una bandera para un ejercicio

## Licencias

El código es MIT. El contenido de `content/` es redacción propia; cada módulo cita sus fuentes y las
lecciones que adaptan material con licencia abierta llevan esa licencia. Ver [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
