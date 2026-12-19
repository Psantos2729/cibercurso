# Análisis de frecuencias

Aunque un cifrado tuviera millones de claves, si cambia **cada letra siempre por la misma otra** (sustitución), se rompe contando.

En español las letras no salen igual de seguido. Las más comunes son **E, A, O, S, N, R** (la E ronda el 13 %). En un texto cifrado por sustitución, la letra que más se repite probablemente es la E disfrazada.

```python
texto = "el que lee mucho y anda mucho ve mucho y sabe mucho"
conteo = {}
for c in texto:
    if c.isalpha():
        conteo[c] = conteo.get(c, 0) + 1
orden = sorted(conteo.items(), key=lambda par: -par[1])
print(orden[:5])
```

## Aplicado a César

Con César todo el alfabeto se corre igual, así que basta una suposición: "la letra más común del cifrado es la `e`". La clave es la distancia entre ambas:

```python
cifrado = "hvwh hv xq phqvdmh vhfuhwr"
conteo = {}
for c in cifrado:
    if c.isalpha():
        conteo[c] = conteo.get(c, 0) + 1
mas_comun = max(conteo, key=conteo.get)
k = (ord(mas_comun) - ord("e")) % 26
print("clave probable:", k)
```

Funciona mejor con textos largos: en una frase corta la estadística puede fallar. Los criptoanalistas árabes (Al-Kindi, siglo IX) ya usaban este método.

## La lección

Un buen cifrado debe **esconder los patrones** del texto claro. Si una misma letra siempre se cifra igual, los patrones se filtran. Por eso los cifrados modernos mezclan todo el bloque y usan un valor aleatorio distinto cada vez.
