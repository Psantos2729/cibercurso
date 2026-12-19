# Qué cuentan los registros

Casi todo programa serio anota lo que pasa en un **registro** (*log*): quién entró, desde dónde, qué pidió, qué falló. Para un defensor, los registros son la cámara de seguridad del sistema. Para un atacante cuidadoso, lo primero que intentará borrar.

## auth.log: quién intenta entrar

En Linux, los intentos de entrar por SSH quedan en `/var/log/auth.log`:

```
Dec 19 03:12:01 srv sshd[811]: Failed password for root from 203.0.113.9 port 51022 ssh2
Dec 19 03:12:04 srv sshd[811]: Failed password for root from 203.0.113.9 port 51030 ssh2
Dec 19 08:30:15 srv sshd[902]: Accepted publickey for ana from 10.0.0.12 port 40112 ssh2
```

Cada línea tiene fecha, máquina, programa y el mensaje. Las palabras clave `Failed` y `Accepted` dicen si funcionó.

## access.log: qué piden a la web

Los servidores web anotan cada petición. El formato más común se ve así:

```
198.51.100.7 - - [19/Dec/2026:10:01:22 +0000] "GET /index.html HTTP/1.1" 200 5120 "-" "Mozilla/5.0"
198.51.100.7 - - [19/Dec/2026:10:01:25 +0000] "GET /admin HTTP/1.1" 403 210 "-" "Mozilla/5.0"
```

IP, fecha, la petición (`GET /admin`), el **código de estado** y el tamaño. Los códigos dicen mucho:

| Código | Significa |
| --- | --- |
| 200 | todo bien |
| 301/302 | redirección |
| 401/403 | no autorizado / prohibido |
| 404 | no existe |
| 500 | el servidor falló |

Muchos 404 seguidos desde una IP suelen ser alguien probando rutas a ciegas (`/admin`, `/backup.zip`, `/.git`).

## Partir una línea

Con `split` se llega lejos:

```python
linea = '198.51.100.7 - - [19/Dec/2026:10:01:25 +0000] "GET /admin HTTP/1.1" 403 210 "-" "Mozilla/5.0"'
partes = linea.split()
ip, metodo, ruta, estado = partes[0], partes[5].strip('"'), partes[6], int(partes[8])
print(ip, metodo, ruta, estado)
```

Pero cuando el formato varía, hace falta una herramienta más fina: las expresiones regulares.
