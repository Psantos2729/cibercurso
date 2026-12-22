# Conjuntos: valores sin repetir
lección: M04-L02

| Escribes | Da | Para qué |
| --- | --- | --- |
| `len(set([5, 5, 7]))` | `2` | cuántos **distintos** hay |
| `5 in {5, 7}` | `True` | ¿está en el conjunto? |
| `sorted({9, 2, 5})` | `[2, 5, 9]` | a lista ordenada |

Para ir agregando:

```
vistos = set()
vistos.add(x)

grupos = {}                              # un conjunto por clave
grupos.setdefault(clave, set()).add(x)
```
