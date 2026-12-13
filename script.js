const KEY = 'etalase_minimal_v3';
let storageBlocked = false;

function safeGet(k) {
  try {
    return window.localStorage.getItem(k);
  } catch (e) {
    storageBlocked = true;
    return null;
  }
}

function safeSet(k, v) {
  try {
    window.localStorage.setItem(k, v);
    return true;
  } catch (e) {
    storageBlocked = true;
    return false;
  }
}

function getDefaultData() {
  return {
    settings: {
      name: 'Etalase Akun',
      tagline: 'Katalog digital & pembayaran langsung di website',
      footer: '© 2026 Etalase Akun • Pembayaran Resmi Lewat Website',
      pass: 'admin123',
      accent: '#6366f1'
    },
    etalase: [
      { id: 1, name: 'Etalase Utama', desc: 'Koleksi akun pilihan siap pakai' },
      { id: 2, name: 'Etalase Promo', desc: 'Penawaran spesial harga hemat' }
    ],
    products: [
      {
        id: 101,
        etalaseId: 1,
        title: 'Akun Game Rank Mythic',
        cat: 'Mobile Legends',
        price: 150000,
        cap: '• Rank Mythic Honor\n• 110+ Skin & Hero Lengkap\n• Bind email aman (siap ganti)\n• Garansi penuh',
        status: 'ready',
        img: ''
      },
      {
        id: 102,
        etalaseId: 2,
        title: 'Akun Starter Hemat',
        cat: 'Game',
        price: 50000,
        cap: '• Cocok untuk akun kedua\n• Login bersih & siap pakai',
        status: 'ready',
        img: ''
      }
    ],
    payments: [
      {
        id: 1,
        name: 'DANA / E-Wallet',
        num: '081234567890',
        owner: 'Nama Toko Kamu',
        cap: 'Transfer sesuai total harga, lalu unggah bukti transfer & klik Konfirmasi Pembayaran.',
        img: ''
      }
    ],
    orders: []
  };
}

let db = null;
try {
  db = JSON.parse(safeGet(KEY) || 'null');
} catch (e) {
  db = null;
}
if (!db || !db.settings) db = getDefaultData();

let admin = false;
let activeEtalaseFilter = 'all';
let tmpImg = {};
let currentCheckoutProdId = null;
let lastInvoiceText = '';
let toastTimer = null;

const $ = id => document.getElementById(id);
const rp = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ph = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect fill="#0d1017" width="100%" height="100%"/><text x="50%" y="50%" fill="#475569" text-anchor="middle" font-family="sans-serif" font-size="16">Tanpa Gambar</text></svg>'
);

function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast('Gagal menyalin otomatis, silakan salin manual.');
  }
  document.body.removeChild(ta);
}

function askConfirm(message, onConfirm) {
  $('confirmMsg').textContent = message;
  $('confirmYesBtn').onclick = () => {
    closeM('mConfirm');
    onConfirm();
  };
  $('mConfirm').classList.add('show');
}

function save() {
  const ok = safeSet(KEY, JSON.stringify(db));
  if (!ok && !storageBlocked) {
    showToast('Penyimpanan penuh! Hapus pesanan lama atau kecilkan gambar.');
  }
}

function applyTheme() {
  const accent = (db.settings && db.settings.accent) || '#6366f1';
  document.documentElement.style.setProperty('--accent', accent);
}

function render() {
  applyTheme();
  const s = db.settings;
  $('storeName').textContent = s.name;
  $('storeTagline').textContent = s.tagline || '';
  $('footer').textContent = s.footer;
  document.title = s.name;

  const pendingCount = (db.orders || []).filter(o => o.status === 'pending').length;
  $('headerOrderBadge').textContent = pendingCount;
  $('ordersBadge').textContent = pendingCount;

  if (storageBlocked) {
    $('storageNotice').style.display = 'block';
  }

  const tabsHtml = [
    `<button type="button" class="tab ${activeEtalaseFilter === 'all' ? 'active' : ''}" onclick="setFilter('all')">Semua Etalase (${db.products.length})</button>`,
    ...db.etalase.map(e => {
      const count = db.products.filter(p => p.etalaseId === e.id).length;
      return `<button type="button" class="tab ${activeEtalaseFilter === e.id ? 'active' : ''}" onclick="setFilter(${e.id})">${esc(e.name)} (${count})</button>`;
    })
  ].join('');
  $('etalaseTabs').innerHTML = tabsHtml;

  const q = $('q').value.toLowerCase().trim();
  const sortMode = $('sortSelect').value;
  const visibleEtalase = activeEtalaseFilter === 'all'
    ? db.etalase
    : db.etalase.filter(e => e.id === activeEtalaseFilter);

  if (!visibleEtalase.length) {
    $('etalaseContainer').innerHTML = '<div class="empty">Belum ada etalase. Buka menu <b>⚙️ Pengaturan</b> → Login Admin lalu klik <b>+ Tambah Etalase</b>.</div>';
    return;
  }

  $('etalaseContainer').innerHTML = visibleEtalase.map(e => {
    let prods = db.products.filter(p =>
      p.etalaseId === e.id &&
      (p.title + ' ' + p.cat + ' ' + p.cap).toLowerCase().includes(q)
    );

    if (sortMode === 'cheap') {
      prods = [...prods].sort((a, b) => a.price - b.price);
    } else if (sortMode === 'expensive') {
      prods = [...prods].sort((a, b) => b.price - a.price);
    }

    return `
      <section class="etalase-section">
        <div class="etalase-head">
          <div>
            <div class="etalase-title-wrap">
              <h2>${esc(e.name)}</h2>
              <span class="pill-count">${prods.length} produk</span>
            </div>
            ${e.desc ? `<div class="etalase-desc">${esc(e.desc)}</div>` : ''}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="admin sm" onclick="openProd(null, ${e.id})">+ Produk di Sini</button>
            <button type="button" class="admin sec sm" onclick="openEtalase(${e.id})">Edit Etalase</button>
            <button type="button" class="admin red sm" onclick="delEtalase(${e.id})">Hapus Etalase</button>
          </div>
        </div>

        ${prods.length ? `
          <div class="grid">
            ${prods.map(p => `
              <div class="card">
                <div class="card-img-wrap">
                  <img src="${p.img || ph}" onclick="zoom(this.src)" alt="${esc(p.title)}">
                  <span class="status-badge ${p.status}">${p.status === 'sold' ? 'SOLD' : 'READY'}</span>
                </div>
                <div class="b">
                  ${p.cat ? `<span class="cat-tag">${esc(p.cat)}</span>` : ''}
                  <div class="card-title">${esc(p.title)}</div>
                  <div class="price">${rp(p.price)}</div>
                  <div class="cap">${esc(p.cap)}</div>
                  <div class="row">
                    ${p.status === 'ready'
                      ? `<button type="button" class="green" onclick="openCheckout(${p.id})">Beli Sekarang</button>`
                      : `<button type="button" class="sec" disabled style="opacity:0.5;cursor:not-allowed">Terjual</button>`}
                    <button type="button" class="admin sec sm" onclick="openProd(${p.id})">Edit</button>
                    <button type="button" class="admin red sm" onclick="delProd(${p.id})">Hapus</button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<div class="empty">Belum ada produk di <b>${esc(e.name)}</b>.</div>`}
      </section>
    `;
  }).join('');
}

function setFilter(val) {
  activeEtalaseFilter = val;
  render();
}

// === MENU PENGATURAN & LOGIN ADMIN ===
function openSettingsMenu() {
  $('loginErr').style.display = 'none';
  $('loginPass').value = '';
  $('trackResult').innerHTML = '';

  if (admin) {
    $('adminLoginSection').style.display = 'none';
    $('adminPanelSection').style.display = 'block';
    const s = db.settings;
    $('sName').value = s.name || '';
    $('sTagline').value = s.tagline || '';
    $('sFoot').value = s.footer || '';
    $('sPass').value = s.pass || '';
    $('sAccent').value = s.accent || '#6366f1';
  } else {
    $('adminLoginSection').style.display = 'block';
    $('adminPanelSection').style.display = 'none';
  }

  $('mSettings').classList.add('show');
}

function submitLogin() {
  const inputPass = $('loginPass').value.trim();
  const realPass = String(db.settings.pass || 'admin123').trim();
  if (inputPass !== realPass) {
    $('loginErr').style.display = 'block';
    return;
  }
  admin = true;
  document.body.classList.add('isadmin');
  $('loginErr').style.display = 'none';
  openSettingsMenu();
  render();
  showToast('Berhasil masuk sebagai Admin');
}

function logoutAdmin() {
  admin = false;
  document.body.classList.remove('isadmin');
  openSettingsMenu();
  render();
  showToast('Keluar dari mode Admin');
}

function saveSet() {
  db.settings = {
    name: $('sName').value.trim() || 'Etalase Akun',
    tagline: $('sTagline').value.trim(),
    footer: $('sFoot').value.trim(),
    pass: $('sPass').value.trim() || 'admin123',
    accent: $('sAccent').value
  };
  save();
  render();
  showToast('Pengaturan website berhasil disimpan');
}

function resetDefaultData() {
  askConfirm('Kembalikan semua etalase, produk, dan pengaturan ke bawaan awal?', () => {
    db = getDefaultData();
    activeEtalaseFilter = 'all';
    save();
    openSettingsMenu();
    render();
    showToast('Data berhasil direset ke awal');
  });
}

// === LACAK PESANAN ===
function trackOrder() {
  const code = $('trackCodeInput').value.trim().toUpperCase();
  if (!code) return showToast('Masukkan kode pesanan terlebih dahulu');
  const found = (db.orders || []).find(o => o.code.toUpperCase() === code);
  if (!found) {
    $('trackResult').innerHTML = `<div style="font-size:12px;color:#fca5a5;padding:8px;background:var(--danger-bg);border-radius:8px">Kode pesanan <b>${esc(code)}</b> tidak ditemukan.</div>`;
    return;
  }
  $('trackResult').innerHTML = `
    <div class="invoice-box" style="margin:6px 0 0;padding:12px">
      <div class="invoice-row"><span>Kode</span><b>${esc(found.code)}</b></div>
      <div class="invoice-row"><span>Produk</span><b>${esc(found.productTitle)}</b></div>
      <div class="invoice-row"><span>Total</span><b style="color:var(--emerald)">${rp(found.price)}</b></div>
      <div class="invoice-row"><span>Status</span><b>${found.status === 'done' ? '✅ Lunas / Selesai' : '⏳ Menunggu Verifikasi'}</b></div>
    </div>
  `;
}

// === KELOLA ETALASE ===
function openEtalase(id) {
  const e = db.etalase.find(x => x.id === id) || {};
  $('mEtalaseTitle').textContent = id ? 'Edit Etalase' : 'Tambah Etalase Baru';
  $('eId').value = e.id || '';
  $('eName').value = e.name || '';
  $('eDesc').value = e.desc || '';
  $('mEtalase').classList.add('show');
}

function saveEtalase() {
  const id = +$('eId').value;
  const name = $('eName').value.trim();
  const desc = $('eDesc').value.trim();
  if (!name) return showToast('Nama etalase wajib diisi!');

  if (id) {
    const idx = db.etalase.findIndex(x => x.id === id);
    if (idx > -1) db.etalase[idx] = { id, name, desc };
  } else {
    db.etalase.push({ id: Date.now(), name, desc });
  }
  save();
  render();
  closeM('mEtalase');
  showToast('Etalase berhasil disimpan');
}

function delEtalase(id) {
  const target = db.etalase.find(x => x.id === id);
  if (!target) return;
  const count = db.products.filter(p => p.etalaseId === id).length;
  const msg = count > 0
    ? `Hapus "${target.name}" beserta ${count} produk di dalamnya?`
    : `Hapus etalase "${target.name}"?`;

  askConfirm(msg, () => {
    db.etalase = db.etalase.filter(x => x.id !== id);
    db.products = db.products.filter(p => p.etalaseId !== id);
    if (activeEtalaseFilter === id) activeEtalaseFilter = 'all';
    save();
    render();
    showToast('Etalase dihapus');
  });
}

// === KELOLA PRODUK ===
function openProd(id, defaultEtalaseId) {
  if (!db.etalase.length) {
    showToast('Buat minimal 1 etalase terlebih dahulu');
    return openEtalase();
  }
  const p = db.products.find(x => x.id === id) || {};
  $('mProdTitle').textContent = id ? 'Edit Produk' : 'Tambah Produk Baru';
  $('pId').value = p.id || '';

  $('pEtalase').innerHTML = db.etalase.map(e =>
    `<option value="${e.id}">${esc(e.name)}</option>`
  ).join('');
  $('pEtalase').value = p.etalaseId || defaultEtalaseId || db.etalase[0].id;

  $('pTitle').value = p.title || '';
  $('pCat').value = p.cat || '';
  $('pPrice').value = p.price || '';
  $('pCap').value = p.cap || '';
  $('pStatus').value = p.status || 'ready';
  $('pImg').value = '';
  tmpImg.pPrev = p.img || '';
  $('pPrev').src = p.img || '';
  $('pPrev').style.display = p.img ? 'block' : 'none';
  $('mProd').classList.add('show');
}

function saveProd() {
  const id = +$('pId').value;
  const obj = {
    id: id || Date.now(),
    etalaseId: +$('pEtalase').value,
    title: $('pTitle').value.trim(),
    cat: $('pCat').value.trim(),
    price: +$('pPrice').value,
    cap: $('pCap').value,
    status: $('pStatus').value,
    img: tmpImg.pPrev || ''
  };
  if (!obj.title) return showToast('Judul produk wajib diisi!');
  if (id) {
    const idx = db.products.findIndex(x => x.id === id);
    if (idx > -1) db.products[idx] = obj;
  } else {
    db.products.unshift(obj);
  }
  save();
  render();
  closeM('mProd');
  showToast('Produk berhasil disimpan');
}

function delProd(id) {
  askConfirm('Yakin ingin menghapus produk ini?', () => {
    db.products = db.products.filter(x => x.id !== id);
    save();
    render();
    showToast('Produk dihapus');
  });
}

// === CHECKOUT WEBSITE ===
function openCheckout(prodId) {
  const p = db.products.find(x => x.id === prodId);
  if (!p) return;
  if (!db.payments.length) {
    return showToast('Metode pembayaran belum diatur oleh admin.');
  }

  currentCheckoutProdId = prodId;
  const et = db.etalase.find(e => e.id === p.etalaseId);

  $('checkoutTitle').textContent = 'Checkout Pembayaran Website';
  $('checkoutStep1').style.display = 'block';
  $('checkoutStep2').style.display = 'none';

  $('checkoutProdInfo').innerHTML = `
    <img src="${p.img || ph}" alt="">
    <div>
      <div style="font-size:11px;color:var(--muted)">${et ? esc(et.name) : ''}</div>
      <div style="font-weight:600;font-size:14px">${esc(p.title)}</div>
      <div class="price" style="font-size:15px">${rp(p.price)}</div>
    </div>
  `;

  $('cBuyerName').value = '';
  $('cBuyerContact').value = '';
  $('cNote').value = '';
  $('cProofImg').value = '';
  tmpImg.cProofPrev = '';
  $('cProofPrev').style.display = 'none';

  $('cPaySelect').innerHTML = db.payments.map(y =>
    `<option value="${y.id}">${esc(y.name)} (${esc(y.num)})</option>`
  ).join('');

  updateCheckoutPay();
  $('mCheckout').classList.add('show');
}

function updateCheckoutPay() {
  const payId = +$('cPaySelect').value;
  const y = db.payments.find(x => x.id === payId);
  const p = db.products.find(x => x.id === currentCheckoutProdId);
  if (!y || !p) return;

  $('cPayDetails').innerHTML = `
    <div class="pay-detail-card">
      <div class="pay-detail-top">
        ${y.img ? `<img src="${y.img}" onclick="zoom(this.src)" title="Klik untuk memperbesar">` : ''}
        <div style="flex:1">
          <div style="font-weight:700;font-size:14px">${esc(y.name)}</div>
          <div style="font-size:15px;font-weight:700;color:var(--emerald);margin:2px 0">${esc(y.num)}</div>
          <div style="font-size:12px;color:var(--muted)">a.n. ${esc(y.owner)}</div>
          <button type="button" class="sec sm" style="margin-top:6px" onclick="copyPayNum(${y.id})">Salin Nomor</button>
        </div>
      </div>
      <div style="font-size:12px;color:var(--text);margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08)">
        Total Bayar: <b>${rp(p.price)}</b><br>
        <span style="color:var(--muted)">${esc(y.cap)}</span>
      </div>
    </div>
  `;
}

function copyPayNum(id) {
  const y = db.payments.find(x => x.id === id);
  if (!y) return;
  copyText(y.num, 'Nomor pembayaran disalin: ' + y.num);
}

function submitOrder() {
  const p = db.products.find(x => x.id === currentCheckoutProdId);
  const y = db.payments.find(x => x.id === +$('cPaySelect').value);
  const buyerName = $('cBuyerName').value.trim();
  const buyerContact = $('cBuyerContact').value.trim();

  if (!buyerName) return showToast('Isi nama / username pembeli dulu!');
  if (!buyerContact) return showToast('Isi email / kontak tujuan pengiriman dulu!');

  const code = 'INV-' + String(Date.now()).slice(-6);
  const date = new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });

  const order = {
    id: Date.now(),
    code,
    date,
    productId: p.id,
    productTitle: p.title,
    price: p.price,
    buyerName,
    buyerContact,
    payMethod: `${y.name} (${y.num})`,
    note: $('cNote').value.trim(),
    proofImg: tmpImg.cProofPrev || '',
    status: 'pending'
  };

  db.orders = db.orders || [];
  db.orders.unshift(order);
  save();
  render();

  lastInvoiceText =
    `STRUK PEMBAYARAN WEBSITE\n` +
    `Kode Pesanan: ${order.code}\n` +
    `Tanggal: ${order.date}\n` +
    `Produk: ${order.productTitle}\n` +
    `Total: ${rp(order.price)}\n` +
    `Metode: ${order.payMethod}\n` +
    `Pembeli: ${order.buyerName} (${order.buyerContact})`;

  $('checkoutTitle').textContent = 'Struk Transaksi Website';
  $('checkoutStep1').style.display = 'none';
  $('checkoutStep2').style.display = 'block';
  $('invoiceDetail').innerHTML = `
    <div class="invoice-row"><span>Kode Pesanan</span><b>${esc(order.code)}</b></div>
    <div class="invoice-row"><span>Tanggal</span><span>${esc(order.date)}</span></div>
    <div class="invoice-row"><span>Produk</span><b>${esc(order.productTitle)}</b></div>
    <div class="invoice-row"><span>Total Bayar</span><b style="color:var(--emerald)">${rp(order.price)}</b></div>
    <div class="invoice-row"><span>Metode Bayar</span><span>${esc(order.payMethod)}</span></div>
    <div class="invoice-row"><span>Pembeli</span><span>${esc(order.buyerName)}</span></div>
    <div class="invoice-row"><span>Tujuan Kirim</span><span>${esc(order.buyerContact)}</span></div>
    <div class="invoice-row"><span>Status</span><span style="color:#fcd34d">Menunggu Verifikasi Admin</span></div>
  `;
  showToast('Pesanan berhasil dibuat!');
}

function copyInvoice() {
  copyText(lastInvoiceText, 'Detail struk berhasil disalin!');
}

// === KELOLA METODE PEMBAYARAN ===
function openPayManager() {
  renderPayMgr();
  $('mPayMgr').classList.add('show');
}

function renderPayMgr() {
  $('payMgrList').innerHTML = db.payments.length
    ? db.payments.map(y => `
      <div class="order-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div style="display:flex;gap:12px;align-items:center">
          ${y.img ? `<img src="${y.img}" style="width:48px;height:48px;border-radius:8px;object-fit:cover">` : ''}
          <div>
            <b>${esc(y.name)}</b> • <span style="color:var(--emerald)">${esc(y.num)}</span>
            <div style="font-size:12px;color:var(--muted)">a.n. ${esc(y.owner)}</div>
          </div>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="sec sm" onclick="openPayForm(${y.id})">Edit</button>
          <button type="button" class="red sm" onclick="delPay(${y.id})">Hapus</button>
        </div>
      </div>
    `).jo