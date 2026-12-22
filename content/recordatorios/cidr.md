# Tamaño de una red (CIDR)
lección: M02-L03

| CIDR | Máscara | Direcciones |
| --- | --- | --- |
| `/8` | 255.0.0.0 | 16 777 216 |
| `/16` | 255.255.0.0 | 65 536 |
| `/24` | 255.255.255.0 | 256 |
| `/28` | 255.255.255.240 | 16 |

`/n` deja `32 − n` bits para los aparatos: `2 ** (32 - n)` direcciones.
