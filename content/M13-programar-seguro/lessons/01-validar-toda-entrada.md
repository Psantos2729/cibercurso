# Validar toda entrada

Casi todas las vulnerabilidades que viste (inyección SQL, de comandos, XSS) tienen la misma raíz: el programa **confió** en algo que venía de afuera. La primera regla de la programación segura:

> Toda entrada es sospechosa hasta que la validas.

"Entrada" no es solo lo que se escribe en un formulario: también URLs, cabeceras, cookies, archivos subidos, respuestas de otros servicios y variables de entorno.

## Lista blanca, no lista negra

- **Lista negra**: rechazar lo que se sabe malo (`<script>`, `'`, `--`). Siempre falta algo.
- **Lista blanca**: aceptar **solo** lo que se sabe bueno. Lo demás se rechaza.

```python
import re
def usuario_valido(u):
    # de 3 a 16 caracteres: letras minúsculas, dígitos o _
    return re.fullmatch(r"[a-z0-9_]{3,16}", u) is not None

for u in ["ana_2026", "a", "admin' --", "Ana"]:
    print(u, usuario_valido(u))
```

`fullmatch` exige que **toda** la cadena cumpla el patrón; `search` aceptaría `"x'; DROP--ana"` porque contiene algo válido.

## Validar tipo, rango y largo

```python
def edad_valida(texto):
    if not texto.isdigit():
        return False
    return 5 <= int(texto) <= 120

print(edad_valida("17"), edad_valida("-3"), edad_valida("9999"), edad_valida("diez"))
```

Validar el **largo** también importa: un campo "nombre" que acepta un millón de caracteres puede tumbar el servidor.

## Dónde validar

La validación en el navegador (JavaScript, `required`, `maxlength`) es solo comodidad para el usuario: el atacante la salta mandando la petición a mano. La validación que protege es la del **servidor**. Y además de validar al recibir, se **escapa al usar** (parámetros en SQL, escape en HTML): son dos capas distintas.
