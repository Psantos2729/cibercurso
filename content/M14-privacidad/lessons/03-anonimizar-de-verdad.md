# Anonimizar de verdad

Un colegio quiere publicar estadísticas de notas, o compartir datos para un estudio. ¿Basta con borrar los nombres? Casi nunca.

## Datos personales

Son los que identifican a alguien **directamente** (nombre, correo, número de documento) o **combinados** con otros (fecha de nacimiento + código postal + género). Las leyes de protección de datos piden la **minimización**: recoger solo lo necesario, guardarlo solo el tiempo necesario.

## Enmascarar y seudonimizar

- **Enmascarar**: ocultar parte del dato: `a***@colegio.edu`, `****-5678`.
- **Seudonimizar**: reemplazar el identificador por otro (`alumno_17`). Ojo: si se usa un hash simple del correo, se puede revertir probando correos (como el diccionario de M06). Se usa una clave secreta (HMAC) o una tabla guardada aparte.

```python
def enmascarar(correo):
    usuario, dominio = correo.split("@")
    return usuario[0] + "***@" + dominio

print(enmascarar("ana.lopez@colegio.edu"))
```

## Reidentificación

Investigadores han mostrado que la gran mayoría de las personas quedan identificadas solo con **fecha de nacimiento, género y código postal**. En otros casos, datos "anónimos" de búsquedas o de películas vistas se cruzaron con fuentes públicas y aparecieron nombres reales.

## k-anonimato

Una tabla es **k-anónima** si cada combinación de los datos que podrían identificar (los *cuasi-identificadores*) se repite al menos `k` veces. Así, cada persona se esconde entre al menos `k`.

```python
filas = [("5to", "F", 92), ("5to", "F", 71), ("5to", "M", 88), ("4to", "M", 80)]
grupos = {}
for grado, genero, nota in filas:
    grupos[(grado, genero)] = grupos.get((grado, genero), 0) + 1
print("k =", min(grupos.values()))   # 1: alguien es único y se le puede identificar
```

Para subir `k` se **generaliza** (edad 15 → "15–19") o se **suprimen** filas raras.

## OSINT, con ética

**OSINT** es investigar con información pública: redes sociales, registros, fotos. Los defensores lo usan para ver qué expone su organización; los atacantes, para preparar un spear phishing (M07). Que algo sea público no te da permiso para juntarlo y usarlo contra alguien: practícalo solo sobre ti mismo o con autorización.
