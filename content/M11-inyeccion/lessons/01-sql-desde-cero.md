# SQL desde cero

Casi toda aplicación guarda sus datos en una **base de datos**, y la mayoría habla **SQL**. Para entender la inyección hay que leer un poco de SQL primero. Python trae **sqlite3**, una base de datos completa que cabe en memoria.

## Tablas

Una tabla es como una hoja de cálculo: columnas con nombre y filas con datos.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE alumnos (nombre TEXT, grado INTEGER, nota INTEGER)")
db.execute("INSERT INTO alumnos VALUES ('ana', 5, 92)")
db.execute("INSERT INTO alumnos VALUES ('luis', 5, 71)")
db.execute("INSERT INTO alumnos VALUES ('mia', 4, 88)")
for fila in db.execute("SELECT * FROM alumnos"):
    print(fila)
```

## SELECT

| Consulta | Qué devuelve |
| --- | --- |
| `SELECT * FROM alumnos` | todas las filas y columnas |
| `SELECT nombre FROM alumnos` | solo los nombres |
| `SELECT * FROM alumnos WHERE grado = 5` | las filas que cumplen la condición |
| `... WHERE nota > 80 AND grado = 5` | ambas condiciones |
| `... WHERE grado = 5 OR nombre = 'mia'` | cualquiera de las dos |
| `... ORDER BY nota DESC` | ordenadas de mayor a menor |

Los textos van entre **comillas simples** `'ana'`; los números, sin comillas. `--` empieza un comentario: lo que sigue en la línea se ignora.

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE alumnos (nombre TEXT, grado INTEGER, nota INTEGER)")
db.executemany("INSERT INTO alumnos VALUES (?, ?, ?)", [("ana", 5, 92), ("luis", 5, 71), ("mia", 4, 88)])
consulta = "SELECT nombre, nota FROM alumnos WHERE grado = 5 ORDER BY nota DESC"
print(db.execute(consulta).fetchall())
```

`fetchall()` devuelve una lista de tuplas; `fetchone()`, solo la primera (o `None`).

Fíjate en los `?` del `executemany`: son **parámetros**. Guárdalos en la memoria, porque son la defensa de todo este módulo.
