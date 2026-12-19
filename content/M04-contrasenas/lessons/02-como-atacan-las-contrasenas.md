# Cómo atacan las contraseñas

## Diccionario

Las personas no eligen al azar. Un **ataque de diccionario** prueba primero las contraseñas más comunes y sus variaciones: `123456`, `password`, `qwerty`, el nombre del equipo de fútbol con el año… Las filtraciones reales de millones de cuentas muestran que una parte enorme de la gente usa las mismas pocas miles.

```python
comunes = {"123456", "password", "qwerty", "111111", "colegio2026"}
def es_comun(clave):
    return clave.lower() in comunes
print(es_comun("Password"), es_comun("t7#Lq9!pZ"))
```

Por eso la complejidad aparente engaña: `P@ssw0rd` tiene mayúscula, símbolo y número, y está en todos los diccionarios.

## Relleno de credenciales (*credential stuffing*)

Cuando un sitio pequeño es hackeado, sus usuarios y contraseñas terminan publicados. El atacante los prueba **en todos los demás sitios**: correo, bancos, redes sociales. Si repetiste la contraseña, cae todo.

```python
filtrado = {"ana@correo.com": "gato123"}
mis_cuentas = {"correo": "gato123", "banco": "gato123", "juegos": "Xq8!..."}
en_riesgo = [s for s, c in mis_cuentas.items() if c in filtrado.values()]
print("cambiar ya:", en_riesgo)
```

La defensa: **una contraseña distinta por sitio**. Imposible de recordar… salvo con un gestor.

## Fuerza bruta en línea vs. fuera de línea

- **En línea**: el atacante prueba en el formulario de login. Lento, y el sitio puede bloquear tras varios fallos (como en el ejercicio de M00).
- **Fuera de línea**: el atacante robó la base de datos con los hashes y prueba en su propia máquina, sin límites. Aquí solo te salva una contraseña larga y un hash lento (lo verás en M06).
