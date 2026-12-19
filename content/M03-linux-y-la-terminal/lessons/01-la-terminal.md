# La terminal y el sistema de archivos

Casi todos los servidores del mundo usan **Linux**, y se manejan sin ventanas: con una **terminal**, escribiendo comandos. En seguridad la vas a usar todo el tiempo, así que hay que perderle el miedo.

## El árbol de carpetas

En Linux todo cuelga de una sola raíz, `/`:

```
/
├── etc/        configuración del sistema (passwd, hosts…)
├── home/
│   └── ana/    la carpeta personal de ana (también se escribe ~)
├── var/log/    registros del sistema
├── tmp/        archivos temporales
└── root/       la carpeta del superusuario
```

- Una **ruta absoluta** empieza en `/`: `/home/ana/notas.txt`.
- Una **ruta relativa** parte de donde estás: si estás en `/home/ana`, `notas.txt` es lo mismo.
- `.` es la carpeta actual y `..` la de arriba.

## Los primeros comandos

| Comando | Qué hace |
| --- | --- |
| `pwd` | dice dónde estás |
| `ls` | lista lo que hay en la carpeta |
| `ls -a` | incluye los archivos **ocultos** (empiezan con `.`) |
| `ls -l` | lista larga: permisos, dueño, tamaño |
| `cd carpeta` | entra a una carpeta (`cd ..` sube, `cd` solo vuelve a `~`) |
| `cat archivo` | muestra el contenido |
| `head archivo` | solo las primeras líneas |
| `whoami` | qué usuario eres |

Los archivos ocultos no son secretos: solo no aparecen con `ls` a secas. Ahí suele haber configuraciones (`.bashrc`) y, en los retos, banderas.

## Cómo resuelve rutas la terminal

Esta función hace lo mismo que la terminal cuando escribes `cd`:

```python
def resolver(actual, destino):
    partes = [] if destino.startswith("/") else actual.strip("/").split("/")
    for p in destino.split("/"):
        if p == "..":
            if partes:
                partes.pop()
        elif p and p != ".":
            partes.append(p)
    return "/" + "/".join(x for x in partes if x)

print(resolver("/home/ana", "../luis/fotos"))  # /home/luis/fotos
print(resolver("/home/ana", "/etc"))           # /etc
```

En los ejercicios de este módulo tienes una **terminal simulada**: un Linux de mentira dentro del navegador. Escribe `help` para ver los comandos.
