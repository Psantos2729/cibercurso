# Direcciones IP y puertos

Para que dos computadoras hablen, cada una necesita una **dirección**. En internet esa dirección es la **IP**.

## IPv4

Una dirección IPv4 son **4 bytes**, escritos como cuatro números de 0 a 255 separados por puntos: `192.168.1.20`. Son 32 bits en total, así que hay unos 4 300 millones de direcciones: se acabaron hace años. Por eso existe IPv6 (128 bits, como `2001:db8::1`), aunque en este curso usaremos IPv4.

```python
ip = "192.168.1.20"
partes = ip.split(".")
valida = len(partes) == 4 and all(p.isdigit() and 0 <= int(p) <= 255 for p in partes)
print(valida)
```

## Direcciones privadas

Algunos rangos están reservados para redes internas (la de tu casa, la del colegio) y no se ven desde internet:

| Rango | Ejemplo típico |
| --- | --- |
| `10.0.0.0` – `10.255.255.255` | redes de empresas |
| `172.16.0.0` – `172.31.255.255` | |
| `192.168.0.0` – `192.168.255.255` | el router de tu casa |
| `127.0.0.1` | tu propia máquina (*localhost*) |

Tu router tiene **una** IP pública y reparte privadas a cada aparato; traduce entre ambas (NAT).

## Puertos

Una IP identifica la máquina; el **puerto** (0 a 65535) identifica el **programa** dentro de ella. Es como el número de apartamento en un edificio.

| Puerto | Servicio |
| --- | --- |
| 22 | SSH (terminal remota cifrada) |
| 23 | Telnet (terminal remota **sin** cifrar) |
| 25 | SMTP (correo) |
| 53 | DNS |
| 80 | HTTP (web sin cifrar) |
| 443 | HTTPS (web cifrada) |
| 3306 | MySQL |
| 3389 | RDP (escritorio remoto de Windows) |

Un **escaneo de puertos** pregunta a una máquina cuáles están abiertos. Para un defensor, cada puerto abierto que no se usa es superficie de ataque; para un atacante, es una puerta que probar. (Escanear redes ajenas sin permiso está prohibido: practica solo en laboratorios.)
