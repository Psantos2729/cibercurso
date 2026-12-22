# Permisos de Linux
lección: M03-L03

| Posición | `-` | `rw-` | `r--` | `---` |
| --- | --- | --- | --- | --- |
| **De quién** | tipo (`d` = carpeta) | dueño | grupo | otros |

| Letra | Permiso | Vale |
| --- | --- | --- |
| `r` | leer | 4 |
| `w` | escribir | 2 |
| `x` | ejecutar | 1 |
| `-` | sin permiso | 0 |

Suma cada trío por separado. Ejemplo: `rwxr-----` = (4+2+1)(4)(0) = **740**.
