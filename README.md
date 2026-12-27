# Mis cursos de idiomas

Aprende **portugués** o **chino** desde cero, con explicaciones en español. Es gratis y no hay que registrarse.

## [Abrir la app](https://heeriik.github.io/cursos-idiomas/)

1. Abre el enlace en el móvil o en el ordenador.
2. Elige **Portugués** o **Chino**, arriba.
3. Pulsa el botón naranja para empezar por la lección 1.
4. Cuando termines una lección, pulsa **Marcar como hecha**. Así la app sabe por dónde vas.

Si quieres tenerla como una app más, pulsa **Instalar** y sigue los pasos. No es obligatorio.

## Preguntas frecuentes

**¿Qué voy a aprender?** Portugués de Brasil hasta el nivel B2 y chino, con caracteres simplificados y pinyin, hasta el B1. Son 180 temas por curso y los dos están completos.

**¿Funciona sin internet?** Sí, con las lecciones que ya hayas abierto antes.

**¿Se guarda lo que llevo hecho?** Sí, en el aparato y el navegador que uses. Si cambias de móvil o borras los datos del navegador, empieza de cero.

**¿Qué pasa si fallo una pregunta?** La app la guarda en **Repasar mis fallos** y te la vuelve a poner otros días hasta que la domines.

**¿Puede haber errores?** Sí. Las lecciones las escribe Claude, una inteligencia artificial.

<details>
<summary>Para quien quiera tocar el código</summary>

Es una web estática, sin compilación. Para probarla en local: `python3 -m http.server 8000` y abrir <http://localhost:8000>.

- `index.html`: la página.
- `datos.js`: lee las lecciones, guarda el progreso y ayuda a instalar.
- `lecciones/pt` y `lecciones/zh`: un JSON por tema y un `indice.json` por curso.
- `sw.js` y `manifest.webmanifest`: instalación y uso sin conexión.
- `herramientas/importar.py`: añade temas nuevos y rehace el índice.
- `lib/`: [marked](https://github.com/markedjs/marked) y [DOMPurify](https://github.com/cure53/DOMPurify), con sus licencias.

</details>
