# Líneas de registro
lección: M09-L01

**auth.log**: `Failed password` es un fallo y `Accepted`, una entrada correcta.

```
Failed password for luis from 192.0.2.8 port 50112 ssh2
Accepted publickey for luis from 192.0.2.8 port 50120 ssh2
```

**access.log**, y el número de cada parte con `linea.split()`:

```
192.0.2.8 - - [19/Dec/2026:11:20:05 +0000] "GET /fotos HTTP/1.1" 200 900 "-" "Mozilla/5.0"
```

| Parte | Qué es | Ejemplo |
| --- | --- | --- |
| `[0]` | IP | `192.0.2.8` |
| `[5]` | método, con una comilla pegada | `"GET` |
| `[6]` | ruta | `/fotos` |
| `[8]` | código de estado | `200` |
| `[9]` | tamaño | `900` |
