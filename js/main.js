/* =========================================================
   Web de Gabriela Cohen Hernández · lógica
   1. Menú móvil y cabecera
   2. Carga de casos desde data/casos.json
   3. Filtros por categoría
   4. Comparador antes / después
   ========================================================= */

/* ---------- 1. Menú móvil y cabecera ---------- */
const header = document.getElementById('header');
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');

navToggle.addEventListener('click', () => {
  const abierto = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', abierto);
  header.classList.toggle('menu-open', abierto);
});

// Al pulsar un enlace del menú en móvil, se cierra
nav.querySelectorAll('a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
    header.classList.remove('menu-open');
  });
});

// Fondo en la cabecera al hacer scroll
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
});

document.getElementById('year').textContent = new Date().getFullYear();


/* ---------- 2. Carga de casos ---------- */
const grid = document.getElementById('casesGrid');
const filtersBox = document.getElementById('filters');
let todosLosCasos = [];

// Evita que un texto con < o > rompa el HTML
function escapar(texto = '') {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// "2026-05-14" o "2026-05" -> "mayo 2026"
function formatearFecha(fecha) {
  if (!fecha) return '';
  const [anio, mes] = fecha.split('-');
  if (!mes) return anio;
  const d = new Date(Number(anio), Number(mes) - 1);
  return d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
}

function htmlImagen(caso) {
  // Con foto de antes y de después -> comparador
  if (caso.antes && caso.despues) {
    return `
      <div class="ba">
        <img src="${escapar(caso.despues)}" alt="Después: ${escapar(caso.titulo)}" loading="lazy">
        <img src="${escapar(caso.antes)}" alt="Antes: ${escapar(caso.titulo)}" class="ba__before" loading="lazy">
        <span class="ba__label ba__label--before">Antes</span>
        <span class="ba__label ba__label--after">Después</span>
        <input type="range" min="0" max="100" value="50" class="ba__range"
               aria-label="Comparar antes y después de ${escapar(caso.titulo)}">
        <span class="ba__handle"></span>
      </div>`;
  }
  // Con una sola foto
  const unica = caso.despues || caso.antes;
  if (unica) {
    return `<img src="${escapar(unica)}" alt="${escapar(caso.titulo)}" class="case__single" loading="lazy">`;
  }
  return '';
}

function htmlCaso(caso) {
  return `
    <article class="case">
      ${htmlImagen(caso)}
      <div class="case__body">
        <div class="case__meta">
          <span class="case__tag">${escapar(caso.categoria)}</span>
          <span class="case__date">${escapar(formatearFecha(caso.fecha))}</span>
        </div>
        <h3 class="case__title">${escapar(caso.titulo)}</h3>
        <p class="case__desc">${escapar(caso.descripcion)}</p>
        ${caso.tratamiento ? `<p class="case__treatment"><strong>Tratamiento:</strong> ${escapar(caso.tratamiento)}</p>` : ''}
      </div>
    </article>`;
}

function pintarCasos(casos) {
  if (casos.length === 0) {
    grid.innerHTML = '<p class="cases__loading">Todavía no hay casos en esta categoría.</p>';
    return;
  }
  grid.innerHTML = casos.map(htmlCaso).join('');
  activarComparadores();
}

async function cargarCasos() {
  try {
    const respuesta = await fetch('data/casos.json', { cache: 'no-cache' });
    if (!respuesta.ok) throw new Error(respuesta.status);
    const datos = await respuesta.json();

    // Más recientes primero
    // El panel guarda los casos como una lista: [ {caso}, {caso}, ... ]
    const lista = Array.isArray(datos) ? datos : (datos.casos || []);

    // Orden: primero los destacados y, dentro de cada grupo, el mismo orden
    // que tienen en el panel (Gabriela los ordena allí)
    todosLosCasos = [
      ...lista.filter(c => c.destacado),
      ...lista.filter(c => !c.destacado)
    ];

    pintarFiltros();
    pintarCasos(todosLosCasos);
  } catch (error) {
    console.error('Error cargando los casos:', error);
    grid.innerHTML = `
      <p class="cases__error">
        No se han podido cargar los casos. Si estás abriendo el archivo directamente,
        ábrelo con la extensión Live Server de VS Code.
      </p>`;
  }
}


/* ---------- 3. Filtros ---------- */
function pintarFiltros() {
  // Categorías sin repetir, en el orden en que aparecen
  const categorias = [...new Set(todosLosCasos.map(c => c.categoria).filter(Boolean))];
  if (categorias.length < 2) return; // con una sola categoría no hace falta filtrar

  const botones = ['Todos', ...categorias];
  filtersBox.innerHTML = botones.map((cat, i) => `
    <button class="filter ${i === 0 ? 'is-active' : ''}" data-cat="${escapar(cat)}" role="tab">
      ${escapar(cat)}
    </button>`).join('');

  filtersBox.addEventListener('click', e => {
    const boton = e.target.closest('.filter');
    if (!boton) return;
    filtersBox.querySelectorAll('.filter').forEach(b => b.classList.remove('is-active'));
    boton.classList.add('is-active');

    const cat = boton.dataset.cat;
    pintarCasos(cat === 'Todos' ? todosLosCasos : todosLosCasos.filter(c => c.categoria === cat));
  });
}


/* ---------- 4. Comparador antes / después ---------- */
function activarComparadores() {
  grid.querySelectorAll('.ba').forEach(ba => {
    const range = ba.querySelector('.ba__range');
    // El valor del range (0-100) mueve la variable CSS --pos
    range.addEventListener('input', () => {
      ba.style.setProperty('--pos', range.value + '%');
    });
  });
}

cargarCasos();
