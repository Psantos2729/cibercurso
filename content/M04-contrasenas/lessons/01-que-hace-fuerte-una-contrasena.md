# Qué hace fuerte a una contraseña

Una contraseña es fuerte si **adivinarla cuesta demasiado**. El atacante no la "descifra": la prueba, una y otra vez, hasta acertar.

## El espacio de búsqueda

Si tu contraseña tiene `L` caracteres y cada uno puede ser uno de `N` símbolos, hay `N ** L` combinaciones posibles:

| Tipo de carácter | N |
| --- | --- |
| solo dígitos | 10 |
| minúsculas | 26 |
| minúsculas y mayúsculas | 52 |
| letras y dígitos | 62 |
| todo lo imprimible del teclado | 95 |

```python
print(10 ** 4)    # un PIN de 4 dígitos: 10 000
print(26 ** 8)    # 8 minúsculas
print(95 ** 12)   # 12 caracteres cualesquiera
```

Fíjate qué crece más: **sumar un carácter** multiplica todo por `N`; cambiar de 26 a 52 símbolos solo duplica cada posición. **La longitud gana.**

## Entropía

Los expertos lo miden en **bits de entropía**: `L × log2(N)`. Cada bit duplica el trabajo del atacante.

```python
import math
def entropia(largo, simbolos):
    return largo * math.log2(simbolos)
print(round(entropia(8, 26), 1))    # 37.6 bits
print(round(entropia(16, 26), 1))   # 75.2 bits: 16 minúsculas superan a 8 de todo tipo
```

Una guía práctica: menos de 40 bits es débil, de 40 a 60 aceptable, más de 60 fuerte (para una contraseña elegida al azar).

## Cuánto tarda

Una computadora con tarjeta gráfica puede probar **miles de millones** de contraseñas por segundo contra un hash robado:

```python
intentos_por_segundo = 10 ** 10
for largo in (6, 8, 10, 12):
    segundos = 62 ** largo / intentos_por_segundo
    print(largo, "caracteres:", round(segundos / 86400, 2), "días")
```

## El truco de la frase

"caballo correcto batería grapa" es fácil de recordar y tiene 29 caracteres. Cuatro palabras al azar de una lista de 7 776 dan unos 51 bits; seis palabras, 77. NIST recomienda permitir contraseñas largas y frases, y **no** obligar a cambiarlas cada mes (eso solo produce `Verano2026!`, `Otoño2026!`…).
