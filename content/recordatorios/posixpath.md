# Unir y limpiar rutas
lección: M13-L02

```
import posixpath
```

| Escribes | Da | Para qué |
| --- | --- | --- |
| `posixpath.join("/web", "img/a.png")` | `'/web/img/a.png'` | une carpeta y archivo |
| `posixpath.normpath("/web/img/../b.txt")` | `'/web/b.txt'` | resuelve los `..` |
| `"/web2/a".startswith("/web")` | `True` | cuidado: la carpeta es otra |
| `"/web2/a".startswith("/web/")` | `False` | con la barra final sí distingue |
