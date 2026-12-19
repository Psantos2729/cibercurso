# Secretos, dependencias y azar

## Secretos fuera del código

Contraseñas de bases de datos, claves de API, tokens: **nunca** en el código. El código se comparte, se sube a GitHub, se copia. Hay bots que revisan cada repositorio público en busca de claves, y las usan en minutos.

```python
codigo = """
DB_HOST = "10.0.0.5"
API_KEY = "sk_live_9f8a7b6c5d4e"
password = "Zx9!muy-larga"
nombre = "ana"
"""
import re
for n, linea in enumerate(codigo.splitlines(), 1):
    if re.search(r"(password|secret|api_key|token)\s*=", linea, re.IGNORECASE):
        print("línea", n, "parece un secreto")
```

Lo correcto es leerlos de **variables de entorno** o de un gestor de secretos, y nunca subir archivos como `.env` (agrégalos a `.gitignore`).

Y ojo: borrar el secreto en un commit nuevo **no basta**. Git guarda la historia; el secreto sigue en los commits viejos. Si se filtró, hay que **cambiarlo** (rotarlo).

## Dependencias: la cadena de suministro

Un proyecto moderno usa cientos de librerías de otros. Cada una es código que corre con tus permisos. Riesgos:

- **Vulnerabilidades conocidas** en versiones viejas (como en M08): hay que actualizarlas.
- **Typosquatting** de paquetes: `reqeusts` en lugar de `requests` (lo viste con dominios en M07).
- **Paquetes secuestrados**: alguien toma el control de una librería popular y publica una versión maliciosa.

Defensas: fijar versiones exactas, revisar avisos de seguridad (`npm audit`, `pip-audit`), no instalar lo que no necesitas. Este curso, por ejemplo, fija las versiones en `package-lock.json`.

## Azar seguro

`random` sirve para juegos y simulaciones, pero es **predecible**: con suficientes salidas se adivina lo que sigue. Para tokens, contraseñas y claves se usa `secrets`:

```python
import secrets
print(secrets.token_hex(16))      # token para un enlace de recuperación
print(secrets.randbelow(10**6))   # código de 6 dígitos
```

Y para comparar secretos, `hmac.compare_digest` (M12), que tarda lo mismo acierte o no.
