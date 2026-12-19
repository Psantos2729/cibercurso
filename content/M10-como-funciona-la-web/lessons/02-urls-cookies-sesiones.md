# URLs, cookies y sesiones

## Anatomía de una URL

```
https://notas.colegio.edu:443/alumno/perfil?id=42&tab=notas#arriba
└─┬─┘   └───────┬────────┘└┬┘└─────┬──────┘└──────┬──────┘└──┬─┘
esquema       host       puerto   ruta        consulta    fragmento
```

Algunos caracteres tienen significado especial (`?`, `&`, `=`, `#`, espacio), así que dentro de un valor se **codifican** con `%` y su código hex: el espacio es `%20` (o `+` en formularios), `&` es `%26`.

```python
from urllib.parse import quote, unquote, parse_qs
print(quote("hola mundo & más"))
print(unquote("CTF%7Bhola%7D"))
print(parse_qs("id=42&tab=notas&tab=fotos"))
```

Los atacantes codifican para esquivar filtros: un filtro que busca `<script>` quizá no reconoce `%3Cscript%3E`. Siempre **decodifica antes de revisar**.

## Cookies

HTTP no recuerda nada entre peticiones. Para que el sitio sepa que sigues siendo tú, al entrar te da una **cookie**: un dato que el navegador devuelve en cada petición siguiente.

Lo normal es que la cookie tenga un **identificador de sesión** largo y aleatorio. El servidor guarda "la sesión 8f3a1c… es de ana". Quien robe esa cookie **es ana** para el sitio, sin necesitar su contraseña: eso se llama secuestro de sesión.

## Las banderas de una cookie

```
Set-Cookie: sesion=8f3a1c9e...; HttpOnly; Secure; SameSite=Lax; Max-Age=3600
```

| Bandera | Protege de |
| --- | --- |
| `HttpOnly` | que JavaScript la lea (frena el robo por XSS, M12) |
| `Secure` | que viaje por HTTP sin cifrar |
| `SameSite` | que otros sitios la manden en tu nombre (CSRF) |
| `Max-Age` | sesiones eternas |

Una cookie de sesión sin `HttpOnly` y `Secure` es un regalo para el atacante.
