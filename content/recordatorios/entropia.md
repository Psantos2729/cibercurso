# Combinaciones y entropía
lección: M04-L01

| Tipo de carácter | N |
| --- | --- |
| solo dígitos | 10 |
| minúsculas | 26 |
| minúsculas y mayúsculas | 52 |
| letras y dígitos | 62 |
| todo lo imprimible del teclado | 95 |

```
import math
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `26 ** 3` | `17576` | combinaciones: `N ** largo` |
| `math.log2(8)` | `3.0` | bits que hacen falta para 8 opciones |
| `round(3 * math.log2(26), 1)` | `14.1` | entropía: `largo * math.log2(N)` |
