# Base64 y firmas de archivo

## Codificar no es cifrar

**Base64** convierte bytes cualesquiera en texto seguro (solo letras, dígitos, `+`, `/` y `=`). Sirve para meter una imagen en un correo o en una página web. Pero **cualquiera lo revierte**: no tiene clave. Si alguien "protege" una contraseña con Base64, la contraseña está a la vista.

```python
import base64
c = base64.b64encode("clave123".encode()).decode()
print(c)                              # Y2xhdmUxMjM=
print(base64.b64decode(c).decode())  # clave123
```

Pistas para reconocer Base64: largo múltiplo de 4, termina a veces en `=` o `==`, mezcla mayúsculas, minúsculas y dígitos.

## Cómo funciona

Base64 toma los bytes de **3 en 3** (24 bits) y los parte en **4 grupos de 6 bits**. Cada grupo (0–63) se cambia por un carácter de la tabla `A–Z a–z 0–9 + /`. Si al final sobran bytes, rellena con `=`. Por eso el texto crece un tercio.

## Firmas de archivo

La extensión (`.jpg`, `.pdf`) es solo parte del nombre: cualquiera la cambia. Lo que delata el tipo real son los **primeros bytes**, la *firma* o *magic number*:

| Tipo | Primeros bytes (hex) | Como texto |
| --- | --- | --- |
| PNG | `89 50 4e 47` | `.PNG` |
| PDF | `25 50 44 46` | `%PDF` |
| ZIP (y .docx) | `50 4b 03 04` | `PK..` |
| JPEG | `ff d8 ff` | |
| Ejecutable de Windows | `4d 5a` | `MZ` |

```python
def tipo(cabecera_hex):
    firmas = {"89504e47": "png", "25504446": "pdf", "504b0304": "zip", "ffd8ff": "jpg", "4d5a": "exe"}
    for firma, nombre in firmas.items():
        if cabecera_hex.startswith(firma):
            return nombre
    return "desconocido"

print(tipo("4d5a9000"))  # exe, aunque se llame tarea.pdf
```

Un "PDF" que empieza con `MZ` es un programa disfrazado: una técnica clásica de malware. Los analistas forenses revisan la firma antes que nada.
