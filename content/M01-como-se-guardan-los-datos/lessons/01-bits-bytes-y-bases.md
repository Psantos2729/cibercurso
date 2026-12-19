# Bits, bytes y bases

Para una computadora todo son **bits**: ceros y unos. Una foto, una contraseña y este texto terminan siendo largas filas de bits. Entender cómo se guardan es la base para leer archivos sospechosos, descifrar retos y entender por qué ciertas "protecciones" no protegen nada.

## Del bit al byte

- Un **bit** vale 0 o 1.
- Un **byte** son 8 bits: puede guardar 2⁸ = **256** valores distintos, de 0 a 255.

## Binario

En decimal cada posición vale 10 veces más que la anterior (unidades, decenas, centenas). En **binario** cada posición vale el doble: 1, 2, 4, 8, 16…

| bit | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `01000001` | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |

64 + 1 = **65**. Python convierte en ambas direcciones:

```python
print(bin(65))            # '0b1000001'
print(int("01000001", 2)) # 65
print(format(5, "08b"))   # '00000101', siempre 8 dígitos
```

## Hexadecimal

Escribir bits es largo, así que se usa base 16: dígitos `0–9` y luego `a–f` (a = 10 … f = 15). Cada dígito hex son **exactamente 4 bits**, así que un byte son dos dígitos hex: `41` = 0100 0001 = 65.

```python
print(hex(255))           # '0xff'
print(int("ff", 16))      # 255
print(format(10, "02x"))  # '0a'
```

Verás hex en todas partes: colores (`#ffb347`), direcciones de memoria, hashes y volcados de archivos.

## Convertir a mano

Para pasar un número a binario, divide entre 2 y anota los residuos de abajo hacia arriba:

```python
n = 13
bits = ""
while n > 0:
    bits = str(n % 2) + bits
    n //= 2
print(bits)  # 1101
```
