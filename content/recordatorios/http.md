# Una petición HTTP
lección: M10-L01

```
POST /pedido HTTP/1.1        método, ruta y versión
Host: tienda.ejemplo.com     cabeceras, una por línea (Nombre: valor)
Cookie: idioma=es
                             línea vacía: aquí terminan las cabeceras
articulo=7                   cuerpo
```

| Método | Para qué |
| --- | --- |
| `GET` | pedir algo; los datos van en la URL |
| `POST` | enviar datos; van en el cuerpo |
