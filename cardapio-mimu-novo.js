// Cardápio novo. Telefone/nome da loja vêm de menu-data.js
const ITEMS = [{"cat": "cookie", "name": "Chocolate recheado", "flavors": ["Nutella", "Brigadeiro de ninho", "Brigadeiro de maracujá", "Brigadeiro de cocada"], "art": "cookie-chocolate", "image": "assets/cookie-chocolate%202.png", "label": "chocolate recheado", "price": 17}, {"cat": "cookie", "name": "Tradicional c/ recheio de nutella e gotas de chocolate", "art": "cookie-branco", "image": "assets/chocolate-nutella.png", "label": "", "price": 17}, {"cat": "cookie", "name": "Dark cacau c/ M&M", "art": "cookie-mm", "label": "", "price": 15}, {"cat": "cookie", "name": "Triplo chocolate", "art": "cookie-triplo", "label": "", "price": 15}, {"cat": "cookie", "name": "Raspas de limão c/ chocolate branco e nozes", "art": "cookie-branco", "label": "o favorito", "price": 15}, {"cat": "pudim", "name": "Pudim", "label": "150g", "image": "assets/Pudim%20cremoso%20com%20calda%20de%20caramelo.png", "flavors": ["Tradicional", "Café", "Doce de leite"], "price": 12}, {"cat": "pudim", "name": "Pudim", "label": "500g", "image": "assets/pudim%20grande.png", "flavors": ["Tradicional", "Café", "Doce de leite"], "price": 45}, {"cat": "pudim", "name": "Pudim", "label": "1kg", "image": "assets/pudim%20grande.png", "flavors": ["Tradicional", "Café", "Doce de leite"], "price": 60}, {"cat": "brownie", "name": "Chocolate", "label": "chocolate recheado", "price": 10, "flavors": ["Nutella", "Brigadeiro de ninho", "Brigadeiro de maracujá", "Brigadeiro de cocada"], "image": "assets/Story%20Instagram%20Hoje%20Tem%20Brownie%20Foto%20Moderno%20Rosa.png"}, {"cat": "brownie", "name": "Chocolate branco", "label": "", "price": 10, "image": "assets/Blondie%20com%20gotas%20de%20chocolate%20branco.png"}, {"cat": "brownie", "name": "Nesquik", "label": "", "price": 10, "image": "assets/Brownie%20rosa%20com%20crosta%20dourada.png"}];
const brl2 = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const SVGNS = 'http://www.w3.org/2000/svg';

// Círculo escalopado (blob "biscoito") gerado por função polar
function scallop(n = 14, r = 92, a = 6) {
  let d = '';
  for (let i = 0; i <= 180; i++) {
    const t = (i / 180) * Math.PI * 2, rr = r + a * Math.cos(n * t);
    d += (i ? 'L' : 'M') + (100 + rr * Math.cos(t)).toFixed(1) + ',' + (100 + rr * Math.sin(t)).toFixed(1);
  }
  return d + 'Z';
}
const arcLabel = (id, text) => `
  <svg class="arc ${text.length > 11 ? 'long' : ''}" viewBox="0 0 240 80" aria-hidden="true">
    <defs><path id="${id}" d="M14,66 Q120,-8 226,66"/></defs>
    <text><textPath href="#${id}" startOffset="50%" text-anchor="middle">${text}</textPath></text>
  </svg>`;

const artFor = (m, i) => {
  const outline = scallop(14 + (m.flavors ? 0 : (i % 3) * 2));
  if (m.cat === 'pudim' && m.image) {
    const clipId = `pudim-photo-${i}`;
    return `<svg class="blob" viewBox="0 0 200 200" role="img" aria-label="${m.name}">
      <defs><clipPath id="${clipId}"><path d="${outline}"/></clipPath></defs>
      <image href="${m.image}" width="200" height="200" preserveAspectRatio="xMidYMid slice" clip-path="url(#${clipId})"/>
      <path d="${outline}" fill="none"/>
    </svg>`;
  }
  const blob = ['cookie', 'brownie'].includes(m.cat) ? '' : `<svg class="blob" viewBox="0 0 200 200" aria-hidden="true"><path d="${outline}"/></svg>`;
  if (m.image || m.art) return `${blob}<img class="piece" src="${m.image ?? `assets/crop/${m.art}.png`}" alt="${m.name}" loading="lazy" width="480" height="480">`;
  const alt = 'gato';
  return alt === 'gato'
    ? `${blob}<img class="piece cat" src="assets/crop/gato.png" alt="" loading="lazy">`
    : `${blob}<span class="piece box" aria-hidden="true">6×</span>`;
};

document.querySelectorAll('.list[data-cat]').forEach(list => {
  ITEMS.filter(m => m.cat === list.dataset.cat).forEach((m, i) => {
    const li = document.createElement('li');
    li.className = 'item' + (!['cookie', 'brownie'].includes(m.cat) && !m.flavors && i % 2 ? ' flip' : '');
    li.style.setProperty('--i', i);
    const id = `arc-${list.dataset.cat}-${i}`;
    li.innerHTML = `
      <figure class="art">${m.label === '' ? '' : arcLabel(id, (m.label ?? (m.name.length > 16 ? {cookie:'cookie',pudim:'mini pudim',brownie:'brownie'}[m.cat] : m.name)).toLowerCase())}${artFor(m, i)}</figure>
      <div class="info">
        <div class="row">
          ${m.flavors ? `<ul class="flavor-list">${m.flavors.map(flavor => `<li>${flavor}</li>`).join('')}</ul>` : `<h3>${m.name}${m.badge ? `<em class="badge">${m.badge}</em>` : ''}</h3>`}
          <span class="leader" aria-hidden="true"${m.flavors ? ' style="visibility:hidden"' : ''}></span>
          <span class="price">${brl(m.price)}<small>/un.</small></span>
        </div>
      </div>`;
    list.appendChild(li);
  });
});


// Revela itens e o gatinho ao rolar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll('.item, .foot').forEach(el => io.observe(el));
