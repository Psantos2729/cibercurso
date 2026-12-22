# Texto y bytes
lección: M01-L02

| Escribes | Da | Para qué |
| --- | --- | --- |
| `"Sol".encode()` | `b'Sol'` | de texto a bytes |
| `b"Sol".decode()` | `'Sol'` | de bytes a texto |
| `list(b"Sol")` | `[83, 111, 108]` | los números que hay adentro |
| `bytes([83, 111, 108])` | `b'Sol'` | de números a bytes |
| `b"Sol".hex()` | `'536f6c'` | de bytes a hex |
| `bytes.fromhex("536f6c")` | `b'Sol'` | de hex a bytes |
