# Comparar versiones
lección: M08-L02

| Escribes | Da | Para qué |
| --- | --- | --- |
| `"3.10" < "3.9"` | `True` | como texto compara letra por letra: engaña |
| `(3, 10) < (3, 9)` | `False` | como tupla de números compara bien |
| `tuple(int(x) for x in "3.10".split("."))` | `(3, 10)` | de texto a tupla de números |
