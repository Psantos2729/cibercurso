# XOR
lección: M05-L03

| a | b | a ^ b |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

| Escribes | Da | Para qué |
| --- | --- | --- |
| `12 ^ 10` | `6` | XOR de dos números |
| `6 ^ 10` | `12` | con la misma clave, regresa al original |
| `bytes(b ^ 7 for b in b"Sol")` | `b'Thk'` | XOR de cada byte con la misma clave |

También sirve para despejar: si `c = m ^ k`, entonces `k = c ^ m`.
