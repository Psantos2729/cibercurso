# El módulo ipaddress
lección: M02-L03

```
import ipaddress
red = ipaddress.ip_network("10.1.0.0/28")
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `ipaddress.ip_address("10.1.0.9") in red` | `True` | ¿esta IP está en la red? |
| `red.num_addresses` | `16` | cuántas direcciones tiene |
| `int(ipaddress.ip_address("0.0.1.4"))` | `260` | de IP a número |
| `str(ipaddress.ip_address(260))` | `'0.0.1.4'` | de número a IP |
