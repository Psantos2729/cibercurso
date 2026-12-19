# Texto: ASCII y UTF-8

Una letra no es más que un número con un acuerdo encima. El acuerdo más antiguo es **ASCII**: 128 caracteres, del 0 al 127.

| Rango | Qué hay |
| --- | --- |
| 48–57 | dígitos `0`–`9` |
| 65–90 | mayúsculas `A`–`Z` |
| 97–122 | minúsculas `a`–`z` |
| 32 | el espacio |

```python
print(ord("A"))   # 65
print(chr(97))    # 'a'
print(ord("a") - ord("A"))  # 32: la distancia entre mayúscula y minúscula
```

## UTF-8

ASCII no tiene `ñ`, tildes ni emojis. **Unicode** les da un número a todos los caracteres del mundo, y **UTF-8** es la forma más usada de guardarlos: los caracteres ASCII ocupan 1 byte y los demás de 2 a 4.

```python
for c in "aé😀":
    print(c, len(c.encode("utf-8")), "byte(s)")
print("ñ".encode("utf-8").hex())  # 'c3b1'
print(bytes.fromhex("c3b1").decode("utf-8"))
```

Por eso a veces ves `Ã±` en lugar de `ñ`: alguien leyó bytes UTF-8 como si fueran otra codificación.

## bytes en Python

`str` es texto; `bytes` son los bytes crudos. Pasas de uno a otro con `encode` y `decode`:

```python
b = "Hola".encode()
print(b, list(b))
print(bytes([72, 105]).decode())
```

## Por qué importa en seguridad

Muchos ataques se esconden en la codificación: un nombre de dominio con una letra cirílica que *parece* latina, un filtro que revisa `<script>` pero no su versión en otra codificación. Saber que todo son números te deja mirar debajo del disfraz.
