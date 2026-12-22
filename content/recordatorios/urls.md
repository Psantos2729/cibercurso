# Partes de una URL
lección: M07-L02

```
https://tienda.ejemplo.com:8443/ropa/ver?talla=M&color=azul
esquema host               puerto ruta   consulta
```

```
from urllib.parse import urlparse, unquote, parse_qsl
u = urlparse("https://tienda.ejemplo.com:8443/ropa/ver?talla=M&color=azul")
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `u.scheme` | `'https'` | el esquema |
| `u.hostname` | `'tienda.ejemplo.com'` | el host |
| `u.port` | `8443` | el puerto (`None` si no lo dice) |
| `u.path` | `'/ropa/ver'` | la ruta |
| `u.query` | `'talla=M&color=azul'` | la consulta, sin decodificar |
| `unquote("a%26b")` | `'a&b'` | decodifica `%XX` (el byte en hex) |
| `parse_qsl("x=a+b&y=%21")` | `[('x', 'a b'), ('y', '!')]` | parejas ya decodificadas |

El **dueño** del host son sus dos últimas partes: aquí, `ejemplo.com`.
