# Control de acceso roto y CSRF

## IDOR: cambiar un número en la URL

El problema número uno del OWASP Top 10 es el **control de acceso roto**: el sitio comprueba que estás conectado, pero no que **ese recurso sea tuyo**.

```
https://notas.colegio.edu/boleta?id=1042   ← la tuya
https://notas.colegio.edu/boleta?id=1043   ← ¿la de otro alumno?
```

Si cambiando el número ves la boleta de otro, es un **IDOR** (*referencia directa insegura a un objeto*). Esconder el botón no protege: el atacante escribe la URL a mano.

```python
boletas = {1042: {"dueno": "ana", "promedio": 91}, 1043: {"dueno": "luis", "promedio": 78}}

def ver_boleta(usuario, id_boleta):
    b = boletas.get(id_boleta)
    if b is None or b["dueno"] != usuario:   # la comprobación que suele faltar
        return "403 prohibido"
    return b["promedio"]

print(ver_boleta("ana", 1042), ver_boleta("ana", 1043))
```

La regla: **en cada petición**, el servidor comprueba que quien pide tiene derecho a **ese** objeto. Y fíjate que da la misma respuesta si la boleta no existe o no es tuya: así no revela qué números existen.

## CSRF: peticiones en tu nombre

Tu navegador manda tus cookies a un sitio en cada petición, **incluso si la petición la provoca otra página**. Una página maliciosa puede tener:

```
<form action="https://banco.com/transferir" method="POST">
  <input name="a" value="atacante"><input name="monto" value="1000">
</form>
<script>document.forms[0].submit()</script>
```

Si estás conectado al banco, la transferencia sale con tu sesión. Eso es **CSRF** (*cross-site request forgery*).

## Defensas contra CSRF

1. **Token CSRF**: el sitio pone en cada formulario un valor aleatorio secreto ligado a tu sesión, y rechaza las peticiones que no lo traigan. La página del atacante no puede leerlo (misma política de origen, M10).
2. Cookies con **SameSite=Lax** o `Strict`: el navegador no las manda en peticiones que vienen de otros sitios.
3. Las acciones que cambian algo nunca van por `GET`.

Al comparar tokens se usa una comparación de **tiempo constante** (`hmac.compare_digest`), para no dar pistas por cuánto tarda la respuesta.
