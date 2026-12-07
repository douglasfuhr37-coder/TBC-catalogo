'use strict';
const $ = id => document.getElementById(id);
const money = value => value.toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const category = p => p.id === 'kit' ? 'Kits' : p.id === 'sache' ? 'Sachês' : p.id === 'lencois' ? 'Tecidos' : p.id.startsWith('body') || p.id === 'geleia' ? 'Corpo' : 'Ambientes';
let city = '', cart = [], filter = 'Todos';
function product(id) { return PRODUCTS.find(p => p.id === id); }
function limit(p) { return p.stock || 6; }
// Preço cheio de um kit promocional: soma dos produtos de "base" no preço da modalidade atual.
function fullPrice(p) { return p.base.reduce((s, id) => s + price(product(id)), 0); }
function validate(items) {
  if (!Array.isArray(items)) return [];
  const result = [];
  for (const x of items) {
    const p = product(x.id);
    if (!p || !p.frags.includes(x.frag) || !Number.isInteger(x.qty) || x.qty <= 0) continue;
    const found = result.find(a => a.id === x.id && a.frag === x.frag);
    if (found) found.qty = Math.min(limit(p), found.qty + x.qty);
    else result.push({id:x.id, frag:x.frag, qty:Math.min(limit(p), x.qty)});
  }
  return result;
}
try {
  const saved = JSON.parse(localStorage.getItem('tbc-order') || '{}');
  city = saved.city || ''; cart = validate(saved.cart || []);
} catch {}
try {
  const raw = new URLSearchParams(location.hash.slice(1)).get('pedido');
  if (raw) {
    const shared = JSON.parse(decodeURIComponent(escape(atob(raw))));
    cart = validate(shared.cart); city = shared.city || '';
  }
} catch { setTimeout(() => toast('Não foi possível recuperar o pedido deste link.'), 200); }
if (!Object.hasOwn(FREIGHT, city) && city !== 'other') city = '';
for (const name of Object.keys(FREIGHT)) $('city').add(new Option(name, name));
$('city').add(new Option('Outra cidade / estado', 'other')); $('city').value = city;
const isLocal = () => Object.hasOwn(FREIGHT, city);
const price = p => city === 'other' ? p.price : p.localPrice;
const mode = () => city === 'other' ? 'Fechamento pela Shopee' : 'Entrega local';
function save() { try {localStorage.setItem('tbc-order', JSON.stringify({city, cart}));} catch {} }
function toast(message) {
  $('toast').textContent = message; $('toast').style.display = 'block';
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => $('toast').style.display = 'none', 2800);
}
function setCategory(name) {
  filter = name;
  document.querySelectorAll('#filters button').forEach(b => {
    const active = b.textContent === filter;
    b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active));
  });
  render();
}
function render() {
  // "Aprenda" troca os produtos pelos cursos e e-books da TBC.
  const learn = filter === 'Aprenda';
  $('coursesView').hidden = !learn; $('grid').hidden = learn; $('pricingNote').hidden = learn;
  const query = $('search').value.trim().toLocaleLowerCase('pt-BR');
  $('grid').replaceChildren();
  const display = PRODUCTS.filter(p => !p.promo && !['body100','body250'].includes(p.id))
    .filter(p => (filter === 'Todos' || category(p) === filter) && (p.name + ' ' + p.frags.join(' ')).toLocaleLowerCase('pt-BR').includes(query));
  $('noResults').hidden = learn || display.length > 0;
  for (const base of display) {
    let p = base;
    const article = document.createElement('article'); article.className = 'card';
    article.innerHTML = '<button class="imageButton"><img loading="lazy" src="assets/' + p.image + '.png" alt=""><span>Ver detalhes ↗</span></button><div class="info"><span class="eyebrow"></span><h3></h3><p></p><div class="choices"></div><div class="buy"><div><strong class="price"></strong><span class="priceMode"></span></div><button class="add">Adicionar +</button></div><span class="stock"></span></div>';
    article.querySelector('h3').textContent = p.name;
    article.querySelector('.eyebrow').textContent = category(p);
    article.querySelector('.info > p').textContent = p.desc;
    article.querySelector('.imageButton').setAttribute('aria-label', 'Ampliar foto de ' + p.name);
    article.querySelector('img').alt = p.name + (p.id.startsWith('body') ? ' — imagem da linha' : '');
    article.querySelector('.imageButton').onclick = () => {
      $('largePhoto').src = 'assets/' + p.image + '.png'; $('largePhoto').alt = p.name;
      $('photo').showModal();
    };
    const choices = article.querySelector('.choices');
    if (base.id === 'body60') {
      const label = document.createElement('label'); label.textContent = 'Tamanho';
      const size = document.createElement('select'); size.setAttribute('aria-label', 'Tamanho do Body Splash');
      for (const b of PRODUCTS.filter(x => x.id.startsWith('body'))) size.add(new Option(b.size, b.id));
      size.onchange = () => { p = product(size.value); update(); };
      label.append(size); choices.append(label);
    } else {
      const size = document.createElement('span'); size.className = 'sizeText'; size.textContent = p.size; choices.append(size);
    }
    const label = document.createElement('label'); label.textContent = 'Fragrância';
    const frag = document.createElement('select'); frag.setAttribute('aria-label', 'Fragrância de ' + p.name);
    for (const f of p.frags) frag.add(new Option(f, f));
    label.append(frag); choices.append(label); frag.onchange = update;
    function update() {
      const n = cart.find(x => x.id === p.id && x.frag === frag.value)?.qty || 0;
      article.querySelector('.price').textContent = money(price(p));
      article.querySelector('.priceMode').textContent = mode();
      article.querySelector('.stock').textContent = n >= limit(p) ? 'Limite desta fragrância no carrinho' : (limit(p) - n) + ' un. para adicionar nesta fragrância';
      article.querySelector('.add').disabled = n >= limit(p);
    }
    article.querySelector('.add').onclick = () => { addItem(p, frag.value); update(); };
    update(); $('grid').append(article);
  }
  $('pricingNote').textContent = city === 'other'
    ? 'Valores para fechamento pela Shopee. Frete confirmado no atendimento.'
    : 'Valores de entrega local. Para outras cidades, confira os valores pela Shopee no carrinho.';
  const kit = product('kit');
  const saving = ['home','lencois','difusor'].reduce((s, id) => s + price(product(id)), 0) - price(kit);
  renderPromo();
  $('kitSaving').textContent = money(price(kit)) + ' · Economia de ' + money(saving) + ' nos produtos · ' + mode();
  renderCart();
}
function addItem(p, frag) {
  const item = cart.find(x => x.id === p.id && x.frag === frag);
  if (item && item.qty >= limit(p)) return;
  if (item) item.qty++; else cart.push({id:p.id, frag, qty:1});
  save(); renderCart(); toast(p.name + (p.promo ? ' com 10% OFF' : '') + ' adicionado ao carrinho');
}
function renderPromo() {
  $('promoGrid').replaceChildren();
  for (const p of PRODUCTS.filter(x => x.promo)) {
    const article = document.createElement('article'); article.className = 'promoCard';
    article.innerHTML = '<div class="promoPhoto"><span class="promoBadge">-10%</span></div><div class="promoInfo"><span class="eyebrow"></span><h3></h3><p></p><label>Fragrância<select></select></label><div class="promoBuy"><div><s class="promoFull"></s><strong class="price"></strong><span class="priceMode"></span></div><button class="add">Adicionar com 10% OFF</button></div><span class="stock"></span></div>';
    for (const image of p.images) {
      const img = document.createElement('img'); img.loading = 'lazy'; img.src = 'assets/' + image + '.png'; img.alt = product(image)?.name || p.name;
      article.querySelector('.promoPhoto').append(img);
    }
    article.querySelector('.promoPhoto').classList.toggle('isPair', p.images.length > 1);
    article.querySelector('.eyebrow').textContent = p.size + ' · Mesma fragrância';
    article.querySelector('h3').textContent = p.name;
    article.querySelector('.promoInfo > p').textContent = p.desc;
    const frag = article.querySelector('select'); frag.setAttribute('aria-label', 'Fragrância do ' + p.name);
    for (const f of p.frags) frag.add(new Option(f, f));
    function update() {
      const n = cart.find(x => x.id === p.id && x.frag === frag.value)?.qty || 0;
      article.querySelector('.promoFull').textContent = 'De ' + money(fullPrice(p));
      article.querySelector('.price').textContent = money(price(p));
      article.querySelector('.priceMode').textContent = 'Economia de ' + money(fullPrice(p) - price(p)) + ' · ' + mode();
      article.querySelector('.stock').textContent = n >= limit(p) ? 'Limite desta fragrância no carrinho' : '';
      article.querySelector('.add').disabled = n >= limit(p);
    }
    frag.onchange = update;
    article.querySelector('.add').onclick = () => { addItem(p, frag.value); update(); };
    update(); $('promoGrid').append(article);
  }
}
function renderCart() {
  const subtotal = cart.reduce((s, x) => s + price(product(x.id)) * x.qty, 0);
  const count = cart.reduce((s, x) => s + x.qty, 0);
  $('count').textContent = count; $('mobileCount').textContent = count;
  $('items').replaceChildren();
  if (!cart.length) {
    const empty = document.createElement('p'); empty.className = 'small';
    empty.textContent = 'Seu carrinho está vazio. Encontre seus favoritos no catálogo.';
    $('items').append(empty);
  }
  cart.forEach((x, i) => {
    const p = product(x.id), div = document.createElement('div'); div.className = 'item';
    const head = document.createElement('div'); head.className = 'itemHead';
    const image = document.createElement('img'); image.src = 'assets/' + p.image + '.png'; image.alt = p.name;
    const info = document.createElement('div'), title = document.createElement('strong'), detail = document.createElement('p');
    title.textContent = p.name + ' · ' + p.size + (p.promo ? ' · 10% OFF' : '');
    detail.textContent = x.frag + ' · ' + money(price(p) * x.qty) + (p.promo ? ' (de ' + money(fullPrice(p) * x.qty) + ')' : '');
    info.append(title, detail); head.append(image, info); div.append(head);
    const row = document.createElement('div'); row.className = 'quantity';
    for (const [text, delta] of [['−', -1], ['+', 1]]) {
      const b = document.createElement('button'); b.textContent = text;
      b.setAttribute('aria-label', (delta > 0 ? 'Aumentar' : 'Diminuir') + ' quantidade de ' + p.name);
      b.disabled = delta > 0 && x.qty >= limit(p);
      b.onclick = () => { x.qty += delta; if (x.qty <= 0) cart.splice(i, 1); save(); render(); };
      row.append(b);
      if (delta === -1) { const span = document.createElement('span'); span.textContent = x.qty; row.append(span); }
    }
    const remove = document.createElement('button'); remove.className = 'remove'; remove.textContent = 'Remover';
    remove.onclick = () => {cart.splice(i, 1); save(); render();};
    row.append(remove); div.append(row); $('items').append(div);
  });
  $('outsideFields').hidden = city !== 'other';
  const freight = isLocal() ? FREIGHT[city] : 0;
  $('deliveryInfo').textContent = !city ? 'Escolha a cidade para confirmar os valores e o frete.'
    : isLocal() ? 'Valores de entrega local · ' + (freight ? 'Frete de ' + money(freight) : 'Frete grátis') + ' em ' + city + '.'
    : 'Valores pela Shopee. A Camila combina o fechamento e confirma o frete com você.';
  $('totals').innerHTML = '<p><span>' + (city ? 'Subtotal dos produtos' : 'Subtotal estimado · entrega local') + '</span><span>' + money(subtotal) + '</span></p><p><span>Frete</span><span>' + (!city ? 'Selecione a cidade' : isLocal() ? (freight ? money(freight) : 'Grátis') : 'A confirmar') + '</span></p><p><span>' + (!city ? 'Estimativa sem frete' : isLocal() ? 'Total do pedido' : 'Produtos sem frete') + '</span><span>' + money(subtotal + freight) + '</span></p>';
  $('cartRoute').textContent = !city ? 'Selecione a cidade acima para confirmar o total antes de enviar.'
    : isLocal() ? 'Entrega local em ' + city + '.'
    : 'Outra região: fechamento pela Shopee, organizado no atendimento.';
  $('checkout').disabled = !cart.length;
}
for (const name of ['Todos','Ambientes','Tecidos','Corpo','Sachês','Kits','Aprenda']) {
  const b = document.createElement('button'); b.textContent = name; b.className = (name === filter ? 'active' : '') + (name === 'Aprenda' ? ' learnFilter' : '');
  b.setAttribute('aria-pressed', String(name === filter)); b.onclick = () => setCategory(name); $('filters').append(b);
}
$('city').onchange = () => {city = $('city').value; save(); render();};
$('search').oninput = () => filter === 'Aprenda' ? setCategory('Todos') : render();
function openCart() { renderCart(); $('cart').showModal(); }
$('openCart').onclick = $('mobileCart').onclick = openCart;
$('closeCart').onclick = $('continueShopping').onclick = () => {$('cart').close(); render();};
$('closePhoto').onclick = () => $('photo').close();
$('showKit').onclick = () => setCategory('Kits');
document.querySelectorAll('[data-category]').forEach(a => a.onclick = () => setCategory(a.dataset.category));
$('checkout').onclick = () => {
  if (!cart.length) return;
  if (!city) { $('city').focus(); toast('Selecione sua cidade no carrinho.'); return; }
  const name = $('customer').value.trim(), outside = $('outsideCity').value.trim();
  if (!name) { $('customer').focus(); toast('Informe seu nome.'); return; }
  if (city === 'other' && !outside) { $('outsideCity').focus(); toast('Informe cidade e estado.'); return; }
  const subtotal = cart.reduce((s, x) => s + price(product(x.id)) * x.qty, 0), freight = isLocal() ? FREIGHT[city] : 0;
  const link = new URL(location.href);
  link.hash = 'pedido=' + encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify({city, cart})))));
  const lines = cart.map(x => {
    const p = product(x.id);
    return '• ' + x.qty + 'x ' + p.name + ' ' + p.size + (p.promo ? ' (PROMOÇÃO 10% OFF)' : '') + ' | ' + x.frag + ' | Unitário: ' + money(price(p)) + (p.promo ? ' (de ' + money(fullPrice(p)) + ')' : '') + ' | Subtotal: ' + money(price(p) * x.qty);
  });
  const promoNote = cart.some(x => product(x.id).promo) ? '\n\nPedido com 10% de desconto da promoção do site nos kits marcados.' : '';
  const msg = 'Olá, Camila! Meu nome é ' + name + '. Montei este pedido na TBC:\n\n' + lines.join('\n') + promoNote +
    '\n\nCidade: ' + (isLocal() ? city : outside) +
    '\nModalidade: ' + mode() +
    '\nSubtotal dos produtos: ' + money(subtotal) +
    '\nFrete: ' + (isLocal() ? (freight ? money(freight) : 'Grátis') : 'A confirmar pela Shopee') +
    '\n' + (isLocal() ? 'Total do pedido' : 'Total dos produtos (sem frete)') + ': ' + money(subtotal + freight) +
    '\n\nCarrinho: ' + link.href + '\n\nPode confirmar a disponibilidade e o fechamento?';
  if (typeof gtag === 'function') gtag('event', 'conversion', {send_to: 'AW-18498510777/MD9mCKyHiJUdELm_4_RE', value: subtotal + freight, currency: 'BRL'});
  window.open('https://wa.me/5547991303031?text=' + encodeURIComponent(msg), '_blank', 'noopener');
};
if (typeof CONTACTS !== 'undefined' && CONTACTS.instagram) {
  try {
    const url = new URL(CONTACTS.instagram);
    if (url.protocol === 'https:' && ['instagram.com','www.instagram.com'].includes(url.hostname)) {
      document.querySelectorAll('[data-instagram]').forEach(a => {a.href = url.href; a.hidden = false;});
    }
  } catch {}
}
render();

// Natal: troca as cenas da abertura pelos 4 kits. As cenas originais continuam no index.html e voltam com NATAL_HERO = false.
(() => {
  if (typeof NATAL_HERO === 'undefined' || !NATAL_HERO || typeof NATAL === 'undefined' || !NATAL.length) return;
  const box = document.querySelector('.campaignSlides'), dotsBox = document.querySelector('.campaignDots');
  if (!box || !dotsBox) return;
  box.replaceChildren(); dotsBox.replaceChildren();
  NATAL.forEach((k, i) => {
    const slide = document.createElement('article');
    slide.className = 'campaignSlide campaignNatal' + (i ? '' : ' isActive'); slide.dataset.slide = i; slide.hidden = i > 0;
    slide.setAttribute('role', 'group'); slide.setAttribute('aria-roledescription', 'cena'); slide.setAttribute('aria-label', (i + 1) + ' de ' + NATAL.length + ': Kit de Natal ' + k.name);
    const [scene, ink, accent] = k.colors || ['#efe0c8', '#4a2f22', '#a8322d'];
    slide.style.cssText = '--scene:' + scene + ';--sceneInk:' + ink + ';--sceneAccent:' + accent;
    slide.innerHTML = '<svg class="botanic plantLeft" aria-hidden="true"><use href="#botanic-leaf"/></svg><svg class="botanic plantRight" aria-hidden="true"><use href="#botanic-leaf"/></svg><div class="campaignInner"><div class="campaignPhoto"><span class="natalBadge"></span><img></div><div class="campaignCopy"><span class="eyebrow">COLEÇÃO DE NATAL 2026</span><h1>Kit de Natal<br><em></em></h1><p>Difusor de Varetas + Home Spray + pano de louça natalino, na caixa de presente.</p><div class="natalHeroPrice"><strong></strong><span></span></div><div class="natalHeroActions"><a class="button" target="_blank" rel="noopener">Quero esse kit</a><a class="natalHeroAll" href="#natal">Ver os 4 kits ↓</a></div><span class="campaignSignature">TBC · CASA & BEM-ESTAR</span></div></div>';
    slide.querySelector('.natalBadge').textContent = NATAL_BADGE;
    const img = slide.querySelector('img'); img.src = 'assets/' + k.image + '.jpg'; img.alt = 'Kit de Natal TBC ' + k.name + ': difusor, home spray e pano de louça natalino';
    if (!i) img.fetchPriority = 'high';
    slide.querySelector('h1 em').textContent = k.name + '.';
    slide.querySelector('.natalHeroPrice strong').textContent = money(NATAL_PRICE.local);
    slide.querySelector('.natalHeroPrice span').textContent = 'entrega local · ' + money(NATAL_PRICE.shopee) + ' pela Shopee';
    slide.querySelector('.button').href = 'https://wa.me/5547991303031?text=' + encodeURIComponent('Olá! Quero o Kit de Natal TBC ' + k.name + ' 🎄');
    box.append(slide);
    const dot = document.createElement('button'); dot.dataset.campaignDot = i; dot.setAttribute('aria-label', 'Ver Kit ' + k.name);
    if (!i) dot.setAttribute('aria-current', 'true');
    dotsBox.append(dot);
  });
  $('campaignCount').textContent = '01 / ' + String(NATAL.length).padStart(2, '0');
})();

// Abertura em três cenas: fotos preservadas e movimento nos elementos da página.
(() => {
  const campaign = document.querySelector('.campaign');
  if (!campaign) return;
  const slides = [...campaign.querySelectorAll('[data-slide]')];
  const dots = [...campaign.querySelectorAll('[data-campaign-dot]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, paused = reduced.matches, timer;
  function refreshTimer() {
    clearInterval(timer);
    if (!paused && !document.hidden) timer = setInterval(() => show(current + 1), 5000);
  }
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      slide.classList.toggle('isActive', i === current);
    });
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    $('campaignCount').textContent = String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  }
  function updatePause() {
    campaign.classList.toggle('isPaused', paused);
    $('campaignPause').textContent = paused ? 'Reproduzir' : 'Pausar';
    $('campaignPause').setAttribute('aria-label', paused ? 'Reproduzir troca automática dos destaques' : 'Pausar troca automática dos destaques');
    refreshTimer();
  }
  dots.forEach((dot, i) => dot.onclick = () => {show(i); refreshTimer();});
  $('campaignNext').onclick = () => {show(current + 1); refreshTimer();};
  $('campaignPrev').onclick = () => {show(current - 1); refreshTimer();};
  $('campaignPause').onclick = () => {paused = !paused; updatePause();};
  document.addEventListener('visibilitychange', refreshTimer);
  reduced.addEventListener('change', () => {paused = reduced.matches; updatePause();});
  document.querySelectorAll('[data-product]').forEach(a => a.onclick = () => {
    $('search').value = a.dataset.product; setCategory('Corpo');
  });
  const kitButton = campaign.querySelector('[data-category]');
  if (kitButton) kitButton.onclick = () => {$('search').value = ''; setCategory('Kits');};
  show(0); updatePause();
})();
// Coleção de Natal: um cartão por kit; o botão abre o WhatsApp com o nome do kit.
function renderNatal() {
  const section = $('natal'); if (!section) return;
  if (typeof NATAL === 'undefined' || !NATAL.length) { section.hidden = true; return; }
  $('natalGrid').replaceChildren();
  for (const k of NATAL) {
    const card = document.createElement('article'); card.className = 'natalCard';
    card.innerHTML = '<div class="natalPhoto"><span class="natalBadge"></span><img loading="lazy"></div><div class="natalInfo"><span class="eyebrow">Kit de Natal TBC</span><h3></h3><div class="natalPrices"><strong></strong><span></span></div><a class="natalBuy" target="_blank" rel="noopener">Quero esse kit</a></div>';
    card.querySelector('.natalBadge').textContent = NATAL_BADGE;
    const img = card.querySelector('img'); img.src = 'assets/' + k.image + '.jpg'; img.alt = 'Kit de Natal TBC ' + k.name + ': difusor, home spray e pano de louça natalino';
    card.querySelector('h3').textContent = k.name;
    card.querySelector('strong').textContent = money(NATAL_PRICE.local);
    card.querySelector('.natalPrices span').textContent = 'entrega local · ' + money(NATAL_PRICE.shopee) + ' pela Shopee';
    card.querySelector('.natalBuy').href = 'https://wa.me/5547991303031?text=' + encodeURIComponent('Olá! Quero o Kit de Natal TBC ' + k.name + ' 🎄');
    $('natalGrid').append(card);
  }
}
renderNatal();
