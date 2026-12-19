# Cómo atacar un CTF

Llegaste al final de la ruta. El último examen es un **CTF**: retos donde cada bandera exige juntar varias cosas del curso. Esta es la forma de pensar que usan los equipos que compiten.

## El método

1. **Lee todo con calma.** El enunciado casi siempre trae una pista: el título, un nombre de archivo, una palabra rara.
2. **Identifica qué tienes delante.** ¿Texto que termina en `=`? Probablemente Base64 (M01). ¿64 dígitos hex? Un SHA-256 (M06). ¿Letras con sentido pero corridas? César (M05). ¿Bytes que empiezan con `PK`? Un zip (M01).
3. **Quita una capa a la vez** y mira el resultado antes de seguir. Muchos retos son cebollas: Base64 de hex de un XOR…
4. **Anota lo que pruebas**, lo que funcionó y lo que no. A las dos horas no vas a recordarlo.
5. **Si te trabas**, vuelve al paso 1: suele faltar un detalle del enunciado.

## Reconocer codificaciones

```python
import base64, re

def que_es(s):
    if re.fullmatch(r"[0-9a-f]{64}", s):
        return "probable SHA-256"
    if re.fullmatch(r"[0-9a-fA-F]+", s) and len(s) % 2 == 0:
        return "hex"
    if re.fullmatch(r"[A-Za-z0-9+/]+={0,2}", s) and len(s) % 4 == 0:
        return "probable Base64"
    return "otra cosa"

for s in ["4354467b787d", "Q1RGe3h9", "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"]:
    print(s[:20], "→", que_es(s))
```

## Tipos de retos

| Categoría | Qué practicaste |
| --- | --- |
| Criptografía | César, Vigenère, XOR, RSA chico (M05, M06) |
| Forense | firmas de archivo, metadatos, registros (M01, M09, M14) |
| Web | cookies, JWT, inyección, XSS (M10–M12) |
| General / Linux | terminal, permisos, búsquedas (M03) |

## Dónde seguir

Cuando termines este curso, sigue en sitios hechos para practicar con permiso: **picoCTF / picoGym** (para empezar), **OverTheWire Bandit** (terminal real), **PortSwigger Web Security Academy** (web) y **pwn.college** (más avanzado). Y recuerda la regla del módulo 0: la técnica es la misma que la de un delincuente; lo que te separa de uno es el **permiso**.
