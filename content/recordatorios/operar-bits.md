# Operar con bits
lección: M02-L03

| Escribes | Da | Para qué |
| --- | --- | --- |
| `5 << 8` | `1280` | corre los bits 8 lugares a la izquierda (× 256) |
| `1300 >> 8` | `5` | corre 8 lugares a la derecha (// 256) |
| `1300 & 255` | `20` | se queda con los últimos 8 bits (un byte) |
| `(5 << 8) \| 20` | `1300` | junta dos partes |

Con `>>` y `& 255` se saca un byte cualquiera de un número grande.
