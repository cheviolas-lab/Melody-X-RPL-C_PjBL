/* =========================================================================
   admin.js — KODE BERSAMA seluruh halaman Admin Dynamic Beauty Salon
   (login/sesi, penyimpanan localStorage, helper, toast, modal, sidebar)
   ========================================================================= */
const AUTH_SESSION_KEY = 'dynamic_beauty_admin_session_v1';
const ADMIN_ACCOUNT_KEY = 'dynamic_beauty_admin_account_v1';

function getAdminAccountData() {
  try {
    const raw = localStorage.getItem(ADMIN_ACCOUNT_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { displayName: 'Pemilik Salon', email: 'admin@dynamicbeauty.id', password: 'salon2026' };
}

function syncSidebarAdminProfile() {
  const acc = getAdminAccountData();
  const nameEl = document.getElementById('sidebarAdminName');
  const emailEl = document.getElementById('sidebarAdminAccountText');
  const avatarEl = document.getElementById('sidebarAdminAvatar');
  if (nameEl) nameEl.textContent = acc.displayName;
  if (emailEl) emailEl.textContent = acc.email;
  if (avatarEl) {
    const initials = acc.displayName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'DB';
    avatarEl.textContent = initials;
  }
}

function openAdminAccountModal() {
  const acc = getAdminAccountData();
  document.getElementById('accAdminDisplayName').value = acc.displayName;
  document.getElementById('accAdminEmail').value = acc.email;
  document.getElementById('accAdminNewPassword').value = '';
  openModal('adminAccountModal');
}

function saveAdminAccountSettings(e) {
  e.preventDefault();
  const current = getAdminAccountData();
  const displayName = document.getElementById('accAdminDisplayName').value.trim();
  const email = document.getElementById('accAdminEmail').value.trim().toLowerCase();
  const newPass = document.getElementById('accAdminNewPassword').value.trim();

  const updated = {
    displayName: displayName || current.displayName,
    email: email || current.email,
    password: newPass || current.password
  };
  localStorage.setItem(ADMIN_ACCOUNT_KEY, JSON.stringify(updated));
  syncSidebarAdminProfile();
  closeModal('adminAccountModal');
  showToast('Pengaturan akun admin berhasil diperbarui!', 'success');
}

/* --- [E1] STATE & PENYIMPANAN LOCALSTORAGE --- */
function createSampleReceiptSvg(bankName, senderName, amountText, refCode) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="250" viewBox="0 0 420 250">
    <rect width="420" height="250" rx="16" fill="#fff1f3"/>
    <rect x="16" y="16" width="388" height="218" rx="12" fill="#ffffff" stroke="#fecdd3" stroke-width="2"/>
    <text x="34" y="48" font-family="sans-serif" font-size="14" font-weight="bold" fill="#10b981">✓ TRANSFER BERHASIL • ${bankName}</text>
    <line x1="34" y1="62" x2="386" y2="62" stroke="#f1f5f9" stroke-width="2"/>
    <text x="34" y="92" font-family="sans-serif" font-size="12" fill="#64748b">Pengirim: ${senderName}</text>
    <text x="34" y="116" font-family="sans-serif" font-size="12" fill="#64748b">Tujuan: Dynamic Beauty Salon</text>
    <text x="34" y="140" font-family="sans-serif" font-size="12" fill="#64748b">No. Ref: ${refCode}</text>
    <rect x="34" y="160" width="352" height="52" rx="10" fill="#fdf0ed"/>
    <text x="48" y="182" font-family="sans-serif" font-size="11" fill="#7c3445">Nominal Uang Muka (DP 50%)</text>
    <text x="48" y="202" font-family="sans-serif" font-size="17" font-weight="bold" fill="#e15b78">${amountText}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

const STORAGE_KEY = 'dynamic_beauty_salon_purecss_v3';

const defaultData = {
  operational: { isOpen: true, openTime: '09:00', closeTime: '20:00' },
  services: [
    { id: 'SRV-1', name: 'Peek-a-Boo Hair Coloring', category: 'Hair Coloring', price: 280000, duration: '150 Menit', available: true, icon: '🎨', desc: 'Pewarnaan aksen bagian dalam rambut dengan pilihan warna pastel maupun ash.' },
    { id: 'SRV-2', name: 'Bleaching Full & Ash Toning', category: 'Hair Coloring', price: 450000, duration: '210 Menit', available: true, icon: '✨', desc: 'Pencerahan warna rambut merata lengkap dengan serum pelindung kutikula.' },
    { id: 'SRV-3', name: 'Smoothing & Keratin Silk', category: 'Smoothing & Keratin', price: 350000, duration: '180 Menit', available: true, icon: '💆‍♀️', desc: 'Meluruskan sekaligus menutrisi rambut mengembang agar lembut berkilau.' },
    { id: 'SRV-4', name: 'Hair Coloring No Bleaching', category: 'Hair Coloring', price: 230000, duration: '120 Menit', available: true, icon: '💧', desc: 'Pewarnaan lembut tanpa proses bleaching, aman untuk kulit kepala sensitif.' },
    { id: 'SRV-5', name: 'Signature Layer Cut & Blow Styling', category: 'Cutting & Styling', price: 85000, duration: '60 Menit', available: true, icon: '✂️', desc: 'Potong rambut presisi sesuai bentuk wajah lengkap dengan styling blow.' },
    { id: 'SRV-6', name: 'Creambath Aromatherapy & Massage', category: 'Treatment & Massage', price: 95000, duration: '75 Menit', available: true, icon: '🌿', desc: 'Perawatan nutrisi akar rambut disertai pijat relaksasi kepala & bahu.' },
    { id: 'SRV-7', name: 'Hair Spa Masker Keratin Gold', category: 'Treatment & Massage', price: 130000, duration: '60 Menit', available: false, icon: '👑', desc: 'Masker keratin intensif (sementara nonaktif menunggu restock masker).' },
    { id: 'SRV-8', name: 'Korean Wave Perm & Styling', category: 'Cutting & Styling', price: 260000, duration: '150 Menit', available: true, icon: '🌬️', desc: 'Styling gelombang natural ala Korea yang tahan lama dan mudah diatur.' },
    { id: 'SRV-9', name: 'Balayage Highlight & Glossing', category: 'Hair Coloring', price: 480000, duration: '210 Menit', available: true, icon: '🌟', desc: 'Gradasi highlight natural berdimensi dilengkapi perawatan glossing.' },
    { id: 'SRV-10', name: 'Collagen Hair Botox Repair', category: 'Smoothing & Keratin', price: 310000, duration: '150 Menit', available: true, icon: '💎', desc: 'Restorasi rambut rusak akibat catok dengan infus kolagen intensif.' },
    { id: 'SRV-11', name: 'Bangs Trim & Korean See-Through Cut', category: 'Cutting & Styling', price: 50000, duration: '30 Menit', available: true, icon: '💇‍♀️', desc: 'Rapikan poni tipis ala Korea dengan hasil ringan dan natural.' },
    { id: 'SRV-12', name: 'Scalp Detox & Anti-Hairfall Therapy', category: 'Treatment & Massage', price: 145000, duration: '90 Menit', available: true, icon: '🍃', desc: 'Pembersihan kulit kepala menyeluruh untuk mengurangi kerontokan.' }
  ],
  promos: [
    { id: 'PRM-1', title: 'Promo Cantik November', code: 'NOVGLOW20', discount: 'Diskon 20%', validUntil: '2026-11-30', active: true, desc: 'Berlaku untuk layanan Peek-a-Boo Coloring & Smoothing Keratin.' },
    { id: 'PRM-2', title: 'Paket Hemat Creambath + Cut', code: 'HEMAT30K', discount: 'Potongan Rp 30.000', validUntil: '2026-12-15', active: true, desc: 'Berlaku Senin – Kamis pukul 09:00 - 15:00 WIB.' },
    { id: 'PRM-3', title: 'Member Loyalty Weekend', code: 'MEMBER15', discount: 'Diskon 15%', validUntil: '2026-10-31', active: false, desc: 'Khusus member terdaftar Dynamic Beauty Salon.' }
  ],
  customers: [
    { id: 'CST-1', memberCode: 'MBR-202601', name: 'Rina Kusuma', phone: '081234567890', email: 'rina.kusuma@gmail.com', sensitivity: 'Kulit kepala sensitif, wajib cat rambut non-amonia.', memberPoints: 450 },
    { id: 'CST-2', memberCode: 'MBR-202602', name: 'Sari Wulandari', phone: '085712349876', email: 'sari.wulan@gmail.com', sensitivity: 'Tidak ada alergi. Ujung rambut kering butuh vitamin.', memberPoints: 320 },
    { id: 'CST-3', memberCode: 'MBR-202603', name: 'Nadia Permata', phone: '082198765432', email: 'nadia.permata@gmail.com', sensitivity: 'Alergi produk beraroma menthol kuat.', memberPoints: 180 },
    { id: 'CST-4', memberCode: 'MBR-202604', name: 'Dinda Maharani', phone: '081355667788', email: 'dinda.m@gmail.com', sensitivity: 'Normal, cocok dengan perawatan keratin & hair spa.', memberPoints: 510 },
    { id: 'CST-5', memberCode: 'MBR-202605', name: 'Tari Anggraini', phone: '089611223344', email: 'tari.anggraini@gmail.com', sensitivity: 'Riwayat bleaching 3 bulan lalu, gunakan toner lembut.', memberPoints: 120 }
  ],
  bookings: [
    { id: 'BK-2601', type: 'Online Booking', customerId: 'CST-1', customerName: 'Rina Kusuma', phone: '081234567890', serviceId: 'SRV-1', serviceName: 'Peek-a-Boo Hair Coloring', date: '2026-11-21', time: '10:30', price: 280000, dpAmount: 140000, dpVerified: true, paymentStatus: 'DP Terbayar', dpMethod: 'Transfer BCA', dpSenderName: 'Rina Kusuma', dpUploadedAt: '2026-11-20 14:15', dpProofImage: createSampleReceiptSvg('BCA MOBILE', 'Rina Kusuma', 'Rp 140.000', 'TRF-882910'), status: 'Terkonfirmasi', notes: 'Rambut sebahu, warna ash grey bagian dalam' },
    { id: 'BK-2602', type: 'Online Booking', customerId: 'CST-2', customerName: 'Sari Wulandari', phone: '085712349876', serviceId: 'SRV-3', serviceName: 'Smoothing & Keratin Silk', date: '2026-11-21', time: '14:00', price: 350000, dpAmount: 175000, dpVerified: false, paymentStatus: 'Menunggu Verifikasi DP', dpMethod: 'Transfer BCA', dpSenderName: 'Sari Wulandari', dpUploadedAt: '2026-11-21 08:40', dpProofImage: createSampleReceiptSvg('BCA MOBILE', 'Sari Wulandari', 'Rp 175.000', 'TRF-991042'), status: 'Menunggu DP', notes: 'Bukti transfer BCA Rp 175.000 sudah diunggah' },
    { id: 'BK-2603', type: 'Online Booking', customerId: 'CST-3', customerName: 'Nadia Permata', phone: '082198765432', serviceId: 'SRV-6', serviceName: 'Creambath Aromatherapy & Massage', date: '2026-11-22', time: '09:00', price: 95000, dpAmount: 47500, dpVerified: false, paymentStatus: 'Menunggu Verifikasi DP', dpMethod: 'DANA', dpSenderName: 'Nadia Permata', dpUploadedAt: '2026-11-21 19:05', dpProofImage: createSampleReceiptSvg('DANA E-WALLET', 'Nadia Permata', 'Rp 47.500', 'DN-554120'), status: 'Menunggu DP', notes: 'Bukti transfer DANA terlampir' },
    { id: 'BK-2604', type: 'Pesanan Tambahan', customerId: 'CST-4', customerName: 'Dinda Maharani', phone: '081355667788', serviceId: 'SRV-5', serviceName: 'Signature Layer Cut & Blow Styling', date: '2026-11-18', time: '16:00', price: 85000, dpAmount: 85000, dpVerified: true, paymentStatus: 'Lunas', dpMethod: 'Tunai (Cash)', dpSenderName: 'Dinda Maharani', dpUploadedAt: '2026-11-18 16:45', dpProofImage: '', status: 'Selesai', notes: 'Lunas di tempat' },
    { id: 'BK-2605', type: 'Online Booking', customerId: 'CST-5', customerName: 'Tari Anggraini', phone: '089611223344', serviceId: 'SRV-4', serviceName: 'Hair Coloring No Bleaching', date: '2026-11-15', time: '10:30', price: 230000, dpAmount: 230000, dpVerified: true, paymentStatus: 'Lunas', dpMethod: 'QRIS', dpSenderName: 'Tari Anggraini', dpUploadedAt: '2026-11-15 12:20', dpProofImage: '', status: 'Selesai', notes: 'Treatment selesai tepat waktu' },
    { id: 'BK-2606', type: 'Online Booking', customerId: 'CST-1', customerName: 'Rina Kusuma', phone: '081234567890', serviceId: 'SRV-6', serviceName: 'Creambath Aromatherapy & Massage', date: '2026-10-24', time: '14:00', price: 95000, dpAmount: 95000, dpVerified: true, paymentStatus: 'Lunas', dpMethod: 'Tunai (Cash)', dpSenderName: 'Rina Kusuma', dpUploadedAt: '2026-10-24 15:10', dpProofImage: '', status: 'Selesai', notes: 'Kunjungan bulan Oktober' }
  ],
  transactions: [
    { id: 'TRX-101', type: 'income', date: '2026-11-15', desc: 'Pelunasan BK-2605 — Tari Anggraini (Hair Coloring No Bleaching)', amount: 230000, bookingId: 'BK-2605' },
    { id: 'TRX-102', type: 'income', date: '2026-11-18', desc: 'Pelunasan BK-2604 — Dinda Maharani (Signature Layer Cut)', amount: 85000, bookingId: 'BK-2604' },
    { id: 'TRX-103', type: 'income', date: '2026-11-20', desc: 'DP Terverifikasi BK-2601 — Rina Kusuma (Peek-a-Boo Coloring)', amount: 140000, bookingId: 'BK-2601' },
    { id: 'TRX-104', type: 'expense', date: '2026-11-05', desc: 'Restock Obat Smoothing Keratin & Serum Rambut', amount: 155000 },
    { id: 'TRX-105', type: 'expense', date: '2026-11-12', desc: 'Beli Cat Rambut Non-Amonia & Handuk Salon', amount: 95000 },
    { id: 'TRX-106', type: 'income', date: '2026-10-24', desc: 'Pelunasan BK-2606 — Rina Kusuma', amount: 95000, bookingId: 'BK-2606' },
    { id: 'TRX-107', type: 'expense', date: '2026-10-28', desc: 'Biaya Listrik & Air Salon Bulan Oktober', amount: 110000 }
  ],
  reviews: [
    { id: 'REV-1', customerName: 'Dinda Maharani', serviceName: 'Signature Layer Cut & Blow Styling', date: '2026-11-18', rating: 5, comment: 'Potongannya rapi banget sesuai request! Salon rumahannya bersih, estetik, dan ownernya ramah.', reply: 'Terima kasih banyak Kak Dinda! Ditunggu kedatangannya kembali di Dynamic Beauty Salon ya.' },
    { id: 'REV-2', customerName: 'Tari Anggraini', serviceName: 'Hair Coloring No Bleaching', date: '2026-11-15', rating: 5, comment: 'Warnanya keluar cantik banget tanpa bikin rambut kering. Pengerjaannya juga tepat waktu sesuai jadwal.', reply: '' },
    { id: 'REV-3', customerName: 'Rina Kusuma', serviceName: 'Creambath Aromatherapy & Massage', date: '2026-10-24', rating: 4, comment: 'Pijatan kepalanya enak banget dan produknya lembut di kulit kepalaku yang sensitif.', reply: '' },
    { id: 'REV-4', customerName: 'Sari Wulandari', serviceName: 'Smoothing & Keratin Silk', date: '2026-11-21', rating: 5, comment: 'Rambutku yang tadinya ngembang langsung jatuh lembut dan wangi keratinnya tahan lama!', reply: '' },
    { id: 'REV-5', customerName: 'Nadia Permata', serviceName: 'Korean Wave Perm & Styling', date: '2026-11-22', rating: 5, comment: 'Hasil wave-nya natural banget kayak dari salon Korea, adminnya juga sabar kasih saran perawatan.', reply: '' }
  ],
  holidays: [
    { date: '2026-11-29', note: 'Libur Rutin Akhir Bulan' }
  ],
  monthlyBaseline: [
    { month: '2026-06', label: 'Jun', customers: 14, gross: 1850000, expense: 620000 },
    { month: '2026-07', label: 'Jul', customers: 18, gross: 2340000, expense: 710000 },
    { month: '2026-08', label: 'Agu', customers: 21, gross: 2790000, expense: 850000 },
    { month: '2026-09', label: 'Sep', customers: 19, gross: 2510000, expense: 780000 },
    { month: '2026-10', label: 'Okt', customers: 25, gross: 3180000, expense: 920000 }
  ]
};

let appState = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return JSON.parse(JSON.stringify(defaultData));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(defaultData));
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    refreshAllUI();
    return true;
  } catch (e) {
    showToast('Penyimpanan penuh! Gunakan gambar lebih kecil (maks 2MB).', 'error');
    return false;
  }
}

function resetSeedData() {
  appState = JSON.parse(JSON.stringify(defaultData));
  saveState();
  closeModal('confirmModal');
  showToast('Data berhasil dikembalikan ke kondisi awal.', 'success');
}

function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function formatDateID(dateStr) {
  if (!dateStr) return '-';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const [y, m, d] = dateStr.split('-');
  return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
}

function getTodayDateStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getHolidayByDate(dateStr) {
  return appState.holidays.find(h => h.date === dateStr) || null;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const bgMap = { success: '#059669', error: '#e11d48', warning: '#d97706', info: '#1e293b' };
  const iconMap = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.style.backgroundColor = bgMap[type] || bgMap.info;
  el.innerHTML = `<span>${iconMap[type] || iconMap.info}</span><span style="flex:1;">${message}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 3400);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

function openConfirmModal(title, message, onConfirm) {
  document.getElementById('confirmTitle').textContent = title;
  document.getElementById('confirmMessage').textContent = message;
  document.getElementById('confirmExecuteBtn').onclick = onConfirm;
  openModal('confirmModal');
}

function toggleSidebar(forceState) {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  const isDesktop = window.innerWidth >= 1024;

  if (isDesktop) {
    if (typeof forceState === 'boolean') document.body.classList.toggle('sidebar-collapsed', !forceState);
    else document.body.classList.toggle('sidebar-collapsed');
    sidebar.classList.remove('open');
    backdrop.classList.add('hidden');
    return;
  }

  const isCurrentlyOpen = sidebar.classList.contains('open');
  const shouldOpen = typeof forceState === 'boolean' ? forceState : !isCurrentlyOpen;

  if (shouldOpen) {
    sidebar.classList.add('open');
    backdrop.classList.remove('hidden');
  } else {
    sidebar.classList.remove('open');
    backdrop.classList.add('hidden');
  }
}

function openOperationalHoursModal() {
  document.getElementById('settingOpenTime').value = appState.operational.openTime || '09:00';
  document.getElementById('settingCloseTime').value = appState.operational.closeTime || '20:00';
  openModal('operationalHoursModal');
}

function saveOperationalHours(e) {
  e.preventDefault();
  const openTime = document.getElementById('settingOpenTime').value;
  const closeTime = document.getElementById('settingCloseTime').value;
  if (openTime >= closeTime) {
    showToast('Jam tutup harus lebih besar dari jam buka.', 'error');
    return;
  }
  appState.operational.openTime = openTime;
  appState.operational.closeTime = closeTime;
  saveState();
  closeModal('operationalHoursModal');
  showToast(`Jam operasional diperbarui (${openTime} - ${closeTime} WIB).`, 'success');
}

function getOperasionalSlots() {
  const [openH, openM] = (appState.operational.openTime || '09:00').split(':').map(n => parseInt(n, 10));
  const [closeH, closeM] = (appState.operational.closeTime || '20:00').split(':').map(n => parseInt(n, 10));
  const startMinutes = (isNaN(openH) ? 9 : openH) * 60 + (isNaN(openM) ? 0 : openM);
  const endMinutes = (isNaN(closeH) ? 20 : closeH) * 60 + (isNaN(closeM) ? 0 : closeM);

  const slots = [];
  for (let m = startMinutes; m < endMinutes; m += 30) {
    const hh = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    slots.push(`${hh}:${mm}`);
  }
  return slots.length ? slots : ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'];
}

function getStatusBadge(status) {
  const map = { 'Menunggu DP': 'badge-amber', 'Terkonfirmasi': 'badge-sky', 'Dalam Proses': 'badge-purple', 'Selesai': 'badge-emerald', 'Ditolak': 'badge-rose' };
  return `<span class="badge ${map[status] || 'badge-slate'}">${status}</span>`;
}


/* --- [SHARED] NAVIGASI ANTAR HALAMAN, FLASH MESSAGE & BADGE --- */
function goTo(url) {
  window.location.href = url;
}

/* Pindah halaman setelah data disimpan. Jeda singkat memastikan localStorage
   sudah tuntas ditulis sebelum halaman berikutnya membacanya (penting di file://). */
function goToAfterSave(url, delay = 450) {
  document.querySelectorAll('button[type="submit"]').forEach(b => { b.disabled = true; });
  setTimeout(() => { window.location.href = url; }, delay);
}

function setFlash(message, type = 'info') {
  try { sessionStorage.setItem('dbs_flash', JSON.stringify({ message, type })); } catch (_) {}
}

function showFlashIfAny() {
  try {
    const raw = sessionStorage.getItem('dbs_flash');
    if (!raw) return;
    sessionStorage.removeItem('dbs_flash');
    const f = JSON.parse(raw);
    showToast(f.message, f.type);
  } catch (_) {}
}

function handleAdminLogout() {
  localStorage.removeItem(AUTH_SESSION_KEY);
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  setFlash('Anda telah keluar dari Admin Dashboard.', 'info');
  goToAfterSave('LoginAdmin.html');
}

function updateNavBadges() {
  const pendingDPCount = appState.bookings.filter(b => b.status === 'Menunggu DP').length;
  const unrepliedReviews = appState.reviews.filter(r => !r.reply).length;

  const bookingBadgeEl = document.getElementById('badgePendingBooking');
  if (bookingBadgeEl) {
    bookingBadgeEl.textContent = pendingDPCount;
    bookingBadgeEl.classList.toggle('hidden', pendingDPCount <= 0);
  }
  const reviewBadgeEl = document.getElementById('badgeUnrepliedReview');
  if (reviewBadgeEl) {
    reviewBadgeEl.textContent = unrepliedReviews;
    reviewBadgeEl.classList.toggle('hidden', unrepliedReviews <= 0);
  }
  const dot = document.getElementById('topNotifDot');
  if (dot) dot.classList.toggle('hidden', pendingDPCount === 0);
}

/* Tombol "+ Pesanan Tambahan" / "+ Isi" membuka halaman tambahPesanan.html */
function openExtraOrderModal(prefillDate = '', prefillTime = '') {
  const params = [];
  if (prefillDate) params.push('date=' + encodeURIComponent(prefillDate));
  if (prefillTime) params.push('time=' + encodeURIComponent(prefillTime));
  goTo('tambahPesanan.html' + (params.length ? '?' + params.join('&') : ''));
}

function handleGlobalSearch(e) {
  const q = e.target.value.trim();
  if (e.key === 'Enter' && q) {
    const bookingInput = document.getElementById('searchBookingInput');
    if (bookingInput) {
      bookingInput.value = q;
      renderBookings();
    } else {
      goTo('jadwalPesanan.html?q=' + encodeURIComponent(q));
    }
  }
}

function refreshAllUI() {
  updateNavBadges();
  if (typeof pageRender === 'function') pageRender();
}

window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('dbs_sidebar_collapsed') === '1' && window.innerWidth >= 1024) {
    document.body.classList.add('sidebar-collapsed');
  }
  const hamburger = document.getElementById('hamburgerMenuBtn');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      setTimeout(() => {
        sessionStorage.setItem('dbs_sidebar_collapsed', document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
      }, 0);
    });
  }
  syncSidebarAdminProfile();
  showFlashIfAny();
  if (typeof pageInit === 'function') pageInit();
  refreshAllUI();
});

