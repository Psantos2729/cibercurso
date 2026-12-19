# Cómo viaja un paquete

Lo que mandas por la red se parte en **paquetes**. Cada uno lleva una cabecera con IP de origen, IP de destino, puertos y protocolo, como el sobre de una carta.

## Capas

Las redes se piensan en capas; cada una resuelve un problema y se apoya en la de abajo:

1. **Enlace**: de un aparato al siguiente (wifi, cable). Usa direcciones MAC.
2. **Red**: de una IP a otra, saltando por routers. Protocolo IP.
3. **Transporte**: de un programa a otro (puertos). TCP o UDP.
4. **Aplicación**: lo que entienden los programas: HTTP, DNS, SMTP…

## TCP: conexión confiable

TCP garantiza que todo llegue, en orden. Antes de hablar, hace el **saludo de tres pasos**:

1. Cliente → servidor: `SYN` ("¿hablamos?")
2. Servidor → cliente: `SYN-ACK` ("sí, ¿tú me oyes?")
3. Cliente → servidor: `ACK` ("te oigo")

Un truco de los escáneres es mandar solo el `SYN`: si llega `SYN-ACK`, el puerto está abierto.

## UDP: rápido y sin garantías

UDP manda y olvida: sin saludo ni reenvíos. Sirve para video, juegos y DNS, donde la rapidez importa más que perder un paquete.

## DNS: la agenda de internet

Las personas recuerdan nombres (`ejemplo.com`); las máquinas, IPs. **DNS** traduce de uno a otro. Si alguien envenena esa traducción, tu navegador irá a la IP del atacante aunque escribas bien el nombre. Por eso HTTPS verifica además el certificado del sitio.

```python
agenda = {"colegio.edu": "10.0.0.5", "notas.colegio.edu": "10.0.0.8"}
nombre = "notas.colegio.edu"
print(agenda.get(nombre, "NXDOMAIN"))  # NXDOMAIN = ese nombre no existe
```

## Escuchar la red

Quien está en tu misma red (un wifi abierto, por ejemplo) puede capturar los paquetes que pasan. Si van sin cifrar (HTTP, Telnet, FTP), lee todo: contraseñas incluidas. Esa es la gran razón para usar siempre protocolos cifrados: HTTPS, SSH.
