# Entidades HTML
lección: M12-L02

| Carácter | Entidad |
| --- | --- |
| `&` | `&amp;` |
| `<` | `&lt;` |
| `>` | `&gt;` |
| `"` | `&quot;` |
| `'` | `&#x27;` |

También van por número: `&#82;` es el carácter 82 de la tabla ASCII, `R`.

```
import html
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `html.escape("2 < 3")` | `'2 &lt; 3'` | escapa un texto |
| `html.unescape("2 &lt; 3 &#82;")` | `'2 < 3 R'` | lo regresa a normal |
