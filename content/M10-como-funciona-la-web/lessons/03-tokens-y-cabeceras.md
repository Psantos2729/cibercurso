# Tokens y cabeceras de seguridad

## Tokens JWT

Muchos sitios modernos, en vez de guardar la sesión en el servidor, le dan al navegador un **token** que lleva los datos adentro. El formato más común es **JWT**: tres partes en Base64 (variante URL) separadas por puntos:

```
cabecera.datos.firma
```

```python
import base64, json
token = "eyJhbGciOiJIUzI1NiJ9.eyJ1c3VhcmlvIjoiYW5hIiwicm9sIjoiYWx1bW5vIn0.firma"
datos = token.split(".")[1]
datos += "=" * (-len(datos) % 4)   # Base64 necesita largo múltiplo de 4
print(json.loads(base64.urlsafe_b64decode(datos)))
```

Lección clave: **los datos de un JWT no están cifrados, solo codificados**. Cualquiera los lee. Lo que impide cambiarlos es la **firma**: si cambias `"rol": "alumno"` por `"admin"`, la firma ya no coincide… siempre que el servidor la **verifique**. Hubo sistemas reales que aceptaban tokens con `"alg": "none"` (sin firma) y cualquiera se volvía administrador.

## Cabeceras de seguridad

El servidor puede pedirle al navegador que active protecciones con cabeceras en la respuesta:

| Cabecera | Qué hace |
| --- | --- |
| `Strict-Transport-Security` | obliga a usar HTTPS siempre (HSTS) |
| `Content-Security-Policy` | dice de dónde se pueden cargar scripts: frena XSS |
| `X-Content-Type-Options: nosniff` | el navegador no "adivina" tipos de archivo |
| `X-Frame-Options` / `frame-ancestors` | impide meter el sitio en un iframe ajeno (clickjacking) |
| `Referrer-Policy` | controla qué URL se filtra a otros sitios |

Y algunas que **conviene quitar**, porque regalan información al atacante: `Server: Apache/2.4.29` o `X-Powered-By: PHP/5.6` dicen exactamente qué versión vulnerable buscar (recuerda M08).

## La misma política de origen

El navegador aísla los sitios entre sí: una página de `malo.com` no puede leer lo que devuelve `notas.colegio.edu`, aunque estés conectado. El **origen** es esquema + host + puerto. Casi toda la seguridad del navegador se apoya en esta regla, y muchos ataques web consisten en encontrar la forma de saltársela.
