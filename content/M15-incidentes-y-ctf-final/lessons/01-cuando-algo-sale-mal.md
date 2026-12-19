# Cuando algo sale mal

Tarde o temprano, algo falla: una cuenta robada, un equipo con malware, una base de datos expuesta. Un **incidente** no se resuelve improvisando: se sigue un plan. La guía más usada (NIST SP 800-61) lo divide en fases.

## Las fases

1. **Preparación**: antes de que pase nada. Tener respaldos probados (M08), registros activos (M09), contactos y un plan escrito.
2. **Detección y análisis**: notar que algo pasa (una alerta, un usuario que reporta algo raro) y entender qué es, qué tan grave y qué afectó.
3. **Contención**: frenar el daño. Desconectar el equipo infectado de la red, bloquear la cuenta robada, cerrar el puerto.
4. **Erradicación**: sacar al atacante: borrar el malware, cerrar la vulnerabilidad que usó, cambiar todas las contraseñas que pudo ver.
5. **Recuperación**: volver a la normalidad con cuidado: restaurar desde respaldos limpios y vigilar que no regrese.
6. **Lecciones aprendidas**: después, sin buscar culpables: ¿qué falló?, ¿qué detectamos tarde?, ¿qué cambiamos?

El orden importa. Un error típico es borrar el malware de inmediato (erradicación) antes de entender qué hizo: se pierden pruebas y el atacante, que dejó otra puerta abierta, vuelve.

## Triage: qué atender primero

Con varias alertas a la vez, se prioriza por **severidad**, combinando el impacto (¿qué tan valioso es lo afectado?) y si el ataque sigue activo. Es la misma lógica de riesgo de M00:

```python
alertas = [("phishing reportado", 2, False), ("ransomware cifrando", 5, True), ("escaneo de puertos", 1, True)]
def severidad(impacto, activo):
    return impacto * 2 + (3 if activo else 0)
for nombre, imp, act in sorted(alertas, key=lambda a: -severidad(a[1], a[2])):
    print(severidad(imp, act), nombre)
```

## Preservar evidencia

Antes de tocar un equipo comprometido, se guarda lo que haga falta para entender el ataque: copias de los registros, una imagen del disco, sus **hashes** (M06) para probar después que no se alteraron. Lo que no se preserva al principio, se pierde.
