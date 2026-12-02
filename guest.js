// ===== 1. Data layanan (array berisi object) =====
var layanan = [
  { nama: "Spa Rambut & Detoks Kulit Kepala", desk: "Spa rambut untuk kulit kepala sehat.", durasi: "60 mnt", warna: "#d8b79a" },
  { nama: "Pelurusan Keratin Premium", desk: "Meluruskan rambut jadi halus dan lembut.", durasi: "90 mnt", warna: "#b98f7a" },
  { nama: "Pewarnaan Rambut Organik", desk: "Pewarna rambut dari bahan organik.", durasi: "120 mnt", warna: "#c4a07a" },
  { nama: "Creambath Herbal Royal", desk: "Creambath dari bahan herbal alami.", durasi: "45 mnt", warna: "#a9b8a0" },
  { nama: "Pewarnaan Balayage & Glaze", desk: "Warna rambut bertingkat yang cantik.", durasi: "180 mnt", warna: "#d9a98c" },
  { nama: "Potong & Tata Rambut Presisi", desk: "Potong rambut rapi sesuai bentuk wajah.", durasi: "60 mnt", warna: "#c2b0a0" },
  { nama: "Terapi Botox Rambut Intensif", desk: "Terapi untuk rambut rusak.", durasi: "90 mnt", warna: "#9fb3bf" },
  { nama: "Lash Lift & Pewarnaan Bulu Mata", desk: "Bulu mata lentik dan natural.", durasi: "45 mnt", warna: "#e0c9bd" }
];

// ===== 2. Data tier membership =====
var tier = [
  { kode: "Ag", nama: "Tingkat Silver", min: "Min. Belanja: Rp 500.000", poin: "Poin 1,5x", b2: "Diskon 5% hari kerja", b3: "Konsultasi gratis", badge: "Hak Istimewa Tambahan", warna: "#e4e4e4" },
  { kode: "Au", nama: "Tingkat Gold", min: "Min. Belanja: Rp 1.000.000", poin: "Poin 1,8x", b2: "Diskon 10% semua perawatan", b3: "Styling bonding gratis", badge: "Upgrade Gratis", warna: "#fde7c4" },
  { kode: "Pt", nama: "Tingkat Platinum", min: "Min. Belanja: Rp 2.500.000", poin: "Poin 2,5x", b2: "Diskon 15% + jadwal prioritas", b3: "Detoks kulit kepala gratis tiap 3 kunjungan", badge: "Booking Prioritas", warna: "#cfe3f5" },
  { kode: "Em", nama: "Tingkat Emerald", min: "Min. Belanja: Rp 5.000.000", poin: "Poin 3x", b2: "Diskon 20% & ruang VIP pribadi", b3: "Botox rambut gratis 1x per bulan", badge: "Akses VIP Pribadi", warna: "#fbd5d5" }
];

// ===== 3. Tampilkan kartu layanan =====
var wadahLayanan = document.getElementById("daftarLayanan");

for (var i = 0; i < layanan.length; i++) {
  var l = layanan[i];
  wadahLayanan.innerHTML +=
    '<div class="kartu">' +
      '<div class="foto" style="background:' + l.warna + '">' +
        '<span class="durasi">' + l.durasi + '</span>' +
      '</div>' +
      '<div class="isi">' +
        '<h4>' + l.nama + '</h4>' +
        '<p>' + l.desk + '</p>' +
      '</div>' +
    '</div>';
}

// ===== 4. Tampilkan daftar tier =====
var wadahTier = document.getElementById("daftarTier");

for (var j = 0; j < tier.length; j++) {
  var t = tier[j];
  wadahTier.innerHTML +=
    '<div class="tier">' +
      '<div class="ikon" style="background:' + t.warna + '">' + t.kode + '</div>' +
      '<div class="nama"><b>' + t.nama + '</b><br><small>' + t.min + '</small></div>' +
      '<div class="manfaat"><span>' + t.poin + '</span><span>' + t.b2 + '</span><span>' + t.b3 + '</span></div>' +
      '<span class="badge">' + t.badge + '</span>' +
    '</div>';
}

// Tier VIP (warna gelap) ditambah terpisah
wadahTier.innerHTML +=
  '<div class="tier vip">' +
    '<div class="ikon" style="background:#e8457c;color:#fff">VIP</div>' +
    '<div class="nama"><b>Anggota VIP</b><br><small>Berlangganan Rp 100.000/bulan</small></div>' +
    '<div class="manfaat"><span>Poin 3,5x</span><span>Minuman gratis di lounge</span><span>Analisis kulit kepala sepuasnya</span></div>' +
    '<span class="badge">Buka VIP</span>' +
  '</div>';

// ===== 5. Angka statistik naik pelan-pelan =====
var semuaAngka = document.querySelectorAll(".angka");

for (var k = 0; k < semuaAngka.length; k++) {
  hitungNaik(semuaAngka[k]);
}

function hitungNaik(elemen) {
  var target = parseFloat(elemen.getAttribute("data-target"));
  var sekarang = 0;
  var langkah = target / 50; // 50 kali ganti angka

  var timer = setInterval(function () {
    sekarang = sekarang + langkah;

    if (sekarang >= target) {
      sekarang = target;
      clearInterval(timer);
    }

    // kalau target ada komanya (4.8) tampilkan 1 angka di belakang koma
    if (target % 1 !== 0) {
      elemen.textContent = sekarang.toFixed(1);
    } else {
      elemen.textContent = Math.floor(sekarang);
    }
  }, 30);
}

// ===== 6. Tombol download =====
function bukaApp() {
  alert("Terima kasih! Aplikasi Dynamic Salon segera tersedia.");
}

// ===== 7. Navbar jadi putih saat di-scroll =====
var navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.add("scroll");
  } else {
    navbar.classList.remove("scroll");
  }
});

// ===== 8. Komentar pelanggan =====
var komentar = [
  { nama: "Clarissa Abigail", layanan: "Pelurusan Keratin", bintang: 5, isi: "Rambut saya jadi halus dan mudah diatur. Pelayanannya ramah dan tempatnya nyaman sekali." },
  { nama: "Dewi Anggraini", layanan: "Spa Rambut & Detoks Kulit Kepala", bintang: 5, isi: "Setelah spa rambut, kulit kepala terasa segar dan rontoknya berkurang. Pasti datang lagi!" },
  { nama: "Rina Maharani", layanan: "Pewarnaan Rambut Organik", bintang: 4, isi: "Warna rambutnya bagus dan tidak bikin rambut kering. Antrean sedikit lama, tapi hasilnya sepadan." },
  { nama: "Putri Salsabila", layanan: "Creambath Herbal Royal", bintang: 5, isi: "Pijatannya enak banget, aromanya wangi. Cocok untuk melepas lelah setelah kerja." },
  { nama: "Nadia Rahmawati", layanan: "Lash Lift & Pewarnaan Bulu Mata", bintang: 5, isi: "Bulu mata jadi lentik natural, tidak perlu pakai maskara lagi. Hasilnya tahan lama." },
  { nama: "Aulia Permata", layanan: "Anggota Gold", bintang: 4, isi: "Jadi member Gold lumayan hemat karena ada diskon dan poin. Aplikasinya juga mudah dipakai." }
];

var wadahKomentar = document.getElementById("daftarKomentar");

for (var m = 0; m < komentar.length; m++) {
  var c = komentar[m];

  // bikin bintang: ★ sebanyak nilai, ☆ untuk sisanya
  var bintang = "";
  for (var b = 1; b <= 5; b++) {
    if (b <= c.bintang) {
      bintang += "★";
    } else {
      bintang += "☆";
    }
  }

  wadahKomentar.innerHTML +=
    '<div class="komentar">' +
      '<div class="bintang">' + bintang + '</div>' +
      '<p class="isi-komentar">"' + c.isi + '"</p>' +
      '<div class="pelanggan">' +
        '<div class="avatar">' + c.nama.charAt(0) + '</div>' +
        '<div><b>' + c.nama + '</b><small>' + c.layanan + '</small></div>' +
      '</div>' +
    '</div>';
}