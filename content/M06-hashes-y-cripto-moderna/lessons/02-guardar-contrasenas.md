# Guardar contraseñas bien

Un sitio **nunca** debería guardar tu contraseña tal cual. Si le roban la base de datos, el atacante tendría todo. Lo correcto es guardar un **hash**, y al entrar comparar el hash de lo que escribes con el guardado.

## Por qué SHA-256 solo no basta

1. **Es rápido**: una tarjeta gráfica prueba miles de millones por segundo. Con un diccionario, las contraseñas comunes caen en minutos.
2. **Mismas contraseñas, mismos hashes**: si 500 usuarios usan `123456`, los 500 hashes son iguales y se rompen de una vez. Además existen tablas precalculadas (*rainbow tables*) con los hashes de millones de contraseñas.

```python
import hashlib
filtrados = {hashlib.sha256(p.encode()).hexdigest(): p for p in ["123456", "qwerty", "dragon"]}
robado = hashlib.sha256(b"qwerty").hexdigest()
print("encontrada:", filtrados.get(robado, "no"))
```

## La sal

La **sal** es un valor aleatorio distinto para cada usuario, que se mezcla con la contraseña antes del hash y se guarda junto a él (no es secreta). Así:

- dos usuarios con `123456` tienen hashes distintos,
- las tablas precalculadas no sirven: habría que rehacerlas para cada sal.

## Hashes lentos a propósito

Para contraseñas se usan funciones **lentas y ajustables**: PBKDF2, bcrypt, scrypt, Argon2. Repiten el trabajo miles de veces. Para ti, entrar tarda una fracción de segundo; para el atacante, cada intento cuesta lo mismo, y millones de intentos se vuelven carísimos.

La idea de fondo cabe en pocas líneas: mezclar la sal y repetir el hash muchas veces (las funciones reales lo hacen de forma más cuidadosa, pero el principio es este):

```python
import hashlib, os

def estirar(clave, sal, vueltas):
    h = sal + clave.encode()
    for _ in range(vueltas):
        h = hashlib.sha256(h).digest()
    return h.hex()

sal = os.urandom(16)
guardado = estirar("mi frase larga", sal, 50_000)
print(sal.hex(), guardado[:16], "...")
# Al entrar: recalcular con la MISMA sal y comparar.
print(estirar("mi frase larga", sal, 50_000) == guardado)
```

OWASP recomienda hoy Argon2id, o PBKDF2-SHA256 con cientos de miles de iteraciones. La idea es siempre la misma: **sal única + función lenta**.
