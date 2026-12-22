# Expresiones regulares
lección: M09-L02

| Patrón | Coincide con |
| --- | --- |
| `\d` | un dígito |
| `\w` | letra, dígito o `_` |
| `\s` / `\S` | un espacio / cualquier cosa que **no** sea espacio |
| `.` | cualquier carácter (`\.` es un punto de verdad) |
| `+` / `*` | uno o más / cero o más del anterior |
| `{2,4}` | de 2 a 4 veces |
| `[abc]` / `[a-z]` | uno de esos / uno de ese rango |
| `( )` | un grupo que quieres extraer |
| `^` / `\b` | inicio del texto / borde de una palabra |

```
import re
m = re.search(r"mesa (\d+) de (\S+)", "la mesa 12 de luis")
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `m.group(1), m.group(2)` | `('12', 'luis')` | lo que capturó cada `( )` |
| `re.findall(r"\d+", "7 y 12")` | `['7', '12']` | todas las coincidencias |
| `re.fullmatch(r"\d+", "12a")` | `None` | exige que cumpla el texto **completo**; `None` si no |

`re.search` también da `None` si no encuentra nada: revisa `if m:` antes de usar `m.group`.
