# Partir y unir texto
lección: M00-L03

| Escribes | Da | Para qué |
| --- | --- | --- |
| `"rojo verde azul".split()` | `['rojo', 'verde', 'azul']` | parte por espacios |
| `"7-8-9".split("-")` | `['7', '8', '9']` | parte por el separador que digas |
| `"nota: a: b".split(": ", 1)` | `['nota', 'a: b']` | parte solo la **primera** vez |
| `"-".join(["7", "8", "9"])` | `'7-8-9'` | une una lista de textos |
| `"  hola ".strip()` | `'hola'` | quita espacios de las orillas |
| `"casa".replace("a", "o")` | `'coso'` | cambia todas las apariciones |
