// Cardápio de Natal, somente leitura
const money = v => 'R$ ' + v;
const COLS = [
  [
    { name:'Pudim', prices:[['500 g', 45], ['1 kg', 60]], opts:[['Sabores', 'Tradicional · Café · Doce de leite']] },
    { name:'Cheesecake', note:'30 cm', price:80, opts:[['Cobertura', 'Frutas vermelhas · Damasco · Goiabada']] },
    { name:'Banoffe', note:'30 cm', price:80 },
  ],
  [
    { name:'Torta Brookie', note:'30 cm', price:75, opts:[
      ['Brownie, escolha 1', 'Chocolate ao leite ou branco'],
      ['Cookie, escolha 1', 'Gotas de chocolate · Raspas de limão c/ chocolate branco · Chocolate dark'],
    ] },
    { name:'Combinho 50 docinhos', price:75, opts:[['Sabores, escolha um', 'Brigadeiro · Casadinho · Beijinho · Ninho · Nesquik']] },
  ],
];

const row = (name, price, note) => `
  <div class="row"><h3>${name}${note ? `<small>${note}</small>` : ''}</h3><i></i><b>${money(price)}</b></div>`;

const menu = document.getElementById('menu');
menu.innerHTML = `<div class="cols">` + COLS.map(col => `<div class="col">${col.map(d => `
  <section class="item">
    <span class="ast" aria-hidden="true">✳</span>
    <div class="body">
      ${d.prices ? `<h3 class="solo">${d.name}</h3>${d.prices.map(([k, v]) => row(k, v)).join('')}` : row(d.name, d.price, d.note)}
      ${(d.opts || []).map(([l, t]) => `<p class="opt"><em>${l}</em>${t}</p>`).join('')}
    </div>
  </section>`).join('')}</div>`).join('') + `</div>`;
