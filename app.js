// ===================== pbay — front-end logic =====================
// Vanilla JS, no deps. Builds the deal carousel + listing grid from
// the LISTINGS array below. Prices are in $PUMP; USD shown as reference.

// ----- Reference rate (display only) -----
const PUMP_USD = 0.00482;          // approx 1 $PUMP = $0.00482 USD
const usd = (pump) => (pump * PUMP_USD).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const fmtPump = (n) => n.toLocaleString('en-US');

// ----- Real product photos via Unsplash (royalty-free, optimized via their CDN params) -----
const img = (id, w=600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${w}&q=70`;

const LISTINGS = [
  { title: 'Wireless Noise-Cancelling Headphones — Over-Ear',     price: 4250,  list: 5800, cond: 'New',      seller: 'audiophile.sol', rating: 99.6, shipsFree: true,  bin: true,  img: img('1505740420928-5e560c06d30e') },
  { title: 'Vintage Mechanical Keyboard · Cherry MX Blue 87-key',  price: 2150,              cond: 'Used',     seller: 'keysmash',       rating: 98.1, shipsFree: false, bin: true,  img: img('1587829741301-dc798b83add3') },
  { title: 'Air Max Sneakers — Men US 10.5 — Triple White',       price: 3120,              cond: 'New',      seller: 'sole.king',      rating: 99.9, shipsFree: true,  bin: true,  img: img('1542291026-7eec264c27ff') },
  { title: '1st Edition Holographic Card — Graded PSA 9',         price: 18400,             cond: 'Used',     seller: 'cardvault',      rating: 99.4, shipsFree: true,  auction: true, bids: 14, endsHrs: 6,  img: img('1606503153255-59d8b8b82176') },
  { title: 'GPU · Latest-gen 24GB GDDR7 — Sealed',                price: 92000,             cond: 'New',      seller: 'rigsnstuff',     rating: 100,  shipsFree: true,  bin: true,  hot: true, img: img('1591488320449-011701bb6704') },
  { title: 'Acoustic Guitar — Solid Spruce Top — Dreadnought',    price: 7800,              cond: 'Used',     seller: 'stringthing',    rating: 98.8, shipsFree: false, bin: true,  img: img('1510915361894-db8b60106cb1') },
  { title: 'Smartwatch · Titanium Edition — 45mm — Cellular',     price: 6400,              cond: 'Open Box', seller: 'wristcandy',     rating: 97.5, shipsFree: true,  bin: true,  img: img('1523275335684-37898b6baf30') },
  { title: 'Hardware Wallet — Cold Storage — Sealed Box',         price: 1380,              cond: 'New',      seller: 'cryptocache',    rating: 100,  shipsFree: true,  bin: true,  tag: 'Crypto Gear', img: img('1639762681485-074b7f938ba0') },
  { title: 'Mountain Bike — 29" Carbon Frame — Size L',           price: 14500,             cond: 'Used',     seller: 'trailrider',     rating: 98.2, shipsFree: false, bin: true,  img: img('1485965127307-c0bd7df57ada') },
  { title: 'Espresso Machine — Dual Boiler — PID Controlled',     price: 9750,              cond: 'New',      seller: 'baristabin',     rating: 99.3, shipsFree: true,  bin: true,  img: img('1572119865084-43c285814d63') },
  { title: 'Drone with 4K Gimbal Camera — 45min Flight Time',     price: 8200,              cond: 'New',      seller: 'aerogear',       rating: 99.1, shipsFree: true,  bin: true,  img: img('1473968512647-3e447244af8f') },
  { title: 'Designer Handbag — Mini · Black Leather',             price: 5600,              cond: 'Used',     seller: 'closetdrop',     rating: 99.7, shipsFree: true,  auction: true, bids: 7,  endsHrs: 22, img: img('1584917865442-de89df76afd3') },
];

const DEALS = [
  { title: 'Refurb Smartphone — Unlocked 256GB',     price: 3200,  list: 5500, off:42, img: img('1511707171634-5f897ff02aa9') },
  { title: '4K OLED Monitor 32" — 240Hz',            price: 11200, list:14800, off:24, img: img('1527443224154-c4a3942d3acf') },
  { title: 'Premium Coffee Beans — 5lb Whole',       price: 380,   list:  540, off:30, img: img('1559056199-641a0ac8b55e') },
  { title: 'Sneakers — Limited Edition',             price: 4100,  list: 5400, off:24, img: img('1595950653106-6c9ebd614d3a') },
  { title: 'Action Cam Pro — Bundle',                price: 5300,  list: 7900, off:33, img: img('1502920917128-1aa500764cbd') },
  { title: 'Wireless Earbuds — ANC',                 price: 1450,  list: 2300, off:37, img: img('1606220588913-b3aacb4d2f46') },
  { title: 'Smart LED Strip 5m — Wi-Fi',             price:  320,  list:  480, off:33, img: img('1565814329452-e1efa11c5b89') },
  { title: 'Skateboard Deck — Pro Series',           price:  580,  list:  820, off:29, img: img('1520045892732-304bc3ac5d8e') },
];

const CATEGORIES = [
  { name: 'Electronics',  img: img('1498049794561-7780e7231661', 400) },
  { name: 'Fashion',      img: img('1483985988355-763728e1935b', 400) },
  { name: 'Home',         img: img('1555041469-a586c61ea9bc',   400) },
  { name: 'Sports',       img: img('1517649763962-0c623066013b', 400) },
  { name: 'Collectibles', img: img('1606503153255-59d8b8b82176', 400) },
  { name: 'Crypto Gear',  img: img('1639762681485-074b7f938ba0', 400) },
  { name: 'Vehicles',     img: img('1492144534655-ae79c964c9d7', 400) },
  { name: 'Auto Parts',   img: img('1530046339915-78e95c0fb1c4', 400) },
];

// ----- Helpers -----
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
function toast(msg, ms=2400){
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { el.hidden = true; }, ms);
}
const gradStyle = (idx) => {
  const [a,b] = GRADIENTS[idx % GRADIENTS.length];
  return `background:linear-gradient(135deg, ${a}, ${b})`;
};

// ----- Render deals -----
function renderDeals(){
  const row = $('#deal-row'); if (!row) return;
  row.innerHTML = DEALS.map((d, i) => `
    <a class="deal-card" href="#item-deal-${i}" data-deal="${i}">
      <div class="thumb"><img src="${d.img}" alt="" loading="lazy" /></div>
      <div class="body">
        <p class="title">${d.title}</p>
        <p class="price">${fmtPump(d.price)} <span class="pump">$PUMP</span>
          ${d.list ? `<span class="strike">${fmtPump(d.list)}</span>` : ''}
        </p>
        <p class="muted small">~${usd(d.price)}${d.list ? ` · was ${usd(d.list)}` : ''}</p>
        <span class="badge">${d.off}% OFF</span>
      </div>
    </a>
  `).join('');
}

function renderCategories(){
  const grid = $('#tile-grid'); if (!grid) return;
  grid.innerHTML = CATEGORIES.map((c, i) => `
    <a class="tile" href="#cat-${c.name.toLowerCase().replace(/\W+/g,'-')}" data-cat="${c.name}">
      <div class="tile-art"><img src="${c.img}" alt="" loading="lazy" /></div>
      <span>${c.name}</span>
    </a>
  `).join('');
}

// ----- Watchlist state -----
const watchlist = new Set();
function toggleWatch(idx){
  if (watchlist.has(idx)){ watchlist.delete(idx); toast('Removed from watchlist'); }
  else { watchlist.add(idx); toast('Added to watchlist'); }
  refreshCart();
}

// ----- Cart -----
const cart = [];
function refreshCart(){
  const el = $('#cart-count'); if (el) el.textContent = String(cart.length);
}
function addToCart(item){
  cart.push(item); refreshCart();
  toast(`Added: ${item.title.slice(0, 36)}${item.title.length>36?'…':''}`);
}

// ----- Render listings -----
function renderListings(){
  const grid = $('#listing-grid'); if (!grid) return;
  grid.innerHTML = LISTINGS.map((it, i) => {
    const tagBin = it.bin ? '<span class="tag bin">Buy It Now</span>' : '';
    const tagAuc = it.auction ? `<span class="tag auc">Auction · ${it.bids||0} bids</span>` : '';
    const tagNew = it.cond === 'New' ? '<span class="tag new">Brand New</span>' : '';
    const tagHot = it.hot ? '<span class="tag hot">Hot Listing</span>' : '';
    const ends = it.auction ? `<div class="meta">Ends in ${it.endsHrs}h</div>` : '';
    const free = it.shipsFree ? '<span class="free">Free shipping</span>' : 'Shipping calculated';
    return `
    <article class="card" data-i="${i}">
      <a class="thumb" href="#item-${i}" data-open="${i}" aria-label="${it.title.replace(/"/g,'&quot;')}">
        <img src="${it.img}" alt="" loading="lazy" />
        <button class="watch" type="button" aria-label="Add to watchlist" data-watch="${i}">♡</button>
      </a>
      <div class="body">
        <a class="title-link" href="#item-${i}" data-open="${i}"><p class="title">${it.title}</p></a>
        <div class="price-row">
          <p class="price">${fmtPump(it.price)} <span class="pump">$PUMP</span></p>
          ${it.list ? `<span class="strike">${fmtPump(it.list)}</span>` : ''}
        </div>
        <p class="usd">~${usd(it.price)}</p>
        <div class="meta">${free} · ${it.cond}</div>
        <div class="meta">Seller: <a href="#seller-${it.seller}" data-seller="${it.seller}"><strong>${it.seller}</strong></a> · ${it.rating}% pos</div>
        ${ends}
        <div class="tag-row">${tagBin}${tagAuc}${tagNew}${tagHot}</div>
        <div class="cta-row">
          ${it.bin ? `<button class="btn-mini primary" data-buy="${i}">Buy Now</button>` : ''}
          ${it.auction ? `<button class="btn-mini primary" data-bid="${i}">Place Bid</button>` : ''}
          <button class="btn-mini" data-offer="${i}">Make Offer</button>
        </div>
      </div>
    </article>
    `;
  }).join('');

  const count = $('#result-count');
  if (count) count.textContent = `Showing ${LISTINGS.length} results`;
}

// ----- Item detail modal -----
function openItem(idx){
  const it = LISTINGS[idx]; if (!it) return;
  const modal = $('#item-modal');
  $('#im-img').src = it.img;
  $('#im-title').textContent = it.title;
  $('#im-price').innerHTML = `${fmtPump(it.price)} <span class="pump">$PUMP</span>`;
  $('#im-usd').textContent = `~${usd(it.price)} USD`;
  $('#im-cond').textContent = it.cond;
  $('#im-ship').textContent = it.shipsFree ? 'Free shipping' : 'Shipping calculated at checkout';
  $('#im-seller').textContent = it.seller;
  $('#im-rating').textContent = `${it.rating}% positive feedback`;
  $('#im-bid').hidden = !it.auction;
  $('#im-buy').hidden = !it.bin;
  $('#im-buy').onclick = () => { addToCart(it); closeModal(modal); };
  $('#im-bid').onclick = () => { it.price += Math.round(it.price * 0.05); it.bids = (it.bids||0)+1; renderListings(); openItem(idx); toast('Bid placed.'); };
  $('#im-offer').onclick = () => toast('Make-offer flow: connect a wallet to enable offers.');
  $('#im-watch').onclick = () => { toggleWatch(idx); $('#im-watch').textContent = watchlist.has(idx) ? '♥ Watching' : '♡ Add to watchlist'; };
  $('#im-watch').textContent = watchlist.has(idx) ? '♥ Watching' : '♡ Add to watchlist';
  modal.removeAttribute('hidden');
}
function closeModal(el){ if (el) el.setAttribute('hidden',''); }

// ----- Wire up actions -----
function wireActions(){
  // Single delegated click handler
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button, a');
    if (!t) return;

    if (t.dataset.watch !== undefined){
      e.preventDefault(); e.stopPropagation();
      const i = Number(t.dataset.watch);
      toggleWatch(i);
      t.classList.toggle('active', watchlist.has(i));
      t.textContent = watchlist.has(i) ? '♥' : '♡';
      return;
    }
    if (t.dataset.buy !== undefined){
      e.preventDefault();
      addToCart(LISTINGS[Number(t.dataset.buy)]);
      return;
    }
    if (t.dataset.bid !== undefined){
      e.preventDefault();
      const it = LISTINGS[Number(t.dataset.bid)];
      it.price += Math.round(it.price * 0.05); it.bids = (it.bids||0) + 1;
      renderListings();
      toast(`Bid placed: ${fmtPump(it.price)} $PUMP`);
      return;
    }
    if (t.dataset.offer !== undefined){
      e.preventDefault();
      toast('Make-offer flow: connect a wallet to enable offers.');
      return;
    }
    if (t.dataset.open !== undefined){
      e.preventDefault();
      openItem(Number(t.dataset.open));
      return;
    }
    if (t.dataset.deal !== undefined){
      e.preventDefault();
      toast(`Deal: ${DEALS[Number(t.dataset.deal)].title}`);
      return;
    }
    if (t.dataset.cat !== undefined){
      e.preventDefault();
      toast(`Browsing category: ${t.dataset.cat}`);
      document.getElementById('explore')?.scrollIntoView({behavior:'smooth'});
      return;
    }
    if (t.dataset.seller !== undefined){
      e.preventDefault();
      toast(`Seller: ${t.dataset.seller} — store page coming soon.`);
      return;
    }
    if (t.matches('[data-close]')){
      t.closest('.modal')?.setAttribute('hidden','');
      return;
    }
    if (t.id === 'open-signin'){
      e.preventDefault();
      $('#signin-modal')?.removeAttribute('hidden');
      return;
    }
    if (t.id === 'connect-wallet-2'){
      toast('Wallet connect: Phantom / Solflare / Backpack.');
      return;
    }
    if (t.id === 'search-btn' || t.matches('.search-btn')){
      e.preventDefault();
      const q = $('#search-input')?.value?.trim();
      toast(q ? `Searching for "${q}"…` : 'Type something to search');
      return;
    }
    if (t.id === 'search-cat'){
      e.preventDefault();
      toast('Category picker coming soon.');
      return;
    }
  });

  // Enter key in search
  $('#search-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter'){ e.preventDefault(); $('#search-btn').click(); }
  });

  // View toggle
  $$('.vt').forEach((b) => b.addEventListener('click', () => {
    $$('.vt').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    const grid = $('#listing-grid');
    if (b.dataset.view === 'list'){
      grid.style.gridTemplateColumns = '1fr';
    } else {
      grid.style.gridTemplateColumns = '';
    }
  }));

  // ESC closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $$('.modal:not([hidden])').forEach((m) => m.setAttribute('hidden',''));
  });
}

// ----- Live $PUMP/USD wiggle (display only) -----
function tickPump(){
  const el = $('#pump-usd'); if (!el) return;
  const wiggle = (Math.random() - 0.5) * 0.00006;
  const v = Math.max(0, PUMP_USD + wiggle);
  el.textContent = `≈ $${v.toFixed(5)}`;
}

// ----- Init -----
document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderDeals();
  renderListings();
  wireActions();
  refreshCart();
  tickPump();
  setInterval(tickPump, 4000);
});
