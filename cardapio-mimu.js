// Cardápio visual somente leitura. Dados vêm de menu-data.js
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
  const blob = `<svg class="blob" viewBox="0 0 200 200" aria-hidden="true"><path d="${scallop(14 + (i % 3) * 2)}"/></svg>`;
  if (m.art) return `${blob}<img class="piece" src="assets/crop/${m.art}.png" alt="${m.name}" loading="lazy" width="480" height="480">`;
  const alt = m.options ? 'gato' : 'caixa';
  return alt === 'gato'
    ? `${blob}<img class="piece cat" src="assets/crop/gato.png" alt="" loading="lazy">`
    : `${blob}<span class="piece box" aria-hidden="true">6×</span>`;
};

document.querySelectorAll('.list[data-cat]').forEach(list => {
  MENU.filter(m => m.cat === list.dataset.cat).forEach((m, i) => {
    const li = document.createElement('li');
    li.className = 'item ' + (i % 2 ? 'flip' : '');
    li.style.setProperty('--i', i);
    const id = `arc-${list.dataset.cat}-${i}`;
    li.innerHTML = `
      <figure class="art">${arcLabel(id, m.name.replace(/\s*\(.*\)/, '').replace(/^(Cookie|Brigadeiro) /, '').toLowerCase())}${artFor(m, i)}</figure>
      <div class="info">
        <div class="row">
          <h3>${m.name}${m.badge ? `<em class="badge">${m.badge}</em>` : ''}</h3>
          <span class="leader" aria-hidden="true"></span>
          <span class="price">${brl(m.price)}<small>/${m.unit}</small></span>
        </div>
        <p class="desc">${m.desc}</p>
        ${m.options ? `<dl class="opts">${m.options.map(o => `<div><dt>${o.label}</dt><dd>${o.choices.join(' · ')}</dd></div>`).join('')}</dl>` : ''}
        <p class="tags"><span>${m.size}</span>${m.tags.map(t => `<span class="${/Contém|Pode/.test(t) ? 'warn' : ''}">${t}</span>`).join('')}</p>
      </div>`;
    list.appendChild(li);
  });
});

document.getElementById('minPrice').textContent = brl(Math.min(...MENU.filter(m => m.cat === 'cookie').map(m => m.price))).replace(',00', '');
document.getElementById('wa').href = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent('Olá, ' + STORE_NAME + '! Vi o cardápio e gostaria de encomendar 💗')}`;

// Revela itens e o gatinho ao rolar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .2 });
document.querySelectorAll('.item, .foot').forEach(el => io.observe(el));
