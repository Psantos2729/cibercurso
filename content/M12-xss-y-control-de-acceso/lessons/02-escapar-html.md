# Escapar HTML

**Escapar** es reemplazar los caracteres que tienen significado en HTML por su forma "inofensiva", una *entidad*. Así el navegador los **muestra** en vez de interpretarlos:

| Carácter | Entidad |
| --- | --- |
| `&` | `&amp;` |
| `<` | `&lt;` |
| `>` | `&gt;` |
| `"` | `&quot;` |
| `'` | `&#x27;` |

El `&` va **primero**: si no, escaparías dos veces los `&` de las entidades que acabas de crear.

```python
def escapar(texto):
    return (texto.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                 .replace('"', "&quot;").replace("'", "&#x27;"))

print(escapar("<script>alert('hola')</script>"))
```

Python ya lo trae hecho:

```python
import html
print(html.escape('<img src=x onerror="alert(1)">'))
print(html.unescape("&lt;b&gt;negrita&lt;/b&gt;"))
```

## Las capas de defensa contra XSS

1. **Escapar al mostrar**, según el lugar: dentro de HTML, de un atributo o de JavaScript las reglas cambian. Los frameworks modernos (React, por ejemplo, el que usa este curso) escapan solos todo lo que pones entre llaves.
2. **No usar las salidas peligrosas** sin necesidad: en React, `dangerouslySetInnerHTML`; en JavaScript puro, `innerHTML`. Usa `textContent`.
3. **Content-Security-Policy** (M10): aunque se cuele un script, el navegador se niega a ejecutarlo si no viene de un origen permitido.
4. Cookies **HttpOnly**: aunque haya XSS, la cookie de sesión no se puede leer.

Si un sitio necesita permitir *algo* de formato (negritas, enlaces), se usa una librería de **sanitización** con lista blanca de etiquetas, nunca un filtro casero.
