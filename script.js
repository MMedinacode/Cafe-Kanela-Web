/* ============================================================
   PANTALLA DE CARGA
   ============================================================ */
(function(){
  const el = document.getElementById('loadScreen');
  function hide(){ el.classList.add('hidden'); }
  window.addEventListener('load', () => setTimeout(hide, 200));
  setTimeout(hide, 700);
})();

/* ============================================================
   NAVEGACIÓN SPA POR PESTAÑAS
   ============================================================ */
const panels = document.querySelectorAll('.tab-panel');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.15 });

function armReveal(el) {
  revealObserver.observe(el);
  // Red de seguridad: si el IntersectionObserver no dispara a tiempo (por el motivo que
  // sea), el contenido no puede quedar invisible para siempre — se fuerza visible.
  setTimeout(() => el.classList.add('in'), 1200);
}

function goToTab(tabId) {
  panels.forEach(p => p.classList.toggle('active', p.dataset.tabPanel === tabId));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.tab === tabId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('main-nav').classList.remove('open');
  const activePanel = document.querySelector('.tab-panel.active');
  if (activePanel) activePanel.querySelectorAll('.reveal').forEach(armReveal);
}
document.querySelectorAll('[data-tab]').forEach(el => {
  el.addEventListener('click', (e) => { e.preventDefault(); goToTab(el.dataset.tab); });
});
document.querySelectorAll('.tab-panel.active .reveal').forEach(armReveal);

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('main-nav').classList.toggle('open');
});

/* --------------------------------------------------------------
   CARTA — productos reales (mencionados en reseñas/Instagram/Maps),
   sin precios publicados en ningún canal. Todos marcados "Consultar".
   02-10-2026: las notas de cada categoría le hablaban a Matías
   («categoría real, tal como aparece…») y se leían en la página;
   reescritas para el cliente. El alt de la pizarra decía «foto
   referencial, no del local» y es falso: la pizarra es SUYA.
-------------------------------------------------------------- */
const CATEGORIES = [
  { id: 'cafe', label: 'Café' },
  { id: 'reposteria', label: 'Repostería' },
  { id: 'te', label: 'Té' },
];

const MENU = {
  cafe: {
    items: [
      { n: 'Café de grano', d: 'Espresso, cortado o americano — café de especialidad en grano.' },
      { n: 'Café con canela', d: 'Su bebida de sello, con un toque de canela espolvoreada.' },
      { n: 'Mocaccino', d: 'Café, chocolate y leche texturizada.' },
    ],
    note: 'Pregúntanos por los precios en el local o por WhatsApp.'
  },
  reposteria: {
    photo: 'fotos/pizarra-menu.jpg',
    items: [
      { n: 'Medialuna', d: 'Recién horneada, ideal para el desayuno.' },
      { n: 'Trozo de Torta', d: 'Selección de la vitrina — incluye red velvet y cheesecake de berries.' },
      { n: 'Muffins', d: 'Horneados en casa.' },
      { n: 'Donuts', d: 'De la vitrina, con distintas coberturas.' },
      { n: 'Pie de Limón', d: 'El plato más destacado del local según Google Maps.' },
    ],
    note: 'Lo que hay en vitrina cambia: pregúntanos qué tenemos hoy y sus precios.'
  },
  te: {
    items: [
      { n: 'Té', d: 'Selección de té e infusiones.' },
      { n: 'Promociones', d: 'Combos de desayuno y té de la tarde — mencionados en reseñas de clientes.' },
    ],
    note: 'Y en nuestro Emporio, chocolates para regalar o darse un gusto.'
  }
};

const tabsEl = document.getElementById('menuTabs');
const panelsEl = document.getElementById('menuPanels');

CATEGORIES.forEach((cat, i) => {
  const tab = document.createElement('button');
  tab.className = 'menu-tab' + (i === 0 ? ' active' : '');
  tab.textContent = cat.label;
  tab.dataset.key = cat.id;
  tab.addEventListener('click', () => showMenuTab(cat.id));
  tabsEl.appendChild(tab);

  const data = MENU[cat.id];
  const panel = document.createElement('div');
  panel.className = 'menu-panel' + (i === 0 ? ' active' : '');
  panel.id = 'panel-' + cat.id;
  if (data.photo) {
    const img = document.createElement('img');
    img.src = data.photo; img.alt = 'Pizarra con la carta de ' + cat.label.toLowerCase() + ' de Café Kanela'; img.className = 'menu-cat-photo';
    panel.appendChild(img);
  }
  const grid = document.createElement('div');
  grid.className = 'menu-grid';
  const catBlock = document.createElement('div');
  catBlock.className = 'menu-cat';
  const h = document.createElement('h3');
  h.textContent = cat.label;
  catBlock.appendChild(h);
  data.items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'menu-item';
    row.innerHTML = `<span class="name">${item.n}<span class="desc">${item.d}</span></span><span class="price">Consultar</span>`;
    row.addEventListener('click', () => openModal(cat.label, item));
    catBlock.appendChild(row);
  });
  if (data.note) {
    const note = document.createElement('p');
    note.className = 'ph-note';
    note.style.marginTop = '14px';
    note.textContent = data.note;
    catBlock.appendChild(note);
  }
  grid.appendChild(catBlock);
  panel.appendChild(grid);
  panelsEl.appendChild(panel);
});

function showMenuTab(key) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.toggle('active', t.dataset.key === key));
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + key));
}

/* --------------------------------------------------------------
   MODAL PRODUCTO
-------------------------------------------------------------- */
const modalOverlay = document.getElementById('modalOverlay');
const modalBox = document.getElementById('modalBox');
let currentItem = null;
function openModal(cat, item) {
  currentItem = { ...item, cat };
  document.getElementById('modalCategory').textContent = cat;
  document.getElementById('modalName').textContent = item.n;
  document.getElementById('modalDesc').textContent = item.d;
  document.getElementById('modalPrice').textContent = 'Consultar';
  toggleModal(true);
}
function toggleModal(open) { modalOverlay.classList.toggle('open', open); modalBox.classList.toggle('open', open); }
document.getElementById('modalCloseBtn').addEventListener('click', () => toggleModal(false));
modalOverlay.addEventListener('click', () => toggleModal(false));
document.getElementById('modalAddBtn').addEventListener('click', () => {
  if (currentItem) { addToCart(currentItem); toggleModal(false); toggleCart(true); }
});

/* --------------------------------------------------------------
   CARRITO — WhatsApp real confirmado vía bio de Instagram.
-------------------------------------------------------------- */
let cart = [];
const WHATSAPP_NUMBER = '56963377702';

function addToCart(item) { cart.push({ ...item }); renderCart(); }
function removeFromCart(idx) { cart.splice(idx, 1); renderCart(); }

function renderCart() {
  const linesEl = document.getElementById('cartLines');
  if (cart.length === 0) {
    linesEl.innerHTML = '<p class="cart-empty">Aún no agregas productos. Explora la carta y súmalos aquí.</p>';
  } else {
    linesEl.innerHTML = cart.map((c, i) => `
      <div class="cart-line">
        <div><div class="name">${c.n}</div><div class="price">Consultar precio</div></div>
        <button class="cart-remove" onclick="removeFromCart(${i})">✕</button>
      </div>`).join('');
  }
  document.getElementById('cartTotal').textContent = cart.length ? 'A confirmar' : '$0';
  updateCheckoutLink();
}
function updateCheckoutLink() {
  let msg = 'Hola Café Kanela! Quisiera consultar por lo siguiente:%0A';
  if (cart.length === 0) {
    msg += '(Aún sin productos seleccionados)';
  } else {
    cart.forEach(c => { msg += `• ${c.n}%0A`; });
  }
  document.getElementById('checkoutBtn').href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}
function toggleCart(open) { document.getElementById('cartOverlay').classList.toggle('open', open); document.getElementById('cartPanel').classList.toggle('open', open); }
document.getElementById('cartFab').addEventListener('click', () => toggleCart(true));
document.getElementById('cartCloseBtn').addEventListener('click', () => toggleCart(false));
document.getElementById('cartOverlay').addEventListener('click', () => toggleCart(false));
renderCart();

/* --------------------------------------------------------------
   ESTADO ABIERTO / CERRADO — según Instagram + resumen de Google
   (más reciente que Maps, ver nota en el HTML): L-V 6:30-20:00,
   Sáb-Dom 8:00-14:00.
-------------------------------------------------------------- */
function getSantiagoNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Santiago', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const map = {}; parts.forEach(p => map[p.type] = p.value);
    const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: weekdayMap[map.weekday], hour: parseInt(map.hour) + parseInt(map.minute) / 60 };
  } catch (e) {
    const now = new Date();
    return { day: now.getDay(), hour: now.getHours() + now.getMinutes() / 60 };
  }
}

const { day, hour } = getSantiagoNow();
let range;
if (day >= 1 && day <= 5) range = [6.5, 20];       // Lunes a viernes
else if (day === 6) range = [8, 13.5];              // Sábado
else range = [8.5, 13.5];                            // Domingo

const isOpen = hour >= range[0] && hour < range[1];
document.getElementById('statusDot').classList.toggle('closed', !isOpen);
document.getElementById('statusText').textContent = isOpen ? 'Abierto ahora' : 'Cerrado ahora';
