# RSA
lección: M06-L03

| Pieza | Cómo se calcula |
| --- | --- |
| `n` | `p * q` |
| `phi` | `(p - 1) * (q - 1)` |
| `d` (privada) | `pow(e, -1, phi)` |
| cifrar | `pow(m, e, n)` |
| descifrar | `pow(c, d, n)` |

`pow(a, b, n)` es `a ** b % n`, pero rápido. Un número es divisor de otro si `n % p == 0`.
