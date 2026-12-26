const query = document.querySelector('#query');
const category = document.querySelector('#category');
const results = document.querySelector('#results');
const count = document.querySelector('#count');
const clear = document.querySelector('#clear');
const dialog = document.querySelector('#details');
const quote = document.querySelector('#quote');
const items = document.querySelector('#items');
const send = document.querySelector('#send');
const single = document.querySelector('#single');
const singleNotes = document.querySelector('#single-notes');
const quoteNotes = document.querySelector('#quote-notes');
const total = document.querySelector('#total');
const selection = new Map();
const storageKey = 'ro-alex-quote';

try {
  const saved = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
  if (typeof saved.notes === 'string') quoteNotes.value = saved.notes;
  for (const product of products) {
    const quantity = saved[product.image];
    if (Number.isSafeInteger(quantity) && quantity > 0) selection.set(product, quantity);
  }
} catch {
  // La selección sigue disponible en memoria si el navegador bloquea el almacenamiento.
}

function whatsapp(lines, notes) {
  const request = lines.length === 1
    ? 'Me gustaría saber el precio y la disponibilidad de este producto.'
    : 'Me gustaría saber los precios y la disponibilidad de estos productos.';
  let message = '¡Hola! ' + request + '\n\n' + lines.join('\n');
  if (notes.trim()) message += '\n\nObservaciones: ' + notes.trim();
  return 'https://wa.me/59177336232?text=' + encodeURIComponent(message);
}

function updateQuote() {
  total.textContent = selection.size;
  const lines = [];
  const saved = {};
  for (const [product, quantity] of selection) {
    lines.push(quantity + ' × ' + product.name);
    saved[product.image] = quantity;
  }
  send.hidden = !selection.size;
  document.querySelector('#empty').hidden = !!selection.size;
  quoteNotes.closest('label').hidden = !selection.size;
  if (!selection.size) quoteNotes.value = '';
  saved.notes = quoteNotes.value;
  send.href = whatsapp(lines, saved.notes);
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(saved));
  } catch {
    // La cotización todavía se puede enviar desde esta página.
  }
  for (const button of results.querySelectorAll('.add')) {
    const quantity = saved[button.dataset.image];
    button.textContent = quantity ? '✓ En cotización (' + quantity + ')' : '+ Añadir a cotización';
    button.classList.toggle('selected', !!quantity);
  }
}
quoteNotes.addEventListener('input', updateQuote);

function addProduct(product) {
  selection.set(product, (selection.get(product) || 0) + 1);
  updateQuote();
}

function quoteRow(product, quantity) {
  const row = document.createElement('li');
  const name = document.createElement('strong');
  name.textContent = product.name;
  const controls = document.createElement('div');
  const amount = document.createElement('output');
  amount.textContent = quantity;
  function change(delta) {
    quantity += delta;
    if (quantity > 0) {
      selection.set(product, quantity);
      amount.textContent = quantity;
      minus.disabled = quantity === 1;
    } else {
      selection.delete(product);
      row.remove();
      quote.querySelector('.continue').focus();
    }
    updateQuote();
  }
  function action(text, label, delta) {
    const button = document.createElement('button');
    button.textContent = text;
    button.setAttribute('aria-label', label + ' ' + product.name);
    button.onclick = () => change(delta);
    return button;
  }
  const minus = action('−', 'Reducir cantidad de', -1);
  minus.disabled = quantity === 1;
  const plus = action('+', 'Aumentar cantidad de', 1);
  const remove = document.createElement('button');
  remove.textContent = 'Quitar';
  remove.setAttribute('aria-label', 'Quitar ' + product.name);
  remove.onclick = () => change(-quantity);
  controls.append(minus, amount, plus, remove);
  row.append(name, controls);
  return row;
}

function openQuote() {
  items.replaceChildren(...Array.from(selection, ([product, quantity]) => quoteRow(product, quantity)));
  quote.showModal();
}
document.querySelector('#open-quote').onclick = openQuote;

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

for (const name of new Set(products.map(product => product.category))) {
  const label = name[0] + name.slice(1).toLowerCase();
  category.add(new Option(label, name));
}

function showProduct(product) {
  singleNotes.value = '';
  single.href = whatsapp([product.name], '');
  singleNotes.oninput = () => {
    single.href = whatsapp([product.name], singleNotes.value);
  };
  document.querySelector('#add-detail').onclick = () => {
    if (singleNotes.value.trim()) {
      quoteNotes.value = [quoteNotes.value.trim(), singleNotes.value.trim()].filter(Boolean).join('\n');
    }
    addProduct(product);
    dialog.close();
    openQuote();
  };
  dialog.querySelector('#photo').src = product.image;
  dialog.querySelector('#group').textContent = product.category + ' · ' + product.section;
  dialog.querySelector('#product-name').textContent = product.name;
  const link = dialog.querySelector('#page');
  link.href = 'catalogo.pdf#page=' + product.page;
  link.textContent = 'Ver página ' + product.page + ' del catálogo ↗';
  dialog.showModal();
}

function card(product) {
  const article = document.createElement('article');
  const button = document.createElement('button');
  button.className = 'product';
  const image = new Image();
  image.loading = 'eager';
  image.alt = '';
  image.src = product.image;
  const group = document.createElement('span');
  group.textContent = product.category;
  const title = document.createElement('strong');
  title.textContent = product.name;
  button.append(image, group, title);
  button.addEventListener('click', () => showProduct(product));
  const add = document.createElement('button');
  add.className = 'add';
  add.dataset.image = product.image;
  add.onclick = () => {
    if (selection.has(product)) openQuote();
    else addProduct(product);
  };
  article.append(button, add);
  return article;
}

function search() {
  const terms = normalize(query.value).split(' ');
  const matches = products.filter(product => {
    if (category.value && category.value !== product.category) return false;
    const text = normalize([product.name, product.section, product.category].join(' '));
    return terms.every(term => text.includes(term));
  });
  count.textContent = matches.length === 1 ? '1 producto' : matches.length + ' productos';
  clear.hidden = !query.value && !category.value;
  results.replaceChildren(...matches.map(card));
  updateQuote();
  if (!matches.length) results.textContent = 'No se encontraron productos. Prueba con otro nombre o categoría.';
}

query.addEventListener('input', search);
category.addEventListener('change', search);
clear.addEventListener('click', () => {
  query.value = '';
  category.value = '';
  search();
  query.focus();
});
search();
