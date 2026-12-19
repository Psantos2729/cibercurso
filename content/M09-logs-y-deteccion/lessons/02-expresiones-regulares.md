# Expresiones regulares

Una **expresión regular** (*regex*) describe un patrón de texto. Python las usa con el módulo `re`.

## Lo básico

| Patrón | Coincide con |
| --- | --- |
| `\d` | un dígito |
| `\w` | letra, dígito o `_` |
| `\s` | un espacio |
| `.` | cualquier carácter |
| `+` | uno o más del anterior |
| `*` | cero o más |
| `{1,3}` | de 1 a 3 veces |
| `( )` | un grupo que quieres extraer |
| `[abc]` | uno de esos caracteres |

```python
import re
linea = "Failed password for root from 203.0.113.9 port 51022 ssh2"
m = re.search(r"Failed password for (\w+) from (\d+\.\d+\.\d+\.\d+)", linea)
if m:
    print("usuario:", m.group(1), "ip:", m.group(2))
```

La `r` antes de las comillas evita que Python interprete las `\`. El punto literal se escribe `\.`, porque `.` solo significa "cualquier cosa".

## findall: todas las coincidencias

```python
import re
texto = "visitas de 10.0.0.1, 192.168.1.20 y 10.0.0.1 otra vez"
ips = re.findall(r"\d{1,3}(?:\.\d{1,3}){3}", texto)
print(ips)
```

`(?: )` agrupa sin extraer: sirve para repetir `.número` tres veces.

## Con cuidado

Las regex son potentes pero fáciles de equivocar: `\d+\.\d+\.\d+\.\d+` acepta `999.1.1.1`. Para validar de verdad, extrae con regex y revisa después con código (como en M02). Y prueba tu patrón con varios ejemplos antes de confiar en él.
