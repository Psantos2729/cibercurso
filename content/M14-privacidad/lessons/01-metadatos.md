# Lo que revelan los metadatos

Los **metadatos** son "datos sobre los datos": no el contenido de una foto, sino cuándo, dónde y con qué se tomó. A menudo revelan más que el contenido.

## EXIF: la ficha escondida de una foto

Las cámaras y los teléfonos guardan dentro de cada foto una ficha **EXIF**:

| Campo | Ejemplo |
| --- | --- |
| Modelo | el teléfono exacto |
| Fecha y hora | `2026:12:19 07:41:03` |
| GPS | latitud y longitud, con metros de precisión |
| Software | con qué se editó |

Una foto de tu cuarto subida tal cual puede llevar las coordenadas de tu casa. Muchas redes sociales borran el EXIF al publicar, pero no todas, y los archivos que mandas por correo o en un chat como "documento" lo conservan.

## Grados, minutos y segundos

El GPS de EXIF suele venir en grados, minutos y segundos. Para un mapa se pasa a decimal:

```python
def a_decimal(grados, minutos, segundos, ref):
    d = grados + minutos / 60 + segundos / 3600
    return -d if ref in ("S", "W") else d   # sur y oeste son negativos

print(round(a_decimal(14, 38, 3.6, "N"), 5))
print(round(a_decimal(90, 30, 46.8, "W"), 5))
```

## Otros metadatos

- **Documentos** (Word, PDF): autor, organización, versiones anteriores, comentarios.
- **Correos**: las cabeceras traen los servidores por los que pasó y a veces tu IP.
- **Mensajes**: aunque el contenido vaya cifrado, quién habla con quién, cuándo y cuánto es metadato, y dice muchísimo.

## Qué hacer

- Revisa y borra los metadatos antes de compartir archivos (los sistemas operativos tienen "quitar propiedades e información personal").
- Desactiva la ubicación en la cámara si no la necesitas.
- Piensa en lo que se ve **en** la foto: el uniforme del colegio, la calle por la ventana, una pantalla con datos.
