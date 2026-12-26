const query = document.querySelector('#query');
const category = document.querySelector('#category');
const results = document.querySelector('#results');
const count = document.querySelector('#count');
const clear = document.querySelector('#clear');
const dialog = document.querySelector('dialog');

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

for (const name of new Set(products.map(product => product.category))) {
  const label = name[0] + name.slice(1).toLowerCase();
  category.add(new Option(label, name));
}

function showProduct(product) {
  dialog.querySelector('#photo').src = product.image;
  dialog.querySelector('#group').textContent = product.category + ' · ' + product.section;
  dialog.querySelector('#product-name').textContent = product.name;
  const link = dialog.querySelector('#page');
  link.href = 'catalogo.pdf#page=' + product.page;
  link.textContent = 'Ver página ' + product.page + ' del catálogo ↗';
  dialog.showModal();
}

function card(product) {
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
  return button;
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
