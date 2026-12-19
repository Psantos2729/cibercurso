# Cifrado simétrico, clave pública y firmas

## Simétrico: una sola clave

En el **cifrado simétrico** la misma clave cifra y descifra. Es lo que hacían César y XOR, pero bien hecho: el estándar actual es **AES**, con claves de 128 o 256 bits. Es rapidísimo y cifra tu disco, tu wifi y tus mensajes.

El problema: ¿cómo acuerdas la clave con alguien a quien nunca viste, si todo lo que mandan pasa por internet?

## Clave pública: dos claves

En la **criptografía de clave pública** cada persona tiene un par:

- la **clave pública**, que reparte a todo el mundo,
- la **clave privada**, que nunca muestra.

Lo que se cifra con la pública solo se descifra con la privada. Cualquiera te puede mandar un secreto, y solo tú lo lees.

## RSA de juguete

RSA se basa en que multiplicar dos primos es fácil, pero descomponer el resultado es dificilísimo cuando son enormes. Con números pequeños se ve la mecánica:

```python
p, q = 61, 53
n = p * q                 # 3233, parte de ambas claves
phi = (p - 1) * (q - 1)   # 3120
e = 17                    # clave pública: (e, n)
d = pow(e, -1, phi)       # clave privada: (d, n) → 2753
m = 65                    # el mensaje, como número menor que n
c = pow(m, e, n)          # cifrar con la pública
print("cifrado:", c)
print("descifrado:", pow(c, d, n))
```

Con primos de 4 dígitos un atacante factoriza `n` en un instante; RSA real usa `n` de 2048 bits o más.

## Firmas digitales

Al revés: si "cifras" con tu **privada**, cualquiera puede comprobar con tu **pública** que fuiste tú. Eso es una **firma**. En la práctica se firma el **hash** del documento:

```python
import hashlib
n, e, d = 3233, 17, 2753
documento = b"apruebo el presupuesto"
h = int(hashlib.sha256(documento).hexdigest(), 16) % n
firma = pow(h, d, n)
print("firma válida:", pow(firma, e, n) == h)
```

## HTTPS junta todo

Cuando entras a un sitio con HTTPS: el servidor muestra un **certificado** firmado por una autoridad en la que tu navegador confía (firma digital), ambos acuerdan una clave usando criptografía de clave pública y luego hablan con **AES** (simétrico, rápido). Integridad, confidencialidad y autenticidad en un solo candado.
