# Diccionarios: buscar y contar
lección: M00-L03

```
precio = {"pan": 3, "leche": 9}
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `precio["pan"]` | `3` | el valor de una clave (error si no existe) |
| `precio.get("sal", 0)` | `0` | el valor, o lo que digas si no existe |
| `"sal" in precio` | `False` | ¿existe la clave? |
| `list(precio.items())` | `[('pan', 3), ('leche', 9)]` | todas las parejas, en el orden en que entraron |

Para **contar** cuántas veces aparece cada cosa:

```
conteo = {}
for x in lista:
    conteo[x] = conteo.get(x, 0) + 1
```
