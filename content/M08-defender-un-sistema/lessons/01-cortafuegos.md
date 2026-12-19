# Cortafuegos

Un **cortafuegos** (*firewall*) decide qué paquetes pasan y cuáles no, según una lista de **reglas**. Puede vivir en el router, en un aparato dedicado o en tu propia computadora.

## Cómo se leen las reglas

Cada regla dice qué hacer (`permitir` o `bloquear`) con los paquetes que cumplen ciertas condiciones: puerto, protocolo, IP de origen. Lo importante:

1. Las reglas se revisan **en orden**, de arriba hacia abajo.
2. **La primera que coincide decide**; las demás ya no se miran.
3. Si ninguna coincide, se aplica la **política por defecto**.

```
1. permitir  puerto 443        (web cifrada para todos)
2. permitir  puerto 22  desde 10.0.0.0/8   (SSH solo desde adentro)
3. bloquear  puerto 22         (SSH desde afuera, no)
por defecto: bloquear
```

El orden importa: si la regla 3 estuviera primero, ni los de adentro podrían usar SSH.

```python
reglas = [("permitir", 443), ("bloquear", 22), ("permitir", 80)]
def decidir(puerto, defecto="bloquear"):
    for accion, p in reglas:
        if p == puerto:
            return accion
    return defecto
for puerto in (443, 22, 3389):
    print(puerto, decidir(puerto))
```

## Lista blanca o lista negra

- **Por defecto bloquear** (lista blanca): solo pasa lo que permitiste explícitamente. Más seguro: lo que olvidaste queda cerrado. Es el principio de **falla segura**.
- **Por defecto permitir** (lista negra): pasa todo menos lo que bloqueaste. Cómodo, pero cada servicio nuevo queda expuesto hasta que alguien se acuerde.

## Lo que un cortafuegos no hace

No revisa si el contenido es malicioso (para eso hay otros sistemas) ni protege de lo que tú mismo dejaste entrar: si permites el puerto 443 y tu servidor web tiene una vulnerabilidad, el atacante entra por ahí.
