# Usuarios y permisos

Linux es multiusuario: cada archivo tiene un **dueño**, un **grupo** y permisos para tres tipos de persona.

## Leer `ls -l`

```
-rw-r----- 1 ana profes 1200 notas.txt
```

El primer bloque de 10 caracteres se lee así:

| Posición | `-` | `rw-` | `r--` | `---` |
| --- | --- | --- | --- | --- |
| Significado | tipo (`d` = carpeta) | **dueño** | **grupo** | **otros** |

- `r` = leer, `w` = escribir, `x` = ejecutar (en una carpeta, `x` es poder entrar).
- En el ejemplo: ana lee y escribe, el grupo profes solo lee, los demás nada.

## Permisos en números (octal)

Cada trío se escribe como un número sumando r = 4, w = 2, x = 1:

| Texto | Cuenta | Número |
| --- | --- | --- |
| `rwx` | 4+2+1 | 7 |
| `rw-` | 4+2 | 6 |
| `r--` | 4 | 4 |
| `---` | 0 | 0 |

Así `rw-r-----` es **640** y `rwxr-xr-x` es **755**. El comando para cambiarlos es `chmod 640 notas.txt`.

```python
def octal(permisos):
    valor = {"r": 4, "w": 2, "x": 1}
    numero = ""
    for i in range(0, 9, 3):
        numero += str(sum(valor.get(c, 0) for c in permisos[i:i + 3]))
    return numero

print(octal("rw-r-----"))  # 640
```

## Los errores clásicos

- **777** (todos pueden todo): cualquier usuario puede modificar el archivo. Casi nunca es la respuesta correcta.
- Un archivo con contraseñas legible por "otros" (`-rw-r--r--`) es una fuga esperando a pasar.
- Claves SSH privadas deben ser `600`: solo el dueño las lee.

## root

**root** es el superusuario: puede todo, ignora los permisos. Por eso se usa lo menos posible (`sudo` para una sola orden) y por eso los atacantes buscan "escalar privilegios" hasta llegar a root. Es el principio de **mínimo privilegio** en acción.
