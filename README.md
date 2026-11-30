# Web de Gabriela Cohen Hernández

Portfolio académico de odontología. Web estática: HTML + CSS + JavaScript, sin backend.

## Estructura

```
index.html          Página principal (textos, SEO y secciones)
css/styles.css      Estilos. Los colores se cambian en :root, arriba del todo
js/main.js          Menú móvil, carga de casos, filtros y comparador antes/después
data/casos.json     LOS CASOS. Cada caso es un bloque { ... }
img/                Foto de Gabriela, favicon e imágenes de los casos (img/casos/)
robots.txt          Para buscadores
sitemap.xml         Para buscadores
```

## Verla en local

`main.js` lee `data/casos.json` con `fetch`, y el navegador lo bloquea si abres
`index.html` con doble clic. Usa la extensión **Live Server** de VS Code:
clic derecho en `index.html` → *Open with Live Server*.

## Añadir un caso (a mano)

1. Copia las fotos a `img/casos/` (mejor .jpg de unos 1200 px de ancho).
2. Añade un bloque en `data/casos.json`:

```json
{
  "titulo": "Nombre del caso",
  "categoria": "Estética",
  "fecha": "2026-11",
  "descripcion": "Breve explicación.",
  "tratamiento": "Qué se hizo",
  "antes": "img/casos/mi-caso-antes.jpg",
  "despues": "img/casos/mi-caso-despues.jpg"
}
```

- Las categorías nuevas crean su botón de filtro automáticamente.
- Si solo hay una foto, deja solo `despues` (o solo `antes`).
- Más adelante habrá un panel para que Gabriela suba casos sin tocar código.

## Pendiente: buscar "CAMBIAR" en el proyecto

- Texto de "Sobre mí", universidad, email y redes.
- Dominio: sustituir `https://www.tudominio.com/` en `index.html`, `robots.txt` y `sitemap.xml`.
- Enlaces a sus perfiles en `"sameAs"` (datos estructurados de `index.html`).
