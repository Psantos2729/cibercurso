# Subredes y CIDR

Una red agrupa direcciones que comparten el principio. La notación **CIDR** dice cuántos bits del inicio son fijos: `192.168.1.0/24` significa "los primeros 24 bits son la red; los últimos 8, el aparato".

## La máscara

`/24` equivale a la máscara `255.255.255.0`: 24 unos y 8 ceros. Con `/24` hay 2⁸ = 256 direcciones (254 usables: la primera es la red y la última, el *broadcast*).

| CIDR | Máscara | Direcciones |
| --- | --- | --- |
| `/8` | 255.0.0.0 | 16 777 216 |
| `/16` | 255.255.0.0 | 65 536 |
| `/24` | 255.255.255.0 | 256 |
| `/30` | 255.255.255.252 | 4 |

En general, `/n` deja `32 − n` bits para aparatos: `2 ** (32 - n)` direcciones.

## ¿Está esta IP en la red?

Pasa la IP a un número de 32 bits y compara solo los bits de red:

```python
def a_numero(ip):
    a, b, c, d = map(int, ip.split("."))
    return (a << 24) | (b << 16) | (c << 8) | d

def en_red(ip, red, n):
    mascara = (0xFFFFFFFF << (32 - n)) & 0xFFFFFFFF
    return a_numero(ip) & mascara == a_numero(red) & mascara

print(en_red("192.168.1.77", "192.168.1.0", 24))  # True
print(en_red("192.168.2.77", "192.168.1.0", 24))  # False
```

`<<` corre bits a la izquierda y `&` deja solo los bits que valen 1 en ambos lados.

## El módulo ipaddress

Python ya trae todo esto hecho:

```python
import ipaddress
red = ipaddress.ip_network("10.0.0.0/30")
print(red.num_addresses)
print(ipaddress.ip_address("10.0.0.2") in red)
print(ipaddress.ip_address("192.168.0.9").is_private)
```

Los cortafuegos usan exactamente esta cuenta para decidir si un paquete viene "de adentro" o "de afuera".
