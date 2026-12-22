# De letra a número y de número a letra
lección: M01-L02

| Escribes | Da | Para qué |
| --- | --- | --- |
| `ord("R")` | `82` | el número de un carácter |
| `chr(82)` | `'R'` | el carácter de un número |
| `chr(ord("R") + 1)` | `'S'` | la letra que sigue |
| `chr(int("52", 16))` | `'R'` | de un byte en hex a su carácter |
| `format(ord("R"), "02x")` | `'52'` | de un carácter a su byte en hex |
