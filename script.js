/* ---------- 1. DATA KEAHLIAN ---------- */
// Objek berisi beberapa array. Setiap item nanti ditampilkan lewat perulangan (lihat bagian 6).
// "nilai" adalah persentase 0–100.
const dataKeahlian = {
    hardSkill: [
        { nama: "HTML", nilai: 5 },
        { nama: "CSS", nilai: 3 },
        { nama: "Javascript", nilai: 3 },
        { nama: "Jaringan komputer", nilai: 8 },
        { nama: "Basis data (MySQL)", nilai: 2 },
        { nama: "Desain grafis dasar", nilai: 5 }
    ],
    softSkill: [
        "Komunikasi",
        "Kerja sama tim",
        "Kepemimpinan",
        "Mudah beradaptasi",
    ],
    bahasa: [
        { nama: "Bahasa Indonesia", tingkat: "Bahasa ibu", nilai: 100 },
        { nama: "Bahasa Inggris", tingkat: "Menengah (B1)", nilai: 40 },
        { nama: "Bahasa Jawa", tingkat: "Pasif", nilai: 75 }
    ],
    perangkatLunak: [
        "Canva",
    ]
};
 
 
/* ---------- 2. HITUNG UMUR OTOMATIS ---------- */
// Menghitung umur dari tanggal lahir (objek Date) sampai hari ini.
function hitungUmur(tglLahir) {
  const kini = new Date();
  let umur = kini.getFullYear() - tglLahir.getFullYear();
 
  // Jika ulang tahun tahun ini belum lewat, umur dikurangi 1
  const ulangTahunTahunIni = new Date(kini.getFullYear(), tglLahir.getMonth(), tglLahir.getDate());
  if (kini < ulangTahunTahunIni) {
    umur--;
  }
  return umur;
}
 
// Membaca tanggal lahir dari atribut datetime di index.html (format TTTT-BB-HH), lalu menampilkan umur.
function tampilkanUmur() {
  const elemenTanggal = document.getElementById("tgl-lahir");
  if (!elemenTanggal) return;
 
  const [tahun, bulan, hari] = elemenTanggal.getAttribute("datetime").split("-").map(Number);
  const tglLahir = new Date(tahun, bulan - 1, hari); // bulan di JavaScript dimulai dari 0
  const teksUmur = hitungUmur(tglLahir) + " tahun";
 
  const elUmur = document.getElementById("umur");
  if (elUmur) elUmur.textContent = teksUmur;
}
 
 
/* ---------- 3. JAM DAN TANGGAL HARI INI ---------- */
function tampilkanWaktu() {
  const sekarang = new Date();
 
  document.getElementById("tanggal-hari-ini").textContent = sekarang.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
 
  document.getElementById("jam-sekarang").textContent = sekarang.toLocaleTimeString("id-ID", {
    hour12: false
  });
}
 
function mulaiJam() {
  tampilkanWaktu();                    // tampilkan sekali di awal
  setInterval(tampilkanWaktu, 1000);   // lalu perbarui setiap 1 detik
}
 
 
/* ---------- 4. MODE TERANG / GELAP ---------- */
const kunciTema = "tema-biodata";
 
// Memasang tema ("terang" atau "gelap") ke <html> dan memperbarui tombolnya.
function pasangTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
 
  const tombol = document.getElementById("tombol-tema");
  const label = document.getElementById("label-tema");
  const ikon = tombol.querySelector(".ikon-tema");
  const gelap = tema === "gelap";
 
  label.textContent = gelap ? "Mode terang" : "Mode gelap";
  ikon.textContent = gelap ? "☀️" : "🌙";
  tombol.setAttribute("aria-pressed", String(gelap));
}
 
function siapkanTema() {
  // Ambil pilihan tersimpan; jika belum ada, ikuti pengaturan perangkat
  let tema = "terang";
  try {
    const tersimpan = localStorage.getItem(kunciTema);
    if (tersimpan === "terang" || tersimpan === "gelap") {
      tema = tersimpan;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      tema = "gelap";
    }
  } catch (galat) {
    // Penyimpanan tidak tersedia: tetap pakai tema terang
  }
  pasangTema(tema);
 
  // Klik tombol = ganti tema lalu simpan pilihan
  document.getElementById("tombol-tema").addEventListener("click", function () {
    const temaBaru = document.documentElement.getAttribute("data-theme") === "gelap" ? "terang" : "gelap";
    pasangTema(temaBaru);
    try {
      localStorage.setItem(kunciTema, temaBaru);
    } catch (galat) {
      // Abaikan jika penyimpanan tidak tersedia
    }
  });
}
 
 
/* ---------- 5. AKORDEON RIWAYAT PENDIDIKAN ---------- */
// Membuka atau menutup satu panel akordeon.
function aturAkordeon(tombol, buka) {
  const panel = document.getElementById(tombol.getAttribute("aria-controls"));
  tombol.setAttribute("aria-expanded", String(buka));
  panel.classList.toggle("terbuka", buka);
  tombol.closest(".tl-item").classList.toggle("terbuka", buka);
}
 
function siapkanAkordeon() {
  const semuaTombol = document.querySelectorAll(".akordeon-tombol");
 
  semuaTombol.forEach(function (tombol) {
    // Klik: balik keadaan buka/tutup
    tombol.addEventListener("click", function () {
      const sedangBuka = tombol.getAttribute("aria-expanded") === "true";
      aturAkordeon(tombol, !sedangBuka);
    });
 
    // Tombol yang bertanda data-awal="buka" dibuka saat halaman dimuat
    if (tombol.dataset.awal === "buka") {
      aturAkordeon(tombol, true);
    }
  });
 
  // Tombol "Buka semua" dan "Tutup semua"
  document.getElementById("buka-semua").addEventListener("click", function () {
    semuaTombol.forEach(function (tombol) { aturAkordeon(tombol, true); });
  });
  document.getElementById("tutup-semua").addEventListener("click", function () {
    semuaTombol.forEach(function (tombol) { aturAkordeon(tombol, false); });
  });
}
 
 
/* ---------- 6. TAMPILKAN DATA KEAHLIAN (PERULANGAN) ---------- */
// Membuat daftar batang persentase dari array objek {nama, nilai, tingkat?}.
function tampilkanBar(idWadah, daftar) {
  const wadah = document.getElementById(idWadah);
  if (!wadah) return;
 
  // Perulangan for...of: satu item array menjadi satu <li>
  for (const item of daftar) {
    const li = document.createElement("li");
    li.className = "item-bar";
 
    const info = document.createElement("div");
    info.className = "info-bar";
 
    const nama = document.createElement("span");
    nama.textContent = item.nama;
 
    const nilai = document.createElement("span");
    nilai.textContent = item.tingkat ? item.tingkat + " (" + item.nilai + "%)" : item.nilai + "%";
 
    info.append(nama, nilai);
 
    const latar = document.createElement("div");
    latar.className = "bar-latar";
    latar.setAttribute("role", "progressbar");
    latar.setAttribute("aria-label", item.nama);
    latar.setAttribute("aria-valuemin", "0");
    latar.setAttribute("aria-valuemax", "100");
    latar.setAttribute("aria-valuenow", String(item.nilai));
 
    const isi = document.createElement("div");
    isi.className = "bar-isi";
    isi.dataset.nilai = item.nilai; // lebar sebenarnya dipasang setelah tampil (supaya ada animasi)
 
    latar.appendChild(isi);
    li.append(info, latar);
    wadah.appendChild(li);
  }
}
 
// Membuat daftar label kecil (chip) dari array teks.
function tampilkanChip(idWadah, daftar) {
  const wadah = document.getElementById(idWadah);
  if (!wadah) return;
 
  daftar.forEach(function (teks) {
    const li = document.createElement("li");
    li.className = "chip";
    li.textContent = teks;
    wadah.appendChild(li);
  });
}
 
// Memanggil semua penampil, lalu menjalankan animasi batang saat bagian keahlian terlihat.
function tampilkanKeahlian() {
  tampilkanBar("daftar-hard-skill", dataKeahlian.hardSkill);
  tampilkanBar("daftar-bahasa", dataKeahlian.bahasa);
  tampilkanChip("daftar-soft-skill", dataKeahlian.softSkill);
  tampilkanChip("daftar-perangkat", dataKeahlian.perangkatLunak);
 
  const isiBar = document.querySelectorAll(".bar-isi");
  const isiLebar = function () {
    isiBar.forEach(function (bar) { bar.style.width = bar.dataset.nilai + "%"; });
  };
 
  const bagianKeahlian = document.getElementById("keahlian");
  if ("IntersectionObserver" in window && bagianKeahlian) {
    const pengamat = new IntersectionObserver(function (entri) {
      if (entri[0].isIntersecting) {
        isiLebar();
        pengamat.disconnect();
      }
    }, { threshold: 0.15 });
    pengamat.observe(bagianKeahlian);
  } else {
    isiLebar(); // browser lama: langsung isi tanpa menunggu
  }
}
 
 
/* ---------- 7. VALIDASI FORM ---------- */
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
// Aturan tiap kolom: mengembalikan pesan error, atau "" jika valid.
const aturanForm = {
  nama: function (nilai) {
    return nilai.trim() === "" ? "Nama tidak boleh kosong." : "";
  },
  email: function (nilai) {
    if (nilai.trim() === "") return "Email tidak boleh kosong.";
    if (!polaEmail.test(nilai.trim())) return "Format email belum benar. Contoh: nama@contoh.com";
    return "";
  },
  subjek: function (nilai) {
    return nilai.trim() === "" ? "Subjek tidak boleh kosong." : "";
  },
  pesan: function (nilai) {
    return nilai.trim() === "" ? "Pesan tidak boleh kosong." : "";
  }
};
 
// Memeriksa satu kolom dan menampilkan (atau menghapus) pesan errornya.
function periksaKolom(nama) {
  const input = document.getElementById("input-" + nama);
  const tempatGalat = document.getElementById("galat-" + nama);
  const pesan = aturanForm[nama](input.value);
 
  tempatGalat.textContent = pesan;
  input.setAttribute("aria-invalid", pesan ? "true" : "false");
  return pesan === "";
}
 
function siapkanForm() {
  const form = document.getElementById("form-hubungi");
  const status = document.getElementById("status-form");
  const daftarKolom = Object.keys(aturanForm);
  let sudahCobaKirim = false;
 
  // Setelah pengguna pernah mencoba kirim, error diperbarui langsung saat mengetik
  daftarKolom.forEach(function (nama) {
    document.getElementById("input-" + nama).addEventListener("input", function () {
      if (sudahCobaKirim) periksaKolom(nama);
    });
  });
 
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // cegah halaman dimuat ulang
    sudahCobaKirim = true;
    status.textContent = "";
 
    // Periksa semua kolom (tidak berhenti di kolom pertama yang salah)
    let semuaValid = true;
    daftarKolom.forEach(function (nama) {
      if (!periksaKolom(nama)) semuaValid = false;
    });
 
    if (!semuaValid) {
      // Pindahkan fokus ke kolom pertama yang bermasalah
      const pertamaSalah = form.querySelector('[aria-invalid="true"]');
      if (pertamaSalah) pertamaSalah.focus();
      return;
    }
 
    // Semua valid: tampilkan pesan sukses lalu kosongkan form
    // (Ini simulasi: pesan belum dikirim ke server karena tidak ada backend.)
    const namaPengirim = document.getElementById("input-nama").value.trim();
    status.textContent = "Terima kasih, " + namaPengirim + "! Pesan Anda berhasil dicatat (simulasi, belum dikirim ke server).";
    form.reset();
    sudahCobaKirim = false;
    daftarKolom.forEach(function (nama) {
      document.getElementById("input-" + nama).setAttribute("aria-invalid", "false");
    });
  });
}
 
 
/* ---------- 8. TOMBOL KEMBALI KE ATAS ---------- */
function siapkanTombolAtas() {
  const tombol = document.getElementById("tombol-atas");
 
  // Tombol muncul setelah halaman digulir lebih dari 300 piksel
  window.addEventListener("scroll", function () {
    tombol.classList.toggle("tampil", window.scrollY > 300);
  }, { passive: true });
 
  tombol.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
 
 
/* ---------- 9. MENU AKTIF SAAT MENGGULIR ---------- */
function siapkanMenuAktif() {
  if (!("IntersectionObserver" in window)) return;
 
  const tautan = document.querySelectorAll(".nav-utama a");
  const pengamat = new IntersectionObserver(function (daftarEntri) {
    daftarEntri.forEach(function (entri) {
      if (!entri.isIntersecting) return;
      tautan.forEach(function (a) {
        const aktif = a.getAttribute("href") === "#" + entri.target.id;
        a.classList.toggle("aktif", aktif);
        if (aktif) {
          a.setAttribute("aria-current", "true");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
 
  document.querySelectorAll("main section[id]").forEach(function (bagian) {
    pengamat.observe(bagian);
  });
}
 
 
/* ---------- 10. JALANKAN SAAT HALAMAN SIAP ---------- */
document.addEventListener("DOMContentLoaded", function () {
  document.documentElement.classList.add("js"); // penanda bahwa JavaScript aktif (dipakai CSS)
 
  tampilkanUmur();
  mulaiJam();
  siapkanTema();
  siapkanAkordeon();
  tampilkanKeahlian();
  siapkanForm();
  siapkanTombolAtas();
  siapkanMenuAktif();
 
  // Tahun di footer mengikuti tahun saat ini
  document.getElementById("tahun-footer").textContent = new Date().getFullYear();
});
 
window.tampilkanHasilTiruan = function(event) {
    event.preventDefault();

    const tanggal = document.getElementById("birthday").value;

    document.getElementById("tanggal-terpilih").textContent = tanggal;

    document.getElementById("hasil-w3schools").style.display = "block";
};