# Cortar una cadena
lección: M00-L03

```
s = "seguro"
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `s[0]` | `'s'` | el primero (se cuenta desde 0) |
| `s[-1]` | `'o'` | el último |
| `s[1:3]` | `'eg'` | desde la posición 1 hasta **antes** de la 3 |
| `s[-4:]` | `'guro'` | los últimos 4 |
| `s[::-1]` | `'oruges'` | al revés |
| `len(s)` | `6` | el largo |
| `list(range(0, 6, 2))` | `[0, 2, 4]` | posiciones de 2 en 2 |
| `[s[i:i + 2] for i in range(0, len(s), 2)]` | `['se', 'gu', 'ro']` | trozos de 2 en 2 |
