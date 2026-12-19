# Pensar como atacante (con permiso)

Para defender bien hay que imaginar cómo atacaría alguien. A eso se le llama **modelo de amenazas**, y se arma con cuatro preguntas:

1. **¿Qué estoy protegiendo?** (los activos)
2. **¿De quién?** Un compañero curioso no es lo mismo que un grupo criminal con dinero.
3. **¿Qué pasa si falla?** (el impacto)
4. **¿Cuánto esfuerzo vale la pena?** Proteger un diario personal no exige lo mismo que un banco.

## La superficie de ataque

La **superficie de ataque** es la suma de todos los puntos por donde alguien podría entrar: cada cuenta, cada programa instalado, cada puerto abierto en la red, cada persona que puede ser engañada. Una regla de oro:

> Lo que no usas, apágalo. Cada servicio de más es una puerta de más.

```python
servicios = {"web": True, "ssh": True, "impresora": False, "ftp": True}
abiertos = [nombre for nombre, activo in servicios.items() if activo]
print("puertas abiertas:", len(abiertos))
print(", ".join(abiertos))
```

## Principios que vas a ver una y otra vez

- **Mínimo privilegio**: cada usuario y programa tiene solo los permisos que necesita.
- **Defensa en profundidad**: varias capas; si una falla, la siguiente frena al atacante.
- **Falla segura**: si algo se rompe, que quede cerrado, no abierto.
- **No confíes en la entrada**: todo lo que viene de afuera puede ser malicioso.
- **La seguridad por oscuridad no basta**: esconder cómo funciona algo no lo vuelve seguro.

## La ética no es opcional

Atacar un sistema sin permiso es un **delito** en casi todos los países, aunque "solo estés probando". En este curso todo ataque se practica sobre:

- lo **simulado** dentro de la plataforma (la terminal falsa, las bases de datos de juguete), o
- sitios **hechos para practicar** (picoCTF, OverTheWire), que te dan permiso explícito.

La diferencia entre un *hacker ético* y un delincuente no es la técnica: es el **permiso** por escrito y la intención de reportar lo que encuentra.
