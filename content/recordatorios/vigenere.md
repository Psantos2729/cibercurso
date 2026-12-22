# Vigenère
lección: M05-L03

Cada letra de la clave es un corrimiento de César (`a` = 0, `b` = 1, …) y la clave se repite.

| Mensaje | s | o | l |
| --- | --- | --- | --- |
| clave | c | a | c |
| corrimiento | 2 | 0 | 2 |
| cifrado | u | o | n |

```
clave = "ca"
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `clave[5 % len(clave)]` | `'a'` | la letra de la clave que toca en la posición 5 |

Cifrar suma el corrimiento y descifrar lo resta.
