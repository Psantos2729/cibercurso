# SQL
lección: M11-L01

| Consulta | Qué devuelve |
| --- | --- |
| `SELECT titulo FROM libros` | una columna de todas las filas |
| `… WHERE anio = 1999 AND paginas > 80` | las filas que cumplen las dos condiciones |
| `… WHERE a OR b` | las que cumplen alguna |
| `… ORDER BY anio DESC` | de mayor a menor (sin `DESC`, de menor a mayor) |
| `-- texto` | comentario: ignora el resto de la línea |

| En Python | Qué hace |
| --- | --- |
| `db.execute("… WHERE anio = ?", (1999,))` | consulta **con parámetros**: un `?` por valor |
| `.fetchall()` | lista de filas (vacía si no hay) |
| `.fetchone()` | la primera fila, o `None` |
| `for fila in db.execute(…):` | recorre las filas; cada una es una tupla |
