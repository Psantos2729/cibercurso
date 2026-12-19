# Funciones hash

Una **función hash** toma cualquier cantidad de datos y devuelve una "huella" de tamaño fijo. SHA-256 siempre da 256 bits (64 dígitos hex), sea una palabra o una película entera.

```python
import hashlib
print(hashlib.sha256(b"hola").hexdigest())
print(hashlib.sha256(b"Hola").hexdigest())  # una sola letra cambia TODO
```

## Las propiedades que importan

1. **Determinista**: la misma entrada siempre da la misma huella.
2. **Rápida** de calcular.
3. **De un solo sentido**: dada la huella, no hay forma práctica de sacar la entrada (salvo adivinarla).
4. **Efecto avalancha**: un cambio mínimo cambia la mitad de los bits.
5. **Resistente a colisiones**: es impracticable encontrar dos entradas con la misma huella.

Un hash **no es cifrado**: no tiene clave y no se "descifra". Solo se puede **adivinar** la entrada y comparar.

## Integridad

Cuando descargas un programa, la página suele publicar su SHA-256. Calculas el hash de lo que bajaste y comparas: si coinciden, nadie lo alteró por el camino.

```python
import hashlib
publicado = hashlib.sha256(b"instalador v1.0").hexdigest()
descargado = b"instalador v1.0"
print("intacto" if hashlib.sha256(descargado).hexdigest() == publicado else "ALTERADO")
```

## Hashes viejos

**MD5** y **SHA-1** ya tienen colisiones conocidas: se pueden fabricar dos archivos distintos con la misma huella. Siguen apareciendo en sistemas viejos y en retos, pero para algo nuevo se usa SHA-256 o superior.

## Huellas para comparar sin revelar

Este mismo curso usa hashes así: las respuestas del examen están guardadas como SHA-256. El sitio puede comprobar si tu salida es correcta sin tener la salida correcta a la vista.
