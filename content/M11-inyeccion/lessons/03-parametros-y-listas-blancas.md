# Cerrar la puerta: parámetros y listas blancas

## Consultas con parámetros

La solución no es "quitar las comillas peligrosas" (siempre hay otra forma de colarse). La solución es **no mezclar**: escribir la consulta con huecos `?` y pasar los datos por separado. La base de datos sabe que lo que va en un hueco es **siempre un dato**, nunca código.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE usuarios (usuario TEXT, clave TEXT)")
db.execute("INSERT INTO usuarios VALUES ('admin', 'Zx9!muy-larga')")

def login_seguro(usuario, clave):
    return db.execute("SELECT usuario FROM usuarios WHERE usuario = ? AND clave = ?", (usuario, clave)).fetchone()

print(login_seguro("admin' --", "da igual"))   # None: busca un usuario llamado literalmente así
print(login_seguro("admin", "Zx9!muy-larga"))
```

Fíjate en la tupla `(usuario, clave)`: con un solo dato se escribe `(dato,)`, con la coma.

(Y en la vida real la clave no se guarda así: se guarda su hash con sal, como en M06.)

## Lo que no se puede parametrizar

Los `?` sirven para **valores**, no para nombres de columnas o tablas. Si el usuario elige por qué columna ordenar, usa una **lista blanca**: solo aceptas opciones que tú conoces.

```python
permitidas = {"nombre", "nota", "grado"}
orden = "nota"   # lo que eligió el usuario
if orden not in permitidas:
    orden = "nombre"
print("SELECT * FROM alumnos ORDER BY " + orden)
```

## Inyección de comandos

El mismo error aparece al armar comandos del sistema pegando texto: si un sitio corre `"ping " + ip` y el usuario escribe `8.8.8.8; cat /etc/passwd`, el `;` agrega un segundo comando. La defensa es la misma idea: no pasar por una terminal, entregar los argumentos como lista (`subprocess.run(["ping", ip])`) y validar la entrada con una lista blanca o un formato estricto (como el validador de IP de M02).

## La regla general

> Todo lo que viene de afuera es un dato. Nunca dejes que se convierta en código.

Vale para SQL, comandos, HTML (M12) y cualquier lenguaje que un programa arme con texto.
