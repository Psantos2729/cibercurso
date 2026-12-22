# Comparar secretos
lección: M12-L03

```
import hmac
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `hmac.compare_digest("llave", "llave")` | `True` | compara dos textos secretos (de caracteres ASCII) |
| `hmac.compare_digest("llave", "llavx")` | `False` | tarda lo mismo aunque falle: no da pistas |
