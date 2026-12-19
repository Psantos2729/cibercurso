# Rutas y errores

## Recorrido de rutas (*path traversal*)

Un sitio sirve archivos así: `/descargar?archivo=tarea1.pdf`, y el programa abre `"/srv/archivos/" + archivo`. ¿Qué pasa con `archivo=../../etc/passwd`?

```python
import posixpath
base = "/srv/archivos"
pedido = "../../etc/passwd"
ruta = posixpath.normpath(posixpath.join(base, pedido))
print(ruta)                        # /etc/passwd: se salió de la carpeta
print(ruta.startswith(base + "/")) # False → rechazar
```

Los `..` (M03) suben de carpeta y el atacante lee cualquier archivo del servidor. La defensa:

1. **Normalizar** la ruta (resolver `.` y `..`).
2. Comprobar que el resultado sigue **dentro** de la carpeta permitida.
3. Mejor aún: no usar nombres que manda el usuario; usar un id y buscar el archivo en una tabla.

Cuidado con comprobar `startswith(base)` sin la barra final: `/srv/archivos_secretos` empieza con `/srv/archivos`.

## Errores que no hablan de más

Un error mal manejado le regala información al atacante:

```
Traceback (most recent call last):
  File "/srv/app/login.py", line 42, in login
sqlite3.OperationalError: near "admin": syntax error
```

Eso revela la ruta del programa, el lenguaje, la base de datos… y confirma que hay una inyección SQL. Lo correcto: al usuario, un mensaje genérico; el detalle, al **registro** (M09).

```python
def dividir(a, b):
    try:
        return str(int(a) / int(b))
    except (ValueError, ZeroDivisionError) as e:
        print("[registro interno]", type(e).__name__)  # para el equipo
        return "No se pudo calcular."                   # para el usuario

print(dividir("10", "0"))
```

Otro ejemplo: un login que responde "usuario no existe" vs. "contraseña incorrecta" le permite al atacante averiguar qué usuarios existen. Responde siempre "usuario o contraseña incorrectos".
