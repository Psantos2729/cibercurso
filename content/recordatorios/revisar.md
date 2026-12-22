# Preguntarle algo a un texto
lección: M00-L03

| Escribes | Da | Para qué |
| --- | --- | --- |
| `"42".isdigit()` | `True` | ¿son solo dígitos? |
| `"b".isalpha()` | `True` | ¿son solo letras? |
| `"b!".isalnum()` | `False` | ¿son solo letras y dígitos? |
| `"b".islower(), "b".isupper()` | `(True, False)` | ¿minúscula?, ¿mayúscula? |
| `"Hola".lower()` | `'hola'` | pasa a minúsculas (para comparar sin distinguir) |
| `"red" in "pared"` | `True` | ¿aparece adentro? |
| `"foto.png".startswith("foto")` | `True` | ¿empieza así? |
| `"foto.png".endswith(".png")` | `True` | ¿termina así? |
| `any(c.isupper() for c in "gaTo")` | `True` | ¿**algún** carácter cumple? |
| `all(c.isupper() for c in "gaTo")` | `False` | ¿cumplen **todos**? |
