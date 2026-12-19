# La inyección SQL

Imagina un login que arma la consulta **pegando** lo que escribe el usuario:

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE usuarios (usuario TEXT, clave TEXT)")
db.execute("INSERT INTO usuarios VALUES ('admin', 'Zx9!muy-larga')")

def login_vulnerable(usuario, clave):
    consulta = "SELECT usuario FROM usuarios WHERE usuario = '" + usuario + "' AND clave = '" + clave + "'"
    print("consulta:", consulta)
    return db.execute(consulta).fetchone()

print(login_vulnerable("admin", "no-se"))
print(login_vulnerable("admin' --", "da igual"))
```

En el segundo intento el "usuario" es `admin' --`. La consulta queda:

```
SELECT usuario FROM usuarios WHERE usuario = 'admin' --' AND clave = 'da igual'
```

La comilla **cierra** el texto antes de tiempo y `--` convierte el resto en comentario: la condición de la clave desaparece. El atacante entra como admin sin saber la contraseña.

## Por qué pasa

El problema de fondo es **mezclar datos con código**. El programa quería que lo escrito fuera un *dato* (un nombre), pero al pegarlo en el texto de la consulta, la base de datos lo lee como *código* SQL.

## Variantes clásicas

| Entrada | Efecto |
| --- | --- |
| `' OR '1'='1` | la condición siempre es verdadera: devuelve todas las filas |
| `admin' --` | anula lo que sigue (la clave) |
| `' UNION SELECT clave FROM usuarios --` | pega los resultados de otra consulta |
| `'; DROP TABLE usuarios; --` | en bases que aceptan varias órdenes, borra la tabla |

La inyección lleva años entre los riesgos más graves del **OWASP Top 10**. Bases de datos completas de clientes se han filtrado así.

**Recuerda la ética**: practica solo en lo simulado de este curso o en laboratorios hechos para eso (como el de PortSwigger). Probar `' OR '1'='1` en el sitio de tu colegio es un delito.
