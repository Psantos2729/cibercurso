# Control de acceso y respaldos

## Control de acceso

Después de saber **quién eres** (autenticación, M04) viene decidir **qué puedes hacer** (autorización). Formas comunes:

- **Listas de control de acceso (ACL)**: cada recurso tiene la lista de quién puede qué. Los permisos de Linux (M03) son una ACL sencilla.
- **Por roles (RBAC)**: los permisos se dan a roles (`alumno`, `profesor`, `admin`), y a cada persona se le asignan roles. Cambiar a alguien de puesto es cambiarle el rol, no cien permisos sueltos.

```python
permisos = {"alumno": {"ver_notas"}, "profesor": {"ver_notas", "poner_notas"}, "admin": {"ver_notas", "poner_notas", "crear_usuarios"}}
roles = {"ana": "alumno", "sr_lopez": "profesor"}
def puede(usuario, accion):
    return accion in permisos.get(roles.get(usuario, ""), set())
print(puede("ana", "poner_notas"), puede("sr_lopez", "poner_notas"))
```

Fíjate en el `get` con valor por defecto: un usuario desconocido no tiene rol y no puede nada. **Denegar por defecto** otra vez.

## Respaldos: la regla 3-2-1

El respaldo es lo que te salva del ransomware, de un disco que muere o de borrar algo por error. La regla clásica:

- **3** copias de los datos (el original y dos respaldos),
- en **2** tipos de almacenamiento distintos (disco externo y nube, por ejemplo),
- **1** copia fuera del lugar (otra casa, la nube).

Muchos agregan un **0**: cero errores al **probar la restauración**. Un respaldo que nunca probaste restaurar es solo una esperanza. Y si el respaldo está siempre conectado a la computadora, el ransomware lo cifra también.

## Defensa en profundidad

Nada de esto basta solo. Un sistema bien defendido combina capas: cortafuegos, parches al día, configuraciones endurecidas, mínimo privilegio, MFA, registros vigilados y respaldos probados. El atacante necesita atravesarlas todas; tú solo necesitas que una lo frene.
