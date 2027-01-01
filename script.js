/* =====================================================================
   Entregas finales 2026·2 — Carrera de Diseño, Universidad de Chile
   Script del sitio (lo carga index.html). Aquí están la configuración,
   los textos de los proyectos y el funcionamiento de la página.
   ===================================================================== */
{
/* =====================================================================
   CONFIGURACIÓN
   - API_KEY: clave de la API de Google Drive (Google Cloud Console).
     Sin clave, el sitio muestra las fotos de FOLDERS_COPY, más abajo.
   - ROOT_FOLDER_ID: carpeta que contiene una subcarpeta por proyecto.
   - REFRESH_SECONDS: con API_KEY, cada cuánto se vuelven a revisar las
     carpetas para mostrar fotos nuevas sin recargar la página.
   ===================================================================== */
const CONFIG = {
  API_KEY: 'AIzaSyD-2SWPdAJJ3EqTU7S4Yb8i-r7mdfbALHc',
  ROOT_FOLDER_ID: '1dacQvPqcHzWvqYaDL1x7a6xLs3THraPi',
  REFRESH_SECONDS: 60
};

/* =====================================================================
   TEXTOS DE LA PÁGINA (tomados de la planilla el 18-12-2026)
   Edítalos directamente aquí.
   - PURPOSE: propósito formativo de cada nivel; se muestra en todos los
     proyectos de ese nivel.
   - PROJECTS: un bloque por proyecto, ordenado por "numero".
       codigo       inicio del nombre de su carpeta en Drive (de ahí salen las fotos)
       nivel        debe coincidir con una clave de PURPOSE; también arma los filtros
       numero       número grande del bloque y orden en el índice
       nombre       título del bloque
       descripcion  texto bajo el propósito
     Campos opcionales: proposito (reemplaza el del nivel solo en ese
     proyecto) y estudiantes.
   ===================================================================== */

const PURPOSE = {
  'Proyecto I':   'Aprender a mirar: observar, conceptualizar y representar relaciones entre personas y entornos para concebir sistemas visuales y objetuales simples, con respeto por la diversidad.',
  'Proyecto II':  'Diseñar la relación: problematizar contextos y prácticas cotidianas para detectar necesidades y formalizar artefactos, interacciones y sistemas comunicacionales de baja complejidad entre distintos actores.',
  'Proyecto III': 'El método: aplicar la metodología del diseño para detectar necesidades y plantear, junto a comunidades diversas, propuestas de complejidad baja-media con control básico de recursos.',
  'Proyecto IV':  'Resolver el encargo: consolidar la metodología en propuestas de complejidad media para contextos comunitarios diversos y multiescalares, integrando oficios, restricciones productivas y control básico de recursos.',
  'Proyecto V':   'Cómo se hace: desarrollar propuestas de complejidad media-alta, con énfasis en morfología y técnica, fundamentadas en investigación, validadas experimentalmente y con alta factibilidad tecnológico-productiva.',
  'Proyecto VI':  'Por qué funciona: desarrollar propuestas de alta complejidad con enfoque sistémico, validando en entornos reales su desempeño, su impacto social y cultural, y su factibilidad.',
  'Proyecto VII': 'Hacer que pase: consolidar y gestionar propuestas de alta complejidad con contrapartes externas multidisciplinarias, apertura a la retroalimentación, documentación ejecutable y factibilidad integral, como antesala de la Práctica Laboral.'
};
   
const PROJECTS = [
  {codigo:'AUD10001-1',     nivel:'Proyecto I',     numero:'01', nombre:'INICIO',                   descripcion:'Sección a cargo del Prof. Daniel Ferrera'},
  {codigo:'AUD10001-2',     nivel:'Proyecto I',     numero:'02', nombre:'MONÓCULOS',                descripcion:'Sección a cargo de la docente Paula Ron'},
  {codigo:'AUD20001-1',     nivel:'Proyecto II',    numero:'03', nombre:'INFUSIONES',               descripcion:'Sección a cargo del Prof. Christian Basáez'},
  {codigo:'AUD20001-2',     nivel:'Proyecto II',    numero:'04', nombre:'RITUALES',                 descripcion:'Sección a cargo de la Prof. Andrea Meza'},
  {codigo:'AUD20001-3',     nivel:'Proyecto II',    numero:'05', nombre:'MADERA',                   descripcion:'Sección a cargo del Prof. Mauricio Vico'},
  {codigo:'AUD30001-1',     nivel:'Proyecto III',   numero:'06', nombre:'LETREROS',                 descripcion:'Sección a cargo de la Prof. Simoné Malacchini'},
  {codigo:'AUD30001-2',     nivel:'Proyecto III',   numero:'07', nombre:'PROPUESTA CELEBRATIVA',    descripcion:'Sección a cargo de la Prof. Macarena Becas'},
  {codigo:'AUD40001-1',     nivel:'Proyecto IV',    numero:'08', nombre:'VITRALES',                 descripcion:'Sección a cargo del Prof. René Perea'},
  {codigo:'AUD40001-2',     nivel:'Proyecto IV',    numero:'09', nombre:'OFICIOS',                  descripcion:'Sección a cargo del docente Marcos Calderón'},
  {codigo:'AUD40001-3',     nivel:'Proyecto IV',    numero:'10', nombre:'ROTOSCOPIA',               descripcion:'Sección a cargo del docente Ricardo Castro'},
  {codigo:'AUD40001-4',     nivel:'Proyecto IV',    numero:'11', nombre:'CONTENEDORES',             descripcion:'Sección a cargo de la Prof. Clarisa Menteguiaga'},
  {codigo:'AUD5I001-1',     nivel:'Proyecto V',     numero:'12', nombre:'INDUMENTARIA',             descripcion:'Sección a cargo de la docente Paulina Mella'},
  {codigo:'AUD5I001-2',     nivel:'Proyecto V',     numero:'13', nombre:'ANDADOR',                  descripcion:'Sección a cargo del Prof. Sergio Donoso'},
  {codigo:'AUD5V001-1',     nivel:'Proyecto V',     numero:'14', nombre:'CIENCIA ANIMADA',          descripcion:'Sección a cargo del Prof. Sebastián Pagueguy'},
  {codigo:'AUD6I001-1',     nivel:'Proyecto VI',    numero:'15', nombre:'SINGULAR COFFEE',          descripcion:'Sección a cargo del docente Carlos Román'},
  {codigo:'AUD6V001-1',     nivel:'Proyecto VI',    numero:'15', nombre:'ORGANIZACIONES',           descripcion:'Sección a cargo de la docente Mariana Muñoz'},
  {codigo:'AUD7I001-1',     nivel:'Proyecto VII',   numero:'16', nombre:'JUEGOS',                   descripcion:'Sección a cargo de la docente Patricia Campos'},
  {codigo:'AUD7I001-2',     nivel:'Proyecto VII',   numero:'17', nombre:'ELECTRO-MOVILIDAD',        descripcion:'Sección a cargo del Prof. Mauricio Tapia'},
  {codigo:'AUD7V001-1',     nivel:'Proyecto VII',   numero:'18', nombre:'VINOS',                    descripcion:'Sección a cargo de la Prof. Gabriela Pradenas'}
];

/* Copia de respaldo de las carpetas con fotos (revisada en Drive el 18-12-2026, 22:45).
   Se usa solo si no hay API_KEY o si Drive no responde.
   Las carpetas sin fotos no necesitan estar aquí: su bloque sale en gris. */
const FOLDERS_COPY = [
  ['AUD10001-1--Proyecto-I--Ferrera','1d_IHxaLxG-bVydtu1Hwdt44tXvIKDio0',[
    ['01.jpg','1ZKXD3cc3w_MmlmCLMt9oaF3ERSEOtE6B']]],
  ['AUD20001-1--Proyecto-II--Basaez','1WVqCZof3gkxrJquFKOSjR2cPPxxTF0ld',[
    ['01.jpg','11vJxnFKRzXRd_Y-LS_Z2AJzF58Wd0RaO'],['02.jpg','1blCDHZVWoxe3u_qaghthI6yc-yrSkrjM']]],
  ['AUD20001-2--Proyecto-II--Meza','1eskvV-pWdNuGTSDlAs1SbhfzuC9lEtcF',[
    ['01.jpg','1b9HZOmo3MAtiwjUWZoOvbVaOESwO82KR'],['02.jpg','1v-L704g3SyoXQ209MwgGdPYOJQyFXfDM'],['03.jpg','1WjJ0_hji4beooDGF-1CEB5X4Mt_3rjrb']]],
  ['AUD20001-3--Proyecto-II--Vico','1U77GGKXfjDfXiYAfW5NqSepmF-yeNuAw',[
    ['01.jpg','1DVl7w69LXfnxTESL7WdQMxJADQAD-uyC']]],
  ['AUD40001-1--Proyecto-IV--Perea','1LjXlFd2dImGLw1-k5J1sYwHU2wfNeH2_',[
    ['01.jpg','1CVOPUS92N2eW8ltCSsWwRqiF6OXArcM9']]],
  ['AUD5I001-1--Proyecto-V--Mella','1VyJ1qVjcVRRbguElRILtbzEld2xHYz3f',[
    ['01.jpg','1N9rSf6b6V-b17nT-tkccuGFYNuaJbvuA'],['02.jpg','1WYxQze8S44j6dzFqY2V2CK1Hyh0aZUil'],['03.jpg','1TF-TPcYhL6sXEt_JLe4v2WJ5dNQNH1kr'],['04.jpg','1c5nQNGG7VbBH1AEnQjyrYN9enMX5kZUs'],['05.jpg','1UWOcufBtPiMr17meQOe8FBaXNf4UP1Zl'],['06.jpg','1SXYvoGb-IOf12xRAnC4kuLb8mI4-swiW'],['07.jpg','18xXgdcIFpPdEAYqwDnn91Tly8DdX8ogb']]],
  ['AUD5I001-2--Proyecto-V--Donoso','1TBbSEb3c9xL0Y9ge_ZkPOmcDh9UwKO60',[
    ['01.jpg','1TXZWHLlSywTWfPV2GrNYtVbnNPVIrZ9Z'],['02.jpg','1lfdDeWChkKZ_6nngoQRnS-Uk17DCmIh9'],['03.jpg','1dC_Kq-fi1FlWoZFJMJGbpN5zryE_67Hv'],['04.jpg','1k5UJgAFSYmRVzlkaAzLS7Ta6y6lt_Tix'],['05.jpg','1HBA5hq4mGNNXKCisfxCVn15pQWJBCiS2'],['06.jpg','1bpy-DPyNATv7D2wmKPHnHlE2k4kvKbcL'],['07.jpg','1H8nxftsaJOFDKpvdKVXItzp6iFhtsnrH'],['08.jpg','1VpC9ekoabj91V9MVkMIxaiM75YOizX4L'],['09.jpg','182yB8TMhvjrHxFQMZQD-trhkDYqvQAQR']]],
  ['AUD6I001-1--Proyecto-VI--Roman','1jXZn0qXJyJg5kNAn9VRAptW4qP3YfJd8',[
    ['01.jpg','1SdE7FwHuEHiwpdZ8_LAdzAt_EnM8RqhF'],['02.jpg','1BgJVAl39gQePMPq2hNCA4xDrFtWIGamA'],['03.jpg','1PLt1IuhorH6OF5aZqo5wlq0vSHzlZFmh'],['04.jpg','1szzxeDSPkeWJ79Xhfmi_TZJgIajMieVp'],['05.jpg','1h96RDwWDFRucFN6CPVrPxjyyzJDwR-Nu'],['06.jpg','13NCQrkldcyEz47Z2uN8rkFuT10OO54Uo'],['07.jpg','19vO7IUJGc1-JARlW_ROouIlbxqCy3sdk']]],
  ['AUD7I001-1--Proyecto-VII--Campos','1VgQv2q1KH66jcaovGlKqilD-zzdMx_LM',[
    ['01.jpg','1ibRdiCFVFJiapj5uGyATgQIE8eMdMv5G'],['02.jpg','1uyCJZDQzjKFK9Gp6X-6XgV1pjcHcWDo-'],['03.jpg','1myojYbrOksvuISin2LWF6Vuvs936myZM'],['04.jpg','1QQRjCXpT_hnr5xkBP8NIejRJKVag2xDO'],['05.jpg','1L8yxiU2B74e0ymy73zn5UshYHIAvxBm0'],['06.jpg','1SK-b1B91NW7ufsYIBwzyLNQYCwM4Q9oI']]],
  ['AUD7I001-2--Proyecto-VII--Tapia','1ZGW22JND2QSXE3p6SD44XYQAETMxClXv',[
    ['01.jpg','1UmVLG_p4alKMxobPviTdsxe-a3gmPa5-'],['02.jpg','120iRUDYFxuWkJJpZg1F6ndZo_h1PvAIm'],['03.jpg','1DBiEC6CjOEA9TFUWsT-5OdzyfcW0hTL3'],['04.jpg','18rWZ2SaWrDnEQU8mmGaLS4D3Z9Wcp8Zq'],['05.jpg','18-C3Uheydx8qNcPG_dmC9aw4Qa8K565Z'],['06.jpg','1OuR4ZZ1dnv9J3Ltaa-_74DkDXvYO-h0y'],['07.jpg','1SCdkg4F12Jb3nvOpSYEjHPwP_GtXcjx6'],['08.jpg','1rfdkBSL5Rlf_vi-hcXBNOJbYjOMiWmpP']]],
  ['AUD7V001-1--Proyecto-VII--Pradenas','1rHtrfA5TqPwy7YG092ln9uE8jNe7Nuw-',[
    ['01.jpeg','1WRYTN-dkVL06Y-Upy-7Lve18D4IyfqNi'],['02.jpeg','17EuEeOfo5OBF2d7Zzoii_VaJEimjbqkd'],['03.jpeg','1YdbeDBBEBT_cljOLPxTJmbXTbDwp8VrX'],['04.jpeg','1MHR03STAOZy4Y26Vc-zKAqak3wQ7KY3Y'],['06.jpeg','1LdNSsgQ-GqK8KKzTBDKm1naBrbeMLeF8'],['07.jpeg','1zZk0p8yd58lNkMHGtZf7PkAArPt8g5rX'],['08.jpeg','1gZCjo_T0FaBhwnTXkta6B52VhzitqnIt'],['09.jpeg','1f3ysGcgSRdQoIZXwy9Z2cVa8ZJqF2qOl'],['10.jpeg','16SUsJ1adBw7QQBd_aUA-3kuOHfrQyJC6'],['30.jpeg','1iKc6fmUl6TN_5OIELE2IVKWou3ztuBCZ'],['31.jpeg','18YEI6Pgj_UUTqzCLLXp8Bm52nwPDXQ0Q'],['32.jpeg','1RumqikbdzqtrpxDc725g2VI0b5urn_R-'],['33.jpeg','1UojLJjt77Q5BnF9kelvEQiQwTT07AoSn'],['34.jpeg','1tFg5iGYQV5V7hQn_6hdOzAi3Potgu82o']]]
].map(([name,id,files]) => ({name, id, files: files.map(([name,id]) => ({name,id}))}));

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s_]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
const codeOf = s => norm(String(s||'').split('--')[0]);
/* Dos direcciones de Google para la misma foto. Si una falla (Google limita
   las peticiones cuando se piden muchas fotos a la vez), se prueba la otra
   y se reintenta con pausas crecientes. */
const SOURCES = [
  (id, w) => `https://lh3.googleusercontent.com/d/${id}=w${w}`,
  (id, w) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`
];
const RETRIES = 3;
const bad = new Set();   // fotos que no cargaron: se quitan de la página
const img = (id, w) => SOURCES[0](id, w);
function retrying(im, id, w, onFail){
  let n = 0;
  const t = im._load = (im._load || 0) + 1;      // ignora reintentos de una foto anterior
  im.onerror = () => {
    if (t !== im._load) return;
    if (++n > RETRIES){ im.onerror = null; im.removeAttribute('src'); onFail && onFail(); return }
    setTimeout(() => { if (t === im._load) im.src = SOURCES[n % SOURCES.length](id, w) + (n > 1 ? (n % 2 ? '&' : '?') + 'r=' + n : '') }, 600 * n);
  };
  im.src = SOURCES[0](id, w);
}
const pad2 = n => String(n).padStart(2,'0');
const IMG_RE = /\.(jpe?g|png|webp|gif)$/i;
const HOLDS = 4;   // bloques grises por proyecto sin fotos

/* ---------- lectura de datos ---------- */
async function driveList(q){
  const out = []; let pageToken = '';
  do {
    const params = new URLSearchParams({q, key: CONFIG.API_KEY, pageSize: '1000',
      fields: 'nextPageToken,files(id,name,mimeType)', supportsAllDrives: 'true', includeItemsFromAllDrives: 'true'});
    if (pageToken) params.set('pageToken', pageToken);
    const r = await fetch('https://www.googleapis.com/drive/v3/files?' + params);
    if (!r.ok) throw new Error('Drive respondió ' + r.status);
    const j = await r.json();
    out.push(...(j.files || [])); pageToken = j.nextPageToken || '';
  } while (pageToken);
  return out;
}
async function readDrive(){
  const folders = await driveList(`'${CONFIG.ROOT_FOLDER_ID}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`);
  return Promise.all(folders.map(async f => ({
    name: f.name, id: f.id,
    files: (await driveList(`'${f.id}' in parents and mimeType contains 'image/' and trashed=false`))
             .map(x => ({name: x.name, id: x.id, mime: x.mimeType}))
  })));
}

async function readFolders(){
  if (CONFIG.API_KEY){
    try{ return await readDrive() }
    catch(e){ console.warn('No se pudo leer Drive; se usa la copia de respaldo.', e) }
  }
  return FOLDERS_COPY;
}

/* Un bloque por proyecto, ordenado por "numero".
   Las fotos se buscan en la carpeta cuyo nombre empieza con el mismo código. */
function build(list, folders){
  const byCode = new Map(folders.map(f => [codeOf(f.name), f]));
  return list
    .map((r, i) => ({r, i, n: parseInt(r.numero, 10)}))
    .sort((a,b) => (isNaN(a.n) ? 1e9 + a.i : a.n) - (isNaN(b.n) ? 1e9 + b.i : b.n))
    .map(({r}, i) => {
      const code = String(r.codigo).split('--')[0].trim(), f = byCode.get(norm(code));
      return {
        code, slug: 'p-' + norm(code),
        num: r.numero ? pad2(r.numero) : pad2(i + 1),
        title: r.nombre || code,
        course: r.nivel || '',
        meta: {purpose: r.proposito || PURPOSE[r.nivel] || '', desc: r.descripcion || '', students: r.estudiantes || ''},
        images: (f?.files || []).filter(x => (IMG_RE.test(x.name) || /^image\//.test(x.mime||'')) && !bad.has(x.id))
                  .sort((a,b) => a.name.localeCompare(b.name, 'es', {numeric:true}))
      };
    });
}

/* ---------- render ---------- */
let state = {projects: [], filter: ''}, sig = '';

function ticketHTML(p){
  const m = p.meta, has = m.purpose || m.desc;
  return `
          <h4>${esc(p.course || 'Proyecto')}</h4>
          ${has ? `
            ${m.purpose ? `<p class="label">Propósito formativo</p>` : ''}
            ${m.purpose ? `<p class="purpose">${esc(m.purpose)}</p>` : ''}
            ${m.desc ? `<p>${esc(m.desc)}</p>` : ''}`
          : `<p class="empty">Descripción pendiente.</p>`}
          <dl>
            ${m.students ? `<dt>Estudiantes</dt><dd>${esc(m.students)}</dd>` : ''}
            <dt>Código</dt><dd>${esc(p.code)}</dd>
          </dl>`;
}

function galleryHTML(p, i){
  if (!p.images.length) return `
          <div class="rail" aria-label="Fotos de ${esc(p.title)} en preparación">
            ${Array.from({length: HOLDS}, (_, j) => `<div class="hold" aria-hidden="true">${j ? '' : 'Fotos en preparación'}</div>`).join('')}
          </div>`;
  return `
          <div class="rail" tabindex="0" aria-label="Imágenes de ${esc(p.title)}">
            ${p.images.map((x,j) => `<figure><img data-id="${esc(x.id)}" data-w="1200" data-name="${esc(x.name)}" alt="${esc(p.title)} — imagen ${j+1}" loading="lazy"></figure>`).join('')}
          </div>
          <div class="gnav"><button type="button" data-dir="-1" aria-label="Anterior">←</button><button type="button" data-dir="1" aria-label="Siguiente">→</button><span>${p.images.length} imágenes · desliza o usa las flechas</span></div>`;
}

function render(projects){
  state.projects = projects;
  const courses = [...new Set(projects.map(p => p.course).filter(Boolean))];
  if (!courses.includes(state.filter)) state.filter = '';

  $('#navCount').textContent = pad2(projects.length);

  $('#track').innerHTML = projects.map((p, i) => `
    <a class="card${p.images.length ? '' : ' empty'}" href="#${p.slug}" data-c="${esc(p.course)}" data-i="${i}">
      ${p.images.length ? `<img alt="" loading="lazy">` : ''}
      <span class="cn">${esc(p.num)}</span>
      <span class="ct disp">${esc(p.title)}</span>
    </a>`).join('');

  $('#filters').innerHTML = ['', ...courses].map(c =>
    `<button type="button" data-f="${esc(c)}" aria-pressed="${c === state.filter}">${esc(c || 'Todos')}</button>`).join('');

  $('#list').innerHTML = projects.map(p => `
    <li data-c="${esc(p.course)}"><a href="#${p.slug}" data-i="${projects.indexOf(p)}"${p.images.length ? ` data-peek="${img(p.images[0].id, 600)}"` : ''}>
      <span class="n">${esc(p.num)}</span>
      <span class="t disp">${esc(p.title)}</span>
      <span class="m">${esc(p.course)}<br>${esc(p.code)}</span>
    </a></li>`).join('');

  $('#proyectos').innerHTML = projects.map((p,i) => `
    <article class="proj" id="${p.slug}" data-c="${esc(p.course)}" data-i="${i}">
      <header class="ph">
        <span class="num" aria-hidden="true">${esc(p.num)}</span>
        <h3 class="disp">${esc(p.title)}</h3>
        <div class="tags">
          <span>${esc(p.code)}</span>
          ${p.course ? `<span>${esc(p.course)}</span>` : ''}
          <span>${p.images.length ? p.images.length + ' imágenes' : 'Fotos en preparación'}</span>
        </div>
      </header>
      <div class="pb">
        <aside class="ticket">${ticketHTML(p)}</aside>
        <div class="gal">${galleryHTML(p, i)}</div>
      </div>
    </article>`).join('');

  // galerías: cada foto con reintentos; la que no carga se quita
  document.querySelectorAll('.rail img[data-id]').forEach(im => {
    const box = im.parentElement, p = state.projects[+im.closest('.proj').dataset.i];
    im.onload = () => { im.classList.add('ok'); if (im.naturalWidth) box.style.setProperty('--ar', `${im.naturalWidth}/${im.naturalHeight}`) };
    retrying(im, im.dataset.id, im.dataset.w, () => dropImage(p, im.dataset.id));
  });
  // portadas de la franja: siempre la primera foto que sí carga
  projects.forEach(loadCover);

  applyFilter();
}

/* Quita una foto que no cargó y deja todo lo que depende de ella al día */
function dropImage(p, id){
  if (bad.has(id)) return;
  bad.add(id);
  console.warn('Foto quitada porque no cargó:', p.images.find(x => x.id === id)?.name, id);
  p.images = p.images.filter(x => x.id !== id);
  const i = state.projects.indexOf(p), art = document.querySelector(`.proj[data-i="${i}"]`);
  if (art){
    art.querySelector(`.rail img[data-id="${CSS.escape(id)}"]`)?.parentElement.remove();
    const n = p.images.length;
    art.querySelector('.tags span:last-child').textContent = n ? n + ' imágenes' : 'Fotos en preparación';
    if (n) art.querySelector('.gnav span').textContent = n + ' imágenes · desliza o usa las flechas';
    else art.querySelector('.gal').innerHTML = galleryHTML(p, i);
  }
  const a = document.querySelector(`#list a[data-i="${i}"]`);
  if (a){ if (p.images.length) a.dataset.peek = img(p.images[0].id, 600); else delete a.dataset.peek }
  loadCover(p);
  sizeStrip();
}

/* Portada de la franja: carga la primera foto; si falla, pasa a la siguiente */
function loadCover(p){
  const card = document.querySelector(`.card[data-i="${state.projects.indexOf(p)}"]`);
  if (!card) return;
  const first = p.images[0];
  if (!first){                       // sin fotos: misma tarjeta, fondo gris
    card.classList.add('empty');
    card.querySelector('img')?.remove();
    return;
  }
  const im = card.querySelector('img');
  if (!im || card.dataset.id === first.id) return;
  card.dataset.id = first.id;
  retrying(im, first.id, 700, () => dropImage(p, first.id));
}

function applyFilter(){
  const f = state.filter;
  document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === f));
  document.querySelectorAll('#list li, .proj, .card').forEach(el => {
    const show = !f || el.dataset.c === f;
    if (el.classList.contains('card')) el.style.display = show ? '' : 'none'; else el.hidden = !show;
  });
  sizeStrip();
}

/* ---------- interacción (se enlaza una sola vez) ---------- */
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  state.filter = b.dataset.f; applyFilter();
});

const peek = $('#peek');
if (matchMedia('(pointer:fine)').matches){
  $('#list').addEventListener('mouseover', e => {
    const a = e.target.closest('#list a');
    if (a && a.dataset.peek){ peek.src = a.dataset.peek; peek.style.opacity = 1 } else peek.style.opacity = 0;
  });
  $('#list').addEventListener('mouseleave', () => peek.style.opacity = 0);
  addEventListener('mousemove', e => { peek.style.left = e.clientX + 24 + 'px'; peek.style.top = e.clientY - 120 + 'px' });
}

$('#proyectos').addEventListener('click', e => {
  const nav = e.target.closest('[data-dir]');
  if (nav){ const rail = nav.closest('.gal').querySelector('.rail'); rail.scrollBy({left: rail.clientWidth * .8 * nav.dataset.dir, behavior:'smooth'}) }
});
$('#proyectos').addEventListener('keydown', e => {
  const r = e.target.closest('.rail');
  if (r && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')){ e.preventDefault(); r.scrollBy({left: (e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * .8, behavior:'smooth'}) }
});

/* tira horizontal fijada */
const tira = $('#tira'), track = $('#track'), big = $('#bigText'), sticker = $('.sticker');
let over = 0;
function sizeStrip(){
  over = Math.max(0, track.scrollWidth - innerWidth);
  tira.style.height = (innerHeight + over + innerHeight * .4) + 'px';
  onScroll();
}

/* manifiesto: palabras que se encienden */
const st = $('#statement');
st.innerHTML = st.textContent.trim().split(/\s+/).map(x => `<span class="w">${esc(x)}</span>`).join(' ');
const words = st.querySelectorAll('.w');

function onScroll(){
  const r = tira.getBoundingClientRect(), len = tira.offsetHeight - innerHeight;
  const k = Math.min(1, Math.max(0, -r.top / (len || 1)));
  track.style.transform = `translateX(${-k * over}px)`;
  big.style.transform = `translateX(${-k * (big.scrollWidth - innerWidth) * .6}px)`;

  const s = $('#manifiesto').getBoundingClientRect();
  const q = Math.min(1, Math.max(0, (innerHeight - s.top) / (s.height * .9)));
  words.forEach((w,i) => w.style.opacity = i < q * words.length * 1.2 ? 1 : .15);

  // el sticker desaparece cuando el Índice llega a su altura
  const off = $('#indice').getBoundingClientRect().top < innerHeight - 10 - sticker.offsetHeight;
  if (off !== sticker.classList.contains('off')){
    sticker.classList.toggle('off', off);
    sticker.tabIndex = off ? -1 : 0;
    sticker.setAttribute('aria-hidden', off);
  }
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', sizeStrip);

/* hero: líneas que se alternan */
const lines = document.querySelectorAll('.lines .disp'); let li = 0;
if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
  setInterval(() => { lines[li].classList.remove('on'); li = (li + 1) % lines.length; lines[li].classList.add('on') }, 2200);

/* menú */
const burger = $('#burger');
burger.onclick = () => { const o = document.body.classList.toggle('menu'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú') };
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) { document.body.classList.remove('menu'); burger.setAttribute('aria-expanded', false) } });

/* ---------- carga y actualización ---------- */
let folders = [];
function show(){
  const projects = build(PROJECTS, folders);
  const s = JSON.stringify(projects);
  if (s !== sig){ sig = s; render(projects) }
}
async function refresh(){ folders = await readFolders(); show() }

refresh()
  .catch(e => { console.error(e); $('#list').innerHTML = '<li style="padding:20px 0">No se pudieron cargar los proyectos.</li>' })
  .finally(() => {
    if (CONFIG.API_KEY && CONFIG.REFRESH_SECONDS)
      setInterval(() => { if (!document.hidden) refresh().catch(e => console.warn(e)) }, CONFIG.REFRESH_SECONDS * 1000);
  });
}
