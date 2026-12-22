# Leer un token JWT
lección: M10-L03

Son tres partes separadas por puntos: `cabecera.datos.firma`. Las dos primeras son JSON en Base64 para URL, sin los `=` del final.

```
import base64, json
parte = "eyJ4IjoxMH0"
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `"=" * (-len(parte) % 4)` | `'='` | los `=` que le faltan |
| `base64.urlsafe_b64decode(parte + "=" * (-len(parte) % 4))` | `b'{"x":10}'` | de Base64 para URL a bytes |
| `json.loads('{"x": 10}')` | `{'x': 10}` | de texto JSON a diccionario |
| `json.dumps({"x": 10})` | `'{"x": 10}'` | de diccionario a texto JSON |
