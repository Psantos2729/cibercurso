# Posición de cada letra
lección: M05-L01

|  | a | b | c | d | e | f | g | h | i | j | k | l | m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Posición** | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |

|  | n | o | p | q | r | s | t | u | v | w | x | y | z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Posición** | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

| Escribes | Da | Para qué |
| --- | --- | --- |
| `ord("f") - 97` | `5` | posición de una minúscula (`a` = 97) |
| `ord("F") - 65` | `5` | posición de una mayúscula (`A` = 65) |
| `chr(5 + 97)` | `'f'` | de posición a letra |
| `(24 + 5) % 26` | `3` | `% 26` da la vuelta después de la `z` |
| `(2 - 5) % 26` | `23` | también da la vuelta hacia atrás |
