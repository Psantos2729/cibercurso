# César y la fuerza bruta

**Cifrar** es transformar un mensaje (*texto claro*) en algo ilegible (*texto cifrado*) que solo quien tiene la **clave** puede volver atrás. El ejemplo más viejo es el cifrado de **César**: correr cada letra `k` posiciones en el alfabeto.

Con `k = 3`: `A → D`, `B → E`, …, `X → A` (da la vuelta).

## César en Python

La clave del truco es pasar la letra a un número 0–25, sumar, y usar `% 26` para dar la vuelta:

```python
def cesar(texto, k):
    salida = ""
    for c in texto:
        if c.isupper():
            salida += chr((ord(c) - 65 + k) % 26 + 65)
        elif c.islower():
            salida += chr((ord(c) - 97 + k) % 26 + 97)
        else:
            salida += c  # espacios y signos quedan igual
    return salida

secreto = cesar("Ataque al amanecer", 3)
print(secreto)
print(cesar(secreto, -3))  # descifrar = correr al revés
```

## Romperlo: probar todas las claves

César solo tiene **25 claves** útiles. Un atacante las prueba todas y mira cuál da algo legible:

```python
def cesar(t, k):
    return "".join(chr((ord(c) - 97 + k) % 26 + 97) if c.islower() else c for c in t)

for k in range(1, 26):
    print(k, cesar("hd hdcuhwr hv ioxwr", -k))
```

Busca la línea que tenga sentido. Eso es **fuerza bruta sobre la clave**: si el espacio de claves es pequeño, el cifrado no sirve, por ingenioso que sea.

## El principio de Kerckhoffs

> Un sistema debe ser seguro aunque el enemigo conozca todo sobre él, excepto la clave.

César cae porque, conocido el método, hay pocas claves. Los cifrados modernos (AES) son públicos y estudiados por todo el mundo; su seguridad está en una clave de 128 o 256 bits: 2¹²⁸ claves, imposibles de probar.
