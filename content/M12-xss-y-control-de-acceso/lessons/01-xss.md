# XSS: código en la página de otro

Una página web es **HTML** (la estructura) y **JavaScript** (el comportamiento). Si un sitio mete en su HTML algo que escribió un usuario, sin revisarlo, ese usuario puede meter su propio JavaScript. Eso es **XSS** (*cross-site scripting*): la misma idea de la inyección SQL, ahora en el navegador.

## Un ejemplo

Un buscador muestra "Resultados para: …" pegando lo que buscaste:

```python
def pagina(busqueda):
    return "<p>Resultados para: " + busqueda + "</p>"

print(pagina("gatos"))
print(pagina("<script>robar(document.cookie)</script>"))
```

El segundo HTML tiene un `<script>` que el navegador **ejecuta**, con todos los permisos del sitio: puede leer la cookie de sesión (si no es `HttpOnly`, M10), cambiar la página o hacer peticiones en tu nombre.

## Tipos

| Tipo | Dónde vive el script |
| --- | --- |
| **Reflejado** | en la URL; el atacante te manda un enlace con el script y el sitio lo "refleja" en la respuesta |
| **Almacenado** | guardado en el sitio (un comentario, un perfil); afecta a **todos** los que lo ven |
| **Basado en DOM** | el JavaScript del propio sitio mete el texto en la página sin cuidado |

El almacenado es el más peligroso: un solo comentario envenenado ataca a cada visitante.

## No solo `<script>`

Los filtros ingenuos que buscan `<script>` fallan, porque hay muchas otras formas:

```
<img src=x onerror="alert(1)">
<a href="javascript:alert(1)">clic</a>
<svg onload="alert(1)">
```

Cualquier atributo `on…` ejecuta código, y `javascript:` en un enlace también. Por eso la defensa no es una lista negra de palabras, sino **escapar**.
