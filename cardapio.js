// Cardápio tipográfico, somente leitura. Dados vêm de menu-data.js
document.querySelectorAll('.list[data-cat]').forEach(list => {
  const items = MENU.filter(m => m.cat === list.dataset.cat);
  list.closest('.cat').querySelector('.count').textContent = `${items.length} ${items.length === 1 ? 'sabor' : 'sabores'}`;
  items.forEach((m, i) => {
    const li = document.createElement('li');
    li.className = 'item';
    li.style.setProperty('--i', i);
    li.innerHTML = `
      <div class="row">
        <h3>${m.name}${m.badge ? `<span class="badge-s">${m.badge}</span>` : ''}</h3>
        <span class="leader" aria-hidden="true"></span>
        <span class="price">${brl(m.price)}<small>/${m.unit}</small></span>
      </div>
      <p class="desc">${m.desc}</p>
      ${m.options ? `<dl class="opts">${m.options.map(o => `<div><dt>${o.label}</dt><dd>${o.choices.join(' · ')}</dd></div>`).join('')}</dl>` : ''}
      <p class="meta-line"><span>${m.size}</span>${m.tags.map(t => `<span class="${/Contém|Pode/.test(t) ? 'warn' : ''}">${t}</span>`).join('')}</p>`;
    list.appendChild(li);
  });
});
document.getElementById('wa').href = `https://wa.me/${STORE_PHONE}`;

// Destaca a seção visível no atalho
const links = [...document.querySelectorAll('.jump a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('.cat').forEach(s => io.observe(s));
