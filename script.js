const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
/* ===== Configuração da loja (edite aqui) ===== */
const cart = new Map(); // nome -> { m, qty }
const cartQty = () => [...cart.values()].reduce((s, i) => s + i.qty, 0);
const cartTotal = () => [...cart.values()].reduce((s, i) => s + i.qty * i.m.price, 0);

/* ===== Render ===== */
const grid = $('#grid');
function render(filter = 'todos') {
  grid.innerHTML = '';
  MENU.filter(m => filter === 'todos' || m.cat === filter).forEach((m, i) => {
    const el = document.createElement('article');
    el.className = 'card';
    el.style.animationDelay = `${i * 70}ms`;
    el.innerHTML = `
      ${m.badge ? `<span class="badge">${m.badge}</span>` : ''}
      <div class="card-img"><img src="${m.photo}" alt="${m.name}" loading="lazy"></div>
      <div class="card-body">
        <h3>${m.name}</h3>
        <p>${m.desc}</p>
        <div class="meta">
          <span class="chip">⚖️ ${m.size}</span>${m.options ? '<span class="chip pick">✨ Personalizável</span>' : ''}
          ${m.tags.map(t => `<span class="chip ${/Contém|Pode/.test(t) ? 'warn' : ''}">${t}</span>`).join('')}
        </div>
        <div class="foot">
          <span class="price">${brl(m.price)} <small>/ ${m.unit}</small></span>
          <button class="add" aria-label="Adicionar ${m.name} à sacola">+</button>
        </div>
      </div>`;
    el.querySelector('img').onerror = e => e.target.parentElement.style.background = 'var(--peach)';
    el.querySelector('.add').onclick = () => m.options ? openPicker(m, el) : addToCart(m, el);
    tilt(el);
    grid.appendChild(el);
  });
}
$$('.tab').forEach(t => t.onclick = () => {
  $$('.tab').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
  t.classList.add('active'); t.setAttribute('aria-selected', 'true');
  render(t.dataset.filter);
});

/* ===== Sacola ===== */
const msgs = ['Boa escolha! 💗', 'Hmm, que delícia!', 'Mais um mimo na sacola ✨', 'Vai ser feliz!', 'Aí sim! 🍪'];
const selText = sel => sel ? Object.entries(sel).map(([k, v]) => `${k}: ${v}`).join(' · ') : '';
function addToCart(m, card, sel = null) {
  const key = m.name + (sel ? '|' + JSON.stringify(sel) : '');
  const it = cart.get(key) || { m, qty: 0, sel }; it.qty++; cart.set(key, it);
  updateCart();
  const c = $('#cart'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
  toast(`${m.name}: ${msgs[cartQty() % msgs.length]}`);
  for (let i = 0; i < 6; i++) sparkle(card);
}
function updateCart() {
  $('#cartCount').textContent = cartQty();
  const list = $('#cartItems'), empty = !cart.size;
  $('#cartEmpty').hidden = !empty; $('#checkoutForm').hidden = empty;
  list.innerHTML = '';
  cart.forEach((it, key) => {
    const li = document.createElement('li');
    li.innerHTML = `<img src="${it.m.photo}" alt=""><div class="li-info"><strong>${it.m.name}</strong>${it.sel ? `<span class="sel">${selText(it.sel)}</span>` : ''}<span>${brl(it.m.price)} / ${it.m.unit}</span></div>
      <div class="qty"><button type="button" aria-label="Diminuir">−</button><span>${it.qty}</span><button type="button" aria-label="Aumentar">+</button></div>`;
    const [minus, plus] = li.querySelectorAll('.qty button');
    minus.onclick = () => { if (--it.qty <= 0) cart.delete(key); updateCart(); };
    plus.onclick = () => { it.qty++; updateCart(); };
    list.appendChild(li);
  });
  $('#cartTotal').textContent = brl(cartTotal());
}
function openDrawer(open = true) {
  $('#drawer').classList.toggle('open', open);
  $('#overlay').classList.toggle('show', open);
  $('#drawer').setAttribute('aria-hidden', !open);
  if (open) $('#drawerClose').focus();
}
$('#cart').onclick = () => openDrawer(true);
$('#drawerClose').onclick = $('#overlay').onclick = () => openDrawer(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openDrawer(false); });

/* Escolha de configurações (itens com options) */
let pickCtx = null;
function openPicker(m, card) {
  pickCtx = { m, card };
  $('#pickTitle').textContent = `Monte seu ${m.name}`;
  $('#pickGroups').innerHTML = m.options.map((g, gi) => `
    <fieldset><legend>${g.label}</legend>
      ${g.choices.map((c, ci) => `<label class="opt"><input type="radio" name="g${gi}" value="${c}" ${g.choices.length === 1 || ci === 0 ? 'checked' : ''} required><span>${c}</span></label>`).join('')}
    </fieldset>`).join('');
  $('#pickPrice').textContent = brl(m.price);
  $('#picker').classList.add('show');
  $('#picker input').focus();
}
const closePicker = () => $('#picker').classList.remove('show');
$('#pickCancel').onclick = closePicker;
$('#picker').addEventListener('click', e => { if (e.target.id === 'picker') closePicker(); });
$('#pickForm').addEventListener('submit', e => {
  e.preventDefault();
  const { m, card } = pickCtx, d = new FormData(e.target);
  const sel = {}; m.options.forEach((g, gi) => sel[g.label] = d.get('g' + gi));
  addToCart(m, card, sel); closePicker();
});
addEventListener('keydown', e => { if (e.key === 'Escape') closePicker(); });

/* Checkout → link wa.me com mensagem pré-formatada */
function buildMessage(f) {
  const lines = [`Olá, ${STORE_NAME}! Gostaria de fazer um pedido 💗`, '', '*🛍️ Pedido*'];
  cart.forEach(({ m, qty, sel }) => {
    lines.push(`• ${qty}x ${m.name} (${m.size}), ${brl(m.price * qty)}`);
    if (sel) Object.entries(sel).forEach(([k, v]) => lines.push(`   ↳ ${k}: ${v}`));
  });
  lines.push('', `*Total:* ${brl(cartTotal())}`, '', `*Nome:* ${f.name}`, `*Modalidade:* ${f.mode}`);
  if (f.mode === 'Entrega' && f.address) lines.push(`*Endereço:* ${f.address}`);
  if (f.date) lines.push(`*Data desejada:* ${f.date.split('-').reverse().join('/')}`);
  if (f.notes) lines.push(`*Observações:* ${f.notes}`);
  return lines.join('\n');
}
$('#checkoutForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!cart.size) return;
  const f = Object.fromEntries(new FormData(e.target).entries());
  const url = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(buildMessage(f))}`;
  window.open(url, '_blank', 'noopener');
});
$$('#checkoutForm input[name=mode]').forEach(r => r.addEventListener('change', () => {
  $('#addrField').hidden = $('#checkoutForm input[name=mode]:checked').value !== 'Entrega';
}));
const dateInput = $('#checkoutForm input[name=date]');
dateInput.min = new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10); // 48h de antecedência
$$('a[data-wa]').forEach(a => a.href = `https://wa.me/${STORE_PHONE}`);
let tt; function toast(t) {
  const el = $('#toast'); el.textContent = t; el.classList.add('show');
  clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2600);
}
function sparkle(card) {
  const s = document.createElement('span'); s.className = 'spark';
  s.textContent = ['✨', '💗', '⭐'][Math.random() * 3 | 0];
  s.style.left = 55 + Math.random() * 40 + '%'; s.style.top = 70 + Math.random() * 25 + '%';
  card.appendChild(s); setTimeout(() => s.remove(), 800);
}
function tilt(el) {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
}

/* ===== Menu mobile ===== */
const burger = $('#burger'), nav = $('#nav');
burger.onclick = () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ===== Scroll reveal ===== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));

/* ===== Segredinhos ===== */
const COLORS = ['#F7A8C0', '#E8779B', '#FFD9B8', '#E9DDFB', '#8EC9A8', '#FFE08A'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1) Rastro de granulados no cursor
if (matchMedia('(hover:hover)').matches && !reduce) {
  let last = 0;
  addEventListener('mousemove', e => {
    const now = performance.now(); if (now - last < 55) return; last = now;
    const s = document.createElement('i'); s.className = 'sprinkle';
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    s.style.background = COLORS[Math.random() * COLORS.length | 0];
    s.style.transform = `rotate(${Math.random() * 180}deg)`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  });
}

// 2) Chuva de doces
function rain(emojis = ['🍫', '🍪', '💗', '✨', '🍬'], n = 36) {
  if (reduce) return toast('🎉 Você achou o segredinho!');
  for (let i = 0; i < n; i++) {
    const f = document.createElement('span'); f.className = 'fall';
    f.textContent = emojis[Math.random() * emojis.length | 0];
    f.style.left = Math.random() * 100 + 'vw';
    f.style.animationDuration = 2 + Math.random() * 2.5 + 's';
    f.style.animationDelay = Math.random() * 1.2 + 's';
    document.body.appendChild(f); setTimeout(() => f.remove(), 6000);
  }
}

// 3) Clicar no logo 5x
let clicks = 0, ct;
$('#logo').addEventListener('click', () => {
  clicks++; clearTimeout(ct); ct = setTimeout(() => clicks = 0, 1500);
  if (clicks >= 5) { clicks = 0; rain(); toast('Você achou o segredinho da MIMU! 🎉'); }
});

// 4) Digitar "mimu" ou Konami
const codes = { mimu: () => { rain(['🍫'], 30); toast('Chuva de brigadeiros! 🍫'); }, brigadeiro: () => { rain(['🍫'], 40); toast('Brigadeiro é vida 🍫'); } };
let typed = '';
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']; let k = 0;
addEventListener('keydown', e => {
  if (e.key === konami[k]) { if (++k === konami.length) { k = 0; rain(['🍪', '🍫', '🧁'], 50); toast('Modo guloso ativado! 🧁'); } } else k = e.key === konami[0] ? 1 : 0;
  if (e.key.length === 1) {
    typed = (typed + e.key.toLowerCase()).slice(-10);
    for (const c in codes) if (typed.endsWith(c)) { codes[c](); typed = ''; }
  }
});

// 5) Mordidas no cookie do hero
const cookie = $('#biteCookie'), biteMsg = $('#biteMsg');
const bitePhrases = ['nhac! 😋', 'mais uma mordidinha…', 'quase sumiu!', 'ops… acabou o cookie! 🍪'];
let bites = [];
function bite() {
  if (bites.length >= 4) { bites = []; cookie.style.maskImage = cookie.style.webkitMaskImage = ''; biteMsg.textContent = 'mágica! o cookie voltou ✨'; return; }
  const angle = Math.random() * Math.PI * 2, d = 46;
  const x = 50 + Math.cos(angle) * d, y = 50 + Math.sin(angle) * d, r = 17 + Math.random() * 6;
  bites.push(`radial-gradient(circle at ${x}% ${y}%, transparent ${r}%, #000 ${r + .6}%)`);
  cookie.style.webkitMaskImage = cookie.style.maskImage = bites.join(',');
  biteMsg.textContent = bitePhrases[bites.length - 1];
  for (let i = 0; i < 6; i++) {
    const s = document.createElement('i'); s.className = 'sprinkle';
    const b = cookie.getBoundingClientRect();
    s.style.left = b.left + b.width * (x / 100) + 'px'; s.style.top = b.top + b.height * (y / 100) + 'px';
    s.style.background = '#8a5a3c'; s.style.width = s.style.height = '8px'; s.style.borderRadius = '50%';
    s.style.transform = `translate(${(Math.random() - .5) * 40}px,${Math.random() * 20}px)`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  }
}
cookie.addEventListener('click', bite);
cookie.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bite(); } });

render();
