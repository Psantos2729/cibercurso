# Línea de tiempo e indicadores

## Armar la línea de tiempo

Para entender un incidente se junta todo lo que dejó rastro (registros del cortafuegos, del servidor web, de los logins, del antivirus) y se ordena por **hora**. Lo que en cada registro parece inocente, en orden cuenta una historia:

```
08:01  web      GET /login desde 203.0.113.9
08:02  auth     12 claves fallidas para "admin" desde 203.0.113.9
08:05  auth     login correcto de "admin" desde 203.0.113.9
08:07  archivo  se descarga respaldo.sql
08:09  firewall conexión saliente a 198.51.100.200:4444
```

```python
eventos = [("08:05", "auth", "login de admin"), ("08:01", "web", "GET /login"), ("08:09", "firewall", "salida a :4444")]
for hora, fuente, texto in sorted(eventos):
    print(hora, fuente.ljust(8), texto)
```

Ordenar texto `"HH:MM"` funciona porque todos tienen el mismo formato con ceros a la izquierda. Con fechas mezcladas o zonas horarias distintas, primero hay que pasarlas a un formato común (todas en UTC).

## Indicadores de compromiso (IOC)

Un **IOC** es un rastro concreto que delata a un atacante conocido: una IP, un dominio, el hash de un archivo malicioso, un nombre de proceso. Los equipos de seguridad comparten listas de IOC; con ellas se revisan los registros propios:

```python
ioc = {"203.0.113.9", "malo.example", "e99a18c428cb38d5f260853678922e03"}
registro = ["GET / desde 10.0.0.4", "DNS consulta malo.example", "login desde 203.0.113.9"]
for linea in registro:
    hallados = [i for i in ioc if i in linea]
    if hallados:
        print("¡IOC!", hallados, "→", linea)
```

## Los IOC envejecen

Una IP maliciosa hoy puede ser de alguien inocente el mes que viene, y el atacante cambia de dominio en minutos. Por eso, además de los IOC, se buscan **comportamientos** (TTP: tácticas, técnicas y procedimientos), como "muchos fallos seguidos de un éxito y luego una descarga grande", que son más difíciles de cambiar.

## El informe

Todo incidente termina en un informe claro: qué pasó, cuándo (la línea de tiempo), qué se afectó, qué se hizo y qué se cambia para que no se repita. Escribirlo bien es parte del trabajo.
