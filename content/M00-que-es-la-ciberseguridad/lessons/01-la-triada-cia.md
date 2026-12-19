# La tríada CIA

La ciberseguridad protege **información** y **sistemas** contra quien quiera usarlos sin permiso. Casi todo lo que vas a estudiar en este curso cabe en tres palabras, que en inglés forman la sigla **CIA** (no tiene nada que ver con la agencia):

| Propiedad | Pregunta | Se rompe cuando… |
| --- | --- | --- |
| **Confidencialidad** | ¿Solo la ven quienes deben? | alguien lee tus notas, tu contraseña o tus chats |
| **Integridad** | ¿Nadie la cambió sin permiso? | alguien modifica una nota en el sistema del colegio |
| **Disponibilidad** | ¿Está ahí cuando la necesito? | la plataforma se cae el día de la entrega |

Un mismo ataque puede romper varias a la vez: un programa que cifra tu disco para pedir rescate (ransomware) ataca la **disponibilidad**, y si además se lleva copias de tus archivos, también la **confidencialidad**.

## Activos, amenazas y vulnerabilidades

- Un **activo** es lo que vale la pena proteger: tus cuentas, tus fotos, el servidor de notas.
- Una **amenaza** es quien o qué puede causar daño: un ladrón de cuentas, un virus, un corte de luz.
- Una **vulnerabilidad** es la debilidad que la amenaza aprovecha: una contraseña repetida, un programa sin actualizar.

Sin vulnerabilidad, la amenaza no logra nada. Por eso gran parte del trabajo defensivo es **encontrar y cerrar vulnerabilidades** antes que el atacante.

## El riesgo

No se puede proteger todo al máximo, así que se prioriza con el **riesgo**. Una forma sencilla, la que usan muchas guías (como la NIST SP 800-30), es:

> riesgo = probabilidad × impacto

Si cada factor va de 1 a 5, el riesgo va de 1 a 25. Python hace la cuenta sin problema:

```python
probabilidad = 4   # pasa seguido
impacto = 5        # si pasa, es grave
riesgo = probabilidad * impacto
print("riesgo:", riesgo)
if riesgo >= 15:
    print("atenderlo primero")
```

Lo que tiene riesgo alto se atiende primero; lo de riesgo bajo a veces simplemente **se acepta**.

## Las cuatro respuestas al riesgo

1. **Reducir**: poner un control (una contraseña fuerte, una copia de respaldo).
2. **Evitar**: dejar de hacer lo riesgoso (no instalar programas piratas).
3. **Transferir**: que otro cargue con él (un seguro, un proveedor de nube).
4. **Aceptar**: el riesgo es tan bajo que no vale la pena el esfuerzo.
