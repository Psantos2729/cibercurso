# Buscar con grep y find

Un servidor tiene miles de archivos y registros con millones de líneas. Nadie los lee a mano: se busca.

## grep: buscar texto dentro de archivos

```
grep palabra archivo        # líneas que contienen "palabra"
grep -i palabra archivo     # sin distinguir mayúsculas
```

Ejemplo real: `grep "Failed password" /var/log/auth.log` muestra los intentos fallidos de entrar por SSH.

En Python, grep es un `for` con un `if`:

```python
log = """sshd: Accepted password for ana
sshd: Failed password for root
sshd: Failed password for admin
cron: job done"""
for linea in log.splitlines():
    if "failed" in linea.lower():
        print(linea)
```

## find: buscar archivos por nombre

```
find . -name "*.txt"        # todos los .txt desde aquí hacia abajo
find / -name "config*"      # desde la raíz
```

`*` significa "cualquier cosa" y `?` "un solo carácter". Python tiene lo mismo en `fnmatch`:

```python
from fnmatch import fnmatch
archivos = ["notas.txt", "foto.png", "secreto.txt", ".oculto"]
print([a for a in archivos if fnmatch(a, "*.txt")])
```

## wc -l: contar líneas

`wc -l archivo` dice cuántas líneas tiene. Combinado con grep responde preguntas como "¿cuántos intentos fallidos hubo?".

## Tuberías (para cuando pases a un Linux real)

En una terminal de verdad puedes encadenar comandos con `|`: la salida de uno entra al siguiente.

```
grep "Failed" auth.log | wc -l
```

La terminal simulada del curso no tiene tuberías; cuando practiques en OverTheWire Bandit las vas a usar mucho.
