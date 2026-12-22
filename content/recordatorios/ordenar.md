# Ordenar
lección: M05-L02

```
pares = [("luz", 2), ("agua", 5), ("gas", 5)]
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `sorted([3, 1, 2])` | `[1, 2, 3]` | de menor a mayor |
| `sorted(pares, key=lambda p: p[1])` | `[('luz', 2), ('agua', 5), ('gas', 5)]` | según la segunda parte de cada pareja |
| `sorted(pares, key=lambda p: -p[1])` | `[('agua', 5), ('gas', 5), ('luz', 2)]` | lo mismo, de mayor a menor |
| `sorted(pares, key=lambda p: (-p[1], p[0]))` | `[('agua', 5), ('gas', 5), ('luz', 2)]` | primero por cantidad; en empate, por nombre |
| `min([4, 2, 8]), max([4, 2, 8])` | `(2, 8)` | el menor y el mayor |

Si hay empate, `sorted` deja los elementos en el orden en que llegaron.
