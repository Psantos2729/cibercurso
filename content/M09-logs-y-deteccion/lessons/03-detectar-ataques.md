# Detectar ataques en los registros

Un analista de un **SOC** (centro de operaciones de seguridad) no lee registros línea por línea: escribe **reglas** que avisan cuando aparece un patrón sospechoso.

## Fuerza bruta

Patrón: muchas contraseñas fallidas desde la misma IP. La regla: contar fallos por IP y avisar sobre las que pasen un umbral.

```python
import re
log = """Failed password for root from 203.0.113.9
Failed password for admin from 203.0.113.9
Accepted password for ana from 10.0.0.12
Failed password for root from 203.0.113.9
Failed password for luis from 198.51.100.4"""
fallos = {}
for linea in log.splitlines():
    m = re.search(r"Failed password for \S+ from (\S+)", linea)
    if m:
        fallos[m.group(1)] = fallos.get(m.group(1), 0) + 1
print({ip: n for ip, n in fallos.items() if n >= 3})
```

Aún más grave: muchos fallos **seguidos de un éxito** desde la misma IP. Eso sugiere que el atacante acertó.

## Escaneo de puertos

Patrón: una IP que toca **muchos puertos distintos** en poco tiempo. Se cuenta con un conjunto por IP:

```python
conexiones = [("1.2.3.4", 22), ("1.2.3.4", 23), ("1.2.3.4", 80), ("5.6.7.8", 443), ("1.2.3.4", 3389)]
puertos = {}
for ip, p in conexiones:
    puertos.setdefault(ip, set()).add(p)
print([ip for ip, ps in puertos.items() if len(ps) >= 4])
```

## Falsos positivos y negativos

- **Falso positivo**: la regla avisa y no era nada (un profesor que olvidó su contraseña). Demasiados y la gente ignora las alertas.
- **Falso negativo**: el ataque pasa sin aviso (un atacante paciente que prueba una contraseña por hora).

Ajustar umbrales es equilibrar ambos. Por eso las reglas usan **ventanas de tiempo**: "5 fallos en 10 minutos" en vez de "5 fallos en total".

## SIEM

Un **SIEM** junta los registros de todas las máquinas en un solo lugar, los ordena por hora y corre reglas sobre todos a la vez. Así se ve lo que ninguna máquina ve sola: la misma IP probando contraseñas en veinte servidores distintos.
