# Gestores y verificación en dos pasos

## Gestores de contraseñas

Un **gestor** (Bitwarden, KeePassXC, el del navegador) genera y guarda una contraseña larga y distinta para cada sitio. Tú solo recuerdas **una** contraseña maestra, que sí debe ser una buena frase. Además, el gestor rellena la contraseña solo en el dominio correcto: si un sitio falso imita a tu banco, no la ofrece. Eso también protege contra el phishing.

Python genera contraseñas aleatorias seguras con `secrets` (nunca con `random`, que es predecible):

```python
import secrets, string
simbolos = string.ascii_letters + string.digits
clave = "".join(secrets.choice(simbolos) for _ in range(16))
print(len(clave), "caracteres")
```

## Verificación en dos pasos (MFA)

Autenticarse es demostrar quién eres con algo que:

1. **sabes** (una contraseña),
2. **tienes** (tu teléfono, una llave USB de seguridad),
3. **eres** (huella, cara).

**MFA** combina dos o más. Aunque roben tu contraseña, sin tu teléfono no entran.

| Método | Qué tan bueno |
| --- | --- |
| SMS | mejor que nada, pero se puede robar el número (SIM swapping) |
| app de códigos (TOTP) | bueno |
| llave física / passkey | el mejor: resistente al phishing |

## Cómo funcionan los códigos de 6 dígitos

La app y el servidor comparten un **secreto** el día que escaneas el código QR. Cada 30 segundos ambos calculan un número a partir del secreto y la hora. Como los dos tienen el mismo reloj y el mismo secreto, sacan el mismo código sin hablarse.

```python
import hmac, hashlib, struct
def codigo(secreto, ventana):
    h = hmac.new(secreto, struct.pack(">Q", ventana), hashlib.sha1).digest()
    i = h[-1] & 15
    numero = struct.unpack(">I", h[i:i + 4])[0] & 0x7FFFFFFF
    return str(numero % 1_000_000).zfill(6)
print(codigo(b"secreto-compartido", 12345))
```

Esa es, simplificada, la receta TOTP (RFC 6238). La ventana real es `int(time.time() // 30)`.
