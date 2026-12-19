# Parches y endurecimiento

## Actualizar es defenderse

Cada mes se publican miles de vulnerabilidades nuevas, con un identificador **CVE** (por ejemplo `CVE-2021-44228`, la famosa Log4Shell). Cuando el fabricante publica el arreglo, los atacantes estudian el parche para saber qué arregló… y atacan a quienes no actualizaron. Muchos ataques grandes usaron fallas que ya tenían parche **desde hacía meses**.

## Comparar versiones

Para saber si un programa es vulnerable, se compara su versión con la primera versión arreglada. Ojo: `1.10.0` es **mayor** que `1.9.3`, aunque como texto parezca menor. Hay que comparar número por número:

```python
def version(v):
    return tuple(int(x) for x in v.split("."))

print("1.10.0" > "1.9.3")                    # False: comparando texto, mal
print(version("1.10.0") > version("1.9.3"))  # True: comparando números, bien
```

Las tuplas de Python se comparan elemento por elemento, justo lo que hace falta.

## Endurecer (*hardening*)

**Endurecer** un sistema es quitarle todo lo que no necesita y ajustar lo que queda a lo más seguro:

- Desinstalar programas y apagar servicios que no se usan.
- Cambiar las contraseñas que vienen de fábrica (`admin/admin`).
- No permitir entrar como root por SSH; usar claves en lugar de contraseñas.
- Activar el registro de eventos (lo usarás en M09).

En Linux, la configuración vive en archivos de texto con líneas `opción valor`:

```python
config = """PermitRootLogin yes
PasswordAuthentication no
# comentario
X11Forwarding yes"""
peligrosas = {"PermitRootLogin": "yes", "X11Forwarding": "yes"}
for linea in config.splitlines():
    if linea.startswith("#") or not linea.strip():
        continue
    opcion, valor = linea.split()
    if peligrosas.get(opcion) == valor:
        print("revisar:", opcion, valor)
```

Hay guías con cientos de recomendaciones como estas (los *CIS Benchmarks*), y herramientas que revisan la configuración automáticamente.
