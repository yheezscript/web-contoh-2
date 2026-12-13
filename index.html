<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Etalase Akun</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
  <div class="header-inner">
    <div class="brand">
      <h1 id="storeName">Etalase Akun</h1>
      <p id="storeTagline">Katalog digital & pembayaran langsung di website</p>
    </div>
    <div class="nav-actions">
      <span class="admin-pill admin">Admin Aktif</span>
      <button type="button" class="admin sm" onclick="openProd()">+ Produk</button>
      <button type="button" class="sec" onclick="openSettingsMenu()">⚙️ Pengaturan <span class="badge-count admin" id="headerOrderBadge">0</span></button>
    </div>
  </div>
</header>

<main>
  <div class="toolbar">
    <div class="tabs" id="etalaseTabs"></div>
    <div class="toolbar-right">
      <input class="search" id="q" placeholder="Cari produk di etalase..." oninput="render()">
      <select class="sort-box" id="sortSelect" onchange="render()">
        <option value="newest">Urutkan: Terbaru</option>
        <option value="cheap">Harga: Termurah</option>
        <option value="expensive">Harga: Termahal</option>
      </select>
    </div>
  </div>

  <div id="etalaseContainer"></div>
</main>

<footer id="footer">© 2026 Etalase Akun</footer>

<!-- Menu Pengaturan Utama -->
<div class="modal" id="mSettings">
  <div class="box wide">
    <div class="box-head">
      <h3>⚙️ Pengaturan & Kontrol Website</h3>
      <button type="button" class="sec sm" onclick="closeM('mSettings')">Tutup</button>
    </div>

    <div class="notice-warn" id="storageNotice">
      Info: Browser/viewer HP ini membatasi penyimpanan otomatis. Gunakan tombol <b>Backup Data</b> di bawah agar data perubahan tidak hilang saat aplikasi ditutup.
    </div>

    <!-- Bagian 1: Login Admin -->
    <div class="set-card" id="adminLoginSection">
      <h4>🔐 Akses Admin</h4>
      <p class="muted-sm">Masuk sebagai admin untuk menambah/mengurangi etalase, mengelola produk, metode pembayaran, dan pesanan.</p>
      <div class="inline-form">
        <input type="password" id="loginPass" placeholder="Masukkan password admin..." onkeydown="if(event.key==='Enter')submitLogin()">
        <button type="button" onclick="submitLogin()">Masuk Admin</button>
      </div>
      <div class="hint-sm">Password bawaan: <b>admin123</b></div>
      <div class="err-text" id="loginErr">Password admin salah!</div>
    </div>

    <!-- Bagian 2: Panel Kontrol Admin -->
    <div id="adminPanelSection" style="display:none">
      <div class="set-card">
        <h4>
          <span>✅ Mode Admin Aktif</span>
          <button type="button" class="red sm" onclick="logoutAdmin()">Logout Admin</button>
        </h4>
        <div class="quick-grid">
          <button type="button" onclick="closeM('mSettings');openEtalase()">+ Tambah Etalase</button>
          <button type="button" onclick="closeM('mSettings');openProd()">+ Tambah Produk</button>
          <button type="button" class="sec" onclick="closeM('mSettings');openOrders()">📦 Pesanan Masuk <span class="badge-count" id="ordersBadge">0</span></button>
          <button type="button" class="sec" onclick="closeM('mSettings');openPayManager()">💳 Metode Pembayaran</button>
        </div>
      </div>

      <div class="set-card">
        <h4>🏪 Pengaturan Identitas & Tampilan Toko</h4>
        <label>Nama Toko / Website</label>
        <input id="sName" placeholder="Nama toko kamu">
        <label>Subjudul / Tagline</label>
        <input id="sTagline" placeholder="Keterangan singkat di bawah nama toko">
        <label>Teks Footer Bawah</label>
        <input id="sFoot" placeholder="© 2026 Nama Toko">
        <label>Warna Aksen Utama (Minimalis)</label>
        <select id="sAccent">
          <option value="#6366f1">Indigo Minimalis (Default)</option>
          <option value="#10b981">Emerald Hijau</option>
          <option value="#0ea5e9">Sky Biru Modern</option>
          <option value="#f59e0b">Amber Emas</option>
          <option value="#ec4899">Rose Pink</option>
        </select>
        <label>Ganti Password Admin</label>
        <input id="sPass" placeholder="Password baru">
        <div class="row">
          <button type="button" class="green" onclick="saveSet()">Simpan Pengaturan</button>
        </div>
      </div>

      <div class="set-card">
        <h4>💾 Backup, Restore & Reset Data</h4>
        <p class="muted-sm">Simpan data produk dan etalase ke file agar aman atau bisa dipindahkan ke perangkat lain.</p>
        <div class="row" style="padding-top:0">
          <button type="button" class="sec sm" onclick="backup()">⬇️ Backup (.json)</button>
          <label class="btn sec sm" style="margin:0">⬆️ Restore (.json)<input type="file" accept=".json" hidden onchange="restore(event)"></label>
          <button type="button" class="red sm" onclick="resetDefaultData()">Reset Data</button>
        </div>
      </div>
    </div>

    <!-- Bagian 3: Lacak Pesanan (Umum) -->
    <div class="set-card" style="margin-bottom:0">
      <h4>🔎 Lacak Status Pesanan Website</h4>
      <p class="muted-sm">Sudah beli lewat website? Masukkan kode pesanan (contoh: <b>INV-123456</b>) untuk mengecek statusnya.</p>
      <div class="inline-form">
        <input id="trackCodeInput" placeholder="Masukkan kode INV-...">
        <button type="button" class="sec" onclick="trackOrder()">Cek Pesanan</button>
      </div>
      <div id="trackResult" style="margin-top:8px"></div>
    </div>
  </div>
</div>

<!-- Modal Konfirmasi -->
<div class="modal top-layer" id="mConfirm">
  <div class="box" style="max-width:380px">
    <div class="box-head">
      <h3>Konfirmasi</h3>
      <button type="button" class="sec sm" onclick="closeM('mConfirm')">Batal</button>
    </div>
    <p id="confirmMsg" class="muted-desc"></p>
    <div class="row">
      <button type="button" class="red" id="confirmYesBtn">Ya, Lanjutkan</button>
      <button type="button" class="sec" onclick="closeM('mConfirm')">Batal</button>
    </div>
  </div>
</div>

<!-- Modal Tambah / Edit Etalase -->
<div class="modal top-layer" id="mEtalase">
  <div class="box">
    <div class="box-head">
      <h3 id="mEtalaseTitle">Tambah Etalase</h3>
      <button type="button" class="sec sm" onclick="closeM('mEtalase')">Tutup</button>
    </div>
    <input type="hidden" id="eId">
    <label>Nama Etalase</label>
    <input id="eName" placeholder="Contoh: Etalase Akun ML, Etalase Promo...">
    <label>Deskripsi Singkat (opsional)</label>
    <input id="eDesc" placeholder="Keterangan singkat etalase ini">
    <div class="row">
      <button type="button" onclick="saveEtalase()">Simpan Etalase</button>
      <button type="button" class="sec" onclick="closeM('mEtalase')">Batal</button>
    </div>
  </div>
</div>

<!-- Modal Tambah / Edit Produk -->
<div class="modal top-layer" id="mProd">
  <div class="box">
    <div class="box-head">
      <h3 id="mProdTitle">Tambah Produk</h3>
      <button type="button" class="sec sm" onclick="closeM('mProd')">Tutup</button>
    </div>
    <input type="hidden" id="pId">
    <label>Pilih Etalase</label>
    <select id="pEtalase"></select>
    <label>Gambar Produk</label>
    <input type="file" id="pImg" accept="image/*" onchange="loadImg(this,'pPrev')">
    <img id="pPrev" class="preview" style="display:none" alt="Preview">
    <label>Judul / Nama Produk</label>
    <input id="pTitle" placeholder="Contoh: Akun Sultan Skin Lengkap">
    <label>Label / Kategori</label>
    <input id="pCat" placeholder="Contoh: Mobile Legends / Game">
    <label>Harga (Rp)</label>
    <input id="pPrice" type="number" placeholder="150000">
    <label>Deskripsi / Spesifikasi</label>
    <textarea id="pCap" rows="5" placeholder="Tulis detail lengkap produk di sini..."></textarea>
    <label>Status Stok</label>
    <select id="pStatus">
      <option value="ready">Ready (Tersedia)</option>
      <option value="sold">Sold (Terjual)</option>
    </select>
    <div class="row">
      <button type="button" onclick="saveProd()">Simpan Produk</button>
      <button type="button" class="sec" onclick="closeM('mProd')">Batal</button>
    </div>
  </div>
</div>

<!-- Modal Checkout Pembelian Website -->
<div class="modal" id="mCheckout">
  <div class="box">
    <div class="box-head">
      <h3 id="checkoutTitle">Beli Lewat Website</h3>
      <button type="button" class="sec sm" onclick="closeM('mCheckout')">Tutup</button>
    </div>
    <div id="checkoutStep1">
      <div class="checkout-summary" id="checkoutProdInfo"></div>

      <label>Nama / Username Pembeli *</label>
      <input id="cBuyerName" placeholder="Masukkan nama kamu">

      <label>Email / Kontak Tujuan Pengiriman Akun *</label>
      <input id="cBuyerContact" placeholder="Contoh: nama@email.com atau ID Telegram">

      <label>Pilih Metode Pembayaran *</label>
      <select id="cPaySelect" onchange="updateCheckoutPay()"></select>

      <div id="cPayDetails"></div>

      <label>Upload Bukti Transfer (opsional, disarankan)</label>
      <input type="file" id="cProofImg" accept="image/*" onchange="loadImg(this,'cProofPrev')">
      <img id="cProofPrev" class="preview" style="display:none" alt="Bukti Transfer">

      <label>Catatan Pembayaran (opsional)</label>
      <input id="cNote" placeholder="Contoh: Transfer a.n. Budi">

      <div class="row">
        <button type="button" class="green" onclick="submitOrder()">Konfirmasi Pembayaran</button>
        <button type="button" class="sec" onclick="closeM('mCheckout')">Batal</button>
      </div>
    </div>

    <div id="checkoutStep2" style="display:none">
      <p class="success-title">✓ Pesanan berhasil dicatat di website!</p>
      <p class="hint-sm">Simpan kode pesanan di bawah ini untuk melacak pesanan di menu Pengaturan.</p>
      <div class="invoice-box" id="invoiceDetail"></div>
      <div class="row">
        <button type="button" onclick="copyInvoice()">Salin Detail Struk</button>
        <button type="button" class="sec" onclick="closeM('mCheckout')">Selesai</button>
      </div>
    </div>
  </div>
</div>

<!-- Modal Kelola Metode Pembayaran -->
<div class="modal top-layer" id="mPayMgr">
  <div class="box wide">
    <div class="box-head">
      <h3>Metode Pembayaran Website</h3>
      <button type="button" class="sec sm" onclick="closeM('mPayMgr')">Tutup</button>
    </div>
    <p class="muted-sm">Metode pembayaran di bawah ini akan muncul saat pembeli melakukan checkout di website.</p>
    <button type="button" class="sm" onclick="openPayForm()" style="margin-bottom:14px">+ Tambah Metode Pembayaran</button>
    <div id="payMgrList"></div>
  </div>
</div>

<!-- Modal Form Tambah/Edit Payment -->
<div class="modal top-layer" id="mPayForm" style="z-index:140">
  <div class="box">
    <div class="box-head">
      <h3>Data Metode Pembayaran</h3>
      <button type="button" class="sec sm" onclick="closeM('mPayForm')">Tutup</button>
    </div>
    <input type="hidden" id="yId">
    <label>Logo / Gambar QRIS (opsional)</label>
    <input type="file" id="yImg" accept="image/*" onchange="loadImg(this,'yPrev')">
    <img id="yPrev" class="preview" style="display:none" alt="QRIS">
    <label>Nama Metode (QRIS, DANA, BCA, SeaBank...)</label>
    <input id="yName" placeholder="Contoh: QRIS / DANA">
    <label>Nomor Rekening / E-Wallet</label>
    <input id="yNum" placeholder="Contoh: 081234567890">
    <label>Atas Nama</label>
    <input id="yOwner" placeholder="Nama pemilik rekening">
    <label>Instruksi Pembayaran</label>
    <textarea id="yCap" rows="3" placeholder="Transfer sesuai nominal lalu klik konfirmasi pembayaran di website."></textarea>
    <div class="row">
      <button type="button" onclick="savePay()">Simpan</button>
      <button type="button" class="sec" onclick="closeM('mPayForm')">Batal</button>
    </div>
  </div>
</div>

<!-- Modal Daftar Pesanan Masuk -->
<div class="modal top-layer" id="mOrders">
  <div class="box wide">
    <div class="box-head">
      <h3>Pesanan Masuk (Website)</h3>
      <button type="button" class="sec sm" onclick="closeM('mOrders')">Tutup</button>
    </div>
    <div id="ordersList"></div>
  </div>
</div>

<!-- Modal Zoom Gambar -->
<div class="modal top-layer" id="mZoom" style="z-index:150" onclick="closeM('mZoom')">
  <img id="zImg" class="zoom-img" alt="Zoom">
</div>

<!-- Toast Notifikasi -->
<div class="toast" id="toast"></div>

<script src="script.js"></script>
</body>
</html>
