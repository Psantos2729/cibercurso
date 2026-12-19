# Vigenère y XOR

## Vigenère: varias Césares a la vez

Vigenère usa una **palabra clave**. Cada letra de la clave dice cuánto correr la letra correspondiente del mensaje (a = 0, b = 1, …), y la clave se repite:

| mensaje | a | t | a | c | a | r |
| --- | --- | --- | --- | --- | --- | --- |
| clave | l | i | m | o | n | l |
| corrimiento | 11 | 8 | 12 | 14 | 13 | 11 |
| cifrado | l | b | m | q | n | c |

```python
def vigenere(texto, clave, signo=1):
    salida, j = "", 0
    for c in texto:
        if c.islower():
            k = ord(clave[j % len(clave)]) - 97
            salida += chr((ord(c) - 97 + signo * k) % 26 + 97)
            j += 1
        else:
            salida += c
    return salida

c = vigenere("atacar al alba", "limon")
print(c, "→", vigenere(c, "limon", -1))
```

Ahora la misma letra se cifra distinto según su posición, y el conteo simple no sirve. Durante 300 años la llamaron "el cifrado indescifrable", hasta que se descubrió que, adivinando el **largo de la clave**, se parte en varios César y cada uno cae por frecuencias.

## XOR

Las computadoras cifran bytes, no letras. La operación favorita es **XOR** (`^` en Python): compara bit a bit y da 1 si son distintos.

```python
print(5 ^ 3)        # 0101 ^ 0011 = 0110 = 6
print(6 ^ 3)        # aplicar la misma clave otra vez devuelve 5
mensaje = "hola".encode()
clave = 42
cifrado = bytes(b ^ clave for b in mensaje)
print(cifrado.hex(), bytes(b ^ clave for b in cifrado).decode())
```

XOR con la misma clave **se deshace a sí mismo**: cifrar y descifrar son la misma operación.

## La libreta de un solo uso

Si la clave es **aleatoria, tan larga como el mensaje y se usa una sola vez**, XOR es irrompible: cualquier texto claro es igual de probable. Pero repartir claves tan largas es impráctico, y si alguien **reutiliza** la clave, se rompe: `c1 ^ c2 = m1 ^ m2`, y la clave desaparece de la cuenta. Ese error real tumbó a más de un sistema.
