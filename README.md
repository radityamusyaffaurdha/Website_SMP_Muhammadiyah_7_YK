# SMP Muhammadiyah 7 Yogyakarta

**Website Profil dan Informasi Sekolah**

Website profil dan informasi sekolah yang dikembangkan sebagai proyek akhir semester oleh tim **NEXORA Digital Solutions** dari SMK Muhammadiyah 1 Yogyakarta.

Website ini dirancang untuk memberikan informasi sekolah secara modern, interaktif, responsif, dan mudah diakses oleh siswa, orang tua, alumni, maupun masyarakat umum.

---

## ✨ Fitur Utama

- **Beranda** — Tampilan utama website dengan informasi sekolah.
- **Profil Sekolah** — Informasi sejarah dan profil sekolah.
- **Profil Guru & Karyawan** — Informasi tenaga pendidik dan karyawan.
- **Fasilitas Sekolah** — Dokumentasi fasilitas sekolah.
- **Program Unggulan** — Informasi program pendidikan unggulan.
- **Kelas Peminatan** — Kelas ICT, Seni Budaya, dan Olahraga.
- **Ekstrakurikuler** — Informasi kegiatan ekstrakurikuler.
- **Prestasi** — Dokumentasi pencapaian siswa.
- **Galeri** — Dokumentasi kegiatan sekolah.
- **Testimoni Alumni** — Cerita dan pengalaman alumni.
- **Informasi Beasiswa** — Informasi program beasiswa.
- **PPDB** — Informasi penerimaan peserta didik baru dan konfirmasi melalui WhatsApp.
- **Kontak** — Informasi kontak sekolah.

## 🎨 Desain dan Teknologi

**Teknologi yang digunakan:**
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Bootstrap Icons

**Konsep desain:**
- Dominasi warna biru dengan kombinasi putih dan emas.
- Tampilan modern, elegan, dan profesional.
- Responsive design untuk desktop, tablet, dan smartphone.
- Interaksi dan animasi yang mendukung pengalaman pengguna.

---

# 🛠️ Panduan Instalasi dan Penggunaan

## 1. Persiapan Tools

Pastikan tools berikut sudah tersedia:

| Tools | Kegunaan |
|---|---|
| [Visual Studio Code](https://code.visualstudio.com/) | Editor source code |
| [Google Chrome](https://www.google.com/chrome/) | Browser untuk pengujian |
| [Git](https://git-scm.com/) | Mengelola repository |
| Live Server | Menjalankan website secara lokal |

Live Server dapat dipasang melalui Extensions di Visual Studio Code.

## 2. Clone Repository

Jalankan perintah berikut melalui Terminal:

```bash
git clone https://github.com/radityamusyaffaurdha/Website_SMP_Muhammadiyah_7_YK.git
```

Masuk ke folder project:

```bash
cd Website_SMP_Muhammadiyah_7_YK
```

Buka project menggunakan Visual Studio Code:

```bash
code .
```

Alternatifnya, kamu dapat membuka repository GitHub dan memilih **Code → Download ZIP**.

## 3. Membuka Project di Visual Studio Code

1. Buka Visual Studio Code.
2. Pilih **File → Open Folder**.
3. Pilih folder `Website_SMP_Muhammadiyah_7_YK`.
4. Tunggu sampai seluruh file terbaca.
5. Buka `index.html`.

## 4. Menjalankan Website

1. Buka file `index.html`.
2. Klik kanan pada area editor.
3. Pilih **Open with Live Server**.
4. Browser akan terbuka secara otomatis.
5. Website siap dijalankan.

Project ini menggunakan HTML, CSS, dan JavaScript sehingga tidak memerlukan proses build khusus untuk menjalankannya secara lokal.

## 5. Struktur Folder Project

Gambaran struktur direktori:

```text
Website_SMP_Muhammadiyah_7_YK/
│
├── assets/
│
├── css/
│
├── js/
│   ├── data/
│   │   ├── alumni.js
│   │   ├── photo-manifest.js
│   │   └── staff.js
│   │
│   ├── tools/
│   └── script.js
│
├── 404.html
├── favicon.ico
├── index.html
└── README.md
```

*Catatan: Struktur lengkap mengikuti file dan folder yang tersedia di repository.*

## 6. Panduan Mengedit Source Code

Project dapat dikembangkan kembali menggunakan Visual Studio Code.

**A. Mengubah Struktur dan Konten Website**

File: `index.html`

Digunakan untuk mengatur:
- Struktur halaman website.
- Judul dan deskripsi.
- Isi setiap section.
- Navigasi.
- Tombol dan komponen HTML.

**B. Mengubah Tampilan Website**

Folder: `css/`

Digunakan untuk mengatur:
- Warna dan tema website.
- Typography.
- Layout dan ukuran elemen.
- Responsive design.
- Animasi dan efek visual.

**C. Mengubah Fungsi dan Interaksi**

File: `js/script.js`

Digunakan untuk mengatur:
- Interaksi tombol.
- Navbar dan navigasi.
- Popup dan modal.
- Carousel dan slider.
- Horizontal scrolling.
- Formulir dan integrasi WhatsApp.
- Animasi dan fungsi JavaScript.

**D. Mengelola Data Website**

Folder: `js/data/`

Digunakan untuk mengelola data yang dipisahkan dari file utama, seperti informasi guru dan karyawan, alumni, serta manifest foto.

**E. Mengelola Gambar dan Video**

Folder: `assets/`

Digunakan untuk menyimpan berbagai aset website:
- Foto sekolah.
- Foto guru dan karyawan.
- Foto prestasi dan ekstrakurikuler.
- Poster beasiswa.
- Video dokumentasi.
- Logo dan ikon pendukung.

## 7. Menambahkan atau Mengganti Gambar

1. Siapkan gambar yang ingin digunakan.
2. Masukkan gambar ke folder aset yang sesuai.
3. Gunakan nama file yang jelas.
4. Sesuaikan path gambar pada HTML atau JavaScript.
5. Simpan perubahan dan periksa hasilnya melalui browser.

Contoh pemanggilan gambar:

```html
<img src="assets/images/foto-sekolah.jpg" alt="Foto Sekolah">
```

Pastikan path sesuai dengan lokasi file sebenarnya.

## 8. Testing Setelah Perubahan

Setiap perubahan source code sebaiknya diperiksa kembali.

Hal-hal yang perlu diuji:
- Tampilan desktop dan mobile.
- Navigasi antar-section.
- Seluruh tombol dan tautan.
- Popup dan modal.
- Horizontal scrolling.
- Carousel dan slider.
- Formulir dan integrasi WhatsApp.
- Gambar dan video.
- Console browser untuk memeriksa error JavaScript.

## 9. Mengunggah Perubahan ke GitHub

Setelah melakukan perubahan source code, jalankan perintah berikut:

Periksa perubahan:

```bash
git status
```

Tambahkan perubahan:

```bash
git add .
```

Buat commit:

```bash
git commit -m "Update website"
```

Kirim perubahan ke GitHub:

```bash
git push
```

Pastikan repository dan branch yang digunakan sudah sesuai.

---

## 👨‍💻 Tim Pengembang

**NEXORA Digital Solutions**

| Nama | Tanggung Jawab |
|---|---|
| Raditya Musyaffa Urdha | Developer & Team Leader |
| Adelio | UI/UX Designer |
| Aditya | Documentation Team |

## 🎓 Informasi Proyek

| Keterangan | Detail |
|---|---|
| Nama Proyek | Website Profil dan Informasi Sekolah |
| Instansi | SMP Muhammadiyah 7 Yogyakarta |
| Tim Pengembang | NEXORA Digital Solutions |
| Asal Sekolah | SMK Muhammadiyah 1 Yogyakarta |
| Kategori | Final Semester Project |
| Tahun | 2026 |

## 🔗 Repository

[GitHub - Website SMP Muhammadiyah 7 Yogyakarta](https://github.com/radityamusyaffaurdha/Website_SMP_Muhammadiyah_7_YK)

---

**NEXORA Digital Solutions**

*Building Ideas Into Digital Experiences.*