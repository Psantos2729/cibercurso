# Base64
lección: M01-L03

| Valor | 0–25 | 26–51 | 52–61 | 62 | 63 |
| --- | --- | --- | --- | --- | --- |
| **Carácter** | `A`–`Z` | `a`–`z` | `0`–`9` | `+` | `/` |

Se reconoce por mezclar mayúsculas, minúsculas y dígitos, tener largo múltiplo de 4 y terminar a veces en `=`. No tiene clave. (Hay parientes, como Base32, que solo usa `A`–`Z` y `2`–`7`.)

```
import base64
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `base64.b64encode(b"Sol")` | `b'U29s'` | de bytes a Base64 |
| `base64.b64decode("U29s")` | `b'Sol'` | de Base64 a bytes |
| `base64.b64decode("U29s").decode()` | `'Sol'` | de Base64 a texto |
