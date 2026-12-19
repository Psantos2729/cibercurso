# Python como herramienta de seguridad

En seguridad, Python sirve para automatizar lo aburrido: revisar miles de líneas de registro, probar contraseñas débiles en tu propia cuenta, descifrar mensajes de un reto. Este es un repaso rápido de lo que más vas a usar.

## Leer datos

Cada `input()` lee **una línea** como texto. Para números, convierte:

```python
// entrada: 3 admin
intentos = int(input())
usuario = input()
print(usuario, "falló", intentos, "veces")
```

## Decidir y repetir

```python
registros = ["ok", "fallo", "fallo", "fallo", "ok"]
seguidos = 0
peor = 0
for r in registros:
    if r == "fallo":
        seguidos += 1
        peor = max(peor, seguidos)
    else:
        seguidos = 0
print("racha más larga de fallos:", peor)
```

Este patrón (un contador que se reinicia) sirve para detectar a alguien que prueba contraseñas una y otra vez.

## Diccionarios para contar

```python
ips = ["10.0.0.5", "10.0.0.9", "10.0.0.5", "10.0.0.5"]
conteo = {}
for ip in ips:
    conteo[ip] = conteo.get(ip, 0) + 1
for ip, n in conteo.items():
    print(ip, n)
```

## Texto

Los retos de bandera suelen esconder el texto: al revés, en mayúsculas mezcladas, con caracteres de más.

```python
s = "}aloh{FTC"
print(s[::-1])          # al revés
print("CTF{x}".lower())
print("a-b-c".split("-"))
```

## Funciones

```python
def nivel(riesgo):
    if riesgo >= 15:
        return "alto"
    if riesgo >= 7:
        return "medio"
    return "bajo"

print(nivel(20), nivel(8), nivel(2))
```

## Las banderas

En los retos tipo **CTF** (*capture the flag*) la meta es encontrar un texto secreto, la **bandera**, con un formato fijo. En este curso es `CTF{...}`. Cuando la encuentres, pégala completa, con llaves incluidas.
