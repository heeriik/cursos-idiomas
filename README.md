# Mis cursos de idiomas

Portugués y chino desde cero, explicados en español. Cada curso tiene 180 temas con vocabulario, diálogos, ejercicios con las soluciones ocultas y, salvo en los 28 primeros de chino, un test que se corrige solo.

| Curso | Nivel final | Temas |
|---|---|---|
| Portugués de Brasil | B2 | 180, se añaden de cuatro en cuatro |
| Chino (caracteres simplificados y pinyin) | B1 | 180, completo |

## Usar la app

Es una web estática, sin servidor ni compilación. En GitHub Pages: **Settings > Pages > Deploy from a branch > `main` / `(root)`**.

En Chrome y Edge aparece el botón «Instalar como app». En iPhone: Compartir > Añadir a pantalla de inicio.

Los temas que marcas como hechos se guardan solo en tu navegador, y los que ya has abierto se pueden leer sin conexión.

Para probarla en tu ordenador:

```sh
python3 -m http.server 8000
```

Después abre <http://localhost:8000>. Abrir `index.html` con doble clic no funciona, porque el navegador no deja leer las lecciones así.

## Cómo está hecha

- `index.html`: la página.
- `datos.js`: lee las lecciones y guarda el progreso.
- `lecciones/pt` y `lecciones/zh`: un JSON por tema y un `indice.json` por curso.
- `sw.js` y `manifest.webmanifest`: instalación y uso sin conexión.
- `herramientas/importar.py`: añade los temas nuevos y rehace el índice, sin tocar los que ya existen.
- `lib/`: [marked](https://github.com/markedjs/marked) y [DOMPurify](https://github.com/cure53/DOMPurify), con sus licencias.

Las lecciones las escribe Claude y pueden tener errores.
