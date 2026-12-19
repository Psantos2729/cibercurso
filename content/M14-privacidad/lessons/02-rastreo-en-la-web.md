# Cómo te rastrean en la web

## Cookies de terceros

Cuando entras a `noticias.com`, la página carga también cosas de otros dominios: anuncios, botones de "me gusta", estadísticas. Cada uno de esos **terceros** puede poner su propia cookie. Si el mismo tercero está en miles de sitios, ve tu recorrido por todos ellos y arma un perfil: intereses, horarios, ubicación aproximada.

```python
pagina = "noticias.com"
peticiones = ["noticias.com/inicio", "cdn.noticias.com/estilo.css", "anuncios-x.net/pixel.gif",
              "estadisticas-y.com/t.js", "noticias.com/foto.jpg"]
terceros = {p.split("/")[0] for p in peticiones if not p.split("/")[0].endswith(pagina)}
print("terceros:", sorted(terceros))
```

Muchos navegadores ya bloquean las cookies de terceros, así que los rastreadores buscan otras vías.

## Huella digital del navegador

Sin cookies, un sitio puede reconocerte por la **combinación** de detalles de tu navegador: tamaño de pantalla, idioma, zona horaria, fuentes instaladas, tarjeta gráfica… Cada dato es común, pero juntos pueden ser únicos.

La idea se mide en bits, como la entropía de las contraseñas (M04): si una característica la comparte 1 de cada 8 personas, aporta 3 bits. Unos 33 bits bastan para distinguir a cada persona del planeta.

```python
import math
fracciones = {"idioma es-GT": 1 / 50, "zona horaria GMT-6": 1 / 20, "pantalla 1366x768": 1 / 10}
bits = sum(-math.log2(f) for f in fracciones.values())
print(round(bits, 1), "bits")
```

(Sumar así supone que las características son independientes; en la realidad no siempre lo son.)

## Defensas razonables

- Un navegador que bloquee rastreadores y cookies de terceros.
- Revisar los permisos de las apps (ubicación, contactos, micrófono).
- Una **VPN** oculta tu IP al sitio y al wifi público, pero el proveedor de la VPN pasa a ver tu tráfico: es mover la confianza, no eliminarla.
- **Tor** dificulta mucho saber quién visita qué, a costa de velocidad.
