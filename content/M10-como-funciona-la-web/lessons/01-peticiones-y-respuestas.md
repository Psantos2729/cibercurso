# Peticiones y respuestas

La web funciona con un diálogo muy simple: el navegador manda una **petición** HTTP y el servidor contesta con una **respuesta**. Todo es texto (o lo era, antes de HTTP/2), y entenderlo es la base de la seguridad web.

## Una petición

```
POST /login HTTP/1.1
Host: notas.colegio.edu
User-Agent: Mozilla/5.0
Content-Type: application/x-www-form-urlencoded
Cookie: idioma=es

usuario=ana&clave=secreta123
```

- La primera línea: **método**, **ruta** y versión.
- Luego las **cabeceras**, `Nombre: valor`, una por línea.
- Una línea vacía y el **cuerpo** (si hay).

## Métodos

| Método | Para qué |
| --- | --- |
| `GET` | pedir algo; los datos van en la URL (`/buscar?q=gato`) |
| `POST` | enviar datos (formularios); van en el cuerpo |
| `PUT` / `DELETE` | modificar / borrar (APIs) |

Los datos de un `GET` quedan en el historial, en los registros del servidor (M09) y en los enlaces que compartes. Por eso **nunca** se manda una contraseña por `GET`.

## Una respuesta

```
HTTP/1.1 200 OK
Content-Type: text/html
Set-Cookie: sesion=8f3a1c; HttpOnly; Secure

<html>…</html>
```

Primera línea con el **código de estado** (los viste en M09), cabeceras y el contenido.

## Leer una petición con Python

```python
peticion = """GET /buscar?q=gato HTTP/1.1
Host: colegio.edu
User-Agent: Mozilla/5.0

"""
lineas = peticion.split("\n")
metodo, ruta, version = lineas[0].split()
cabeceras = {}
for linea in lineas[1:]:
    if not linea:
        break
    nombre, valor = linea.split(": ", 1)
    cabeceras[nombre] = valor
print(metodo, ruta, cabeceras["Host"])
```

Lo más importante para seguridad: **todo lo que llega en la petición lo controla quien la manda**. Ruta, cabeceras, cookies y cuerpo se pueden escribir a mano con herramientas como `curl`. El servidor nunca debe confiar en ellos sin revisar.
