/* ================================================================
   PROFIL GURU & KARYAWAN - SMP Muhammadiyah 7 Yogyakarta
   Sumber nama & kategori: "Data GUKAR lengkap.xlsx" (48 orang: 35 Guru, 13 Tendik).
   Tampilan memakai profil ini secara otomatis; HTML/CSS/JS tidak perlu diubah.

   CARA MENAMBAH FOTO (tanpa mengubah kode):
   1) Taruh foto ASLI di folder mana saja di komputer Anda (jangan di dalam proyek), nama file = nilai `photo`
      di bawah, mis. photo: 'bu-anisa' -> "bu-anisa.png" (huruf besar/kecil, spasi, "_" tidak masalah).
   2) Jalankan SATU perintah:  python3 tools/siapkan-foto-guru.py "<folder foto asli>"
      Skrip mengoptimasi massal (WebP, 2 ukuran), menulis ke assets/images/guru/ dan assets/images/guru/thumb/,
      dan memperbarui js/data/photo-manifest.js.
   3) Selesai. Urutan kartu OTOMATIS: yang berfoto lebih dulu, yang belum berfoto di paling akhir
      (urutan asli di daftar ini dipertahankan dalam tiap kelompok). Tidak perlu memindahkan baris.
   Kartu tanpa foto memakai placeholder biru. Satu file hanya untuk satu orang; nama yang tidak cocok dilewati.
   Foto "pak ipung" sengaja tidak dipasang (identitas belum pasti).
   education: [] diisi hanya jika datanya resmi (kosong = tidak ditampilkan).
   ================================================================ */
window.STAFF_DATA = {
  photoDir: 'assets/images/guru/',
  photoExt: 'webp',
  records: [
    { no: 1, name: 'Supriyadi, S.Pd., M.Si.', category: 'Guru', position: 'Kepala Sekolah', photo: 'pak-pri', education: [] },
    { no: 2, name: 'Kalimah, S.Pd.I.', category: 'Guru', position: 'Guru', photo: 'bu-halimah', education: [] },
    { no: 3, name: 'Maria Ulfa, M.S.I.', category: 'Guru', position: 'Guru', photo: 'bu-maria', education: [] },
    { no: 4, name: 'Dimas Urip Santoso, S.Pd.', category: 'Guru', position: 'Guru', photo: 'pak-dimas', education: [] },
    { no: 6, name: 'Hilman Yudhistira Eka Putra., S.IP., S.Pd.', category: 'Guru', position: 'Guru', photo: 'pak-hilman', education: [] },
    { no: 7, name: 'Angga Dian Rotama, S.Pd. P', category: 'Guru', position: 'Guru', photo: 'pak-angga', education: [] },
    { no: 8, name: 'Denok Harnis Novi S., S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-denok', education: [] },
    { no: 9, name: 'Muhamad Indra Nadhiar, S. Pd.', category: 'Guru', position: 'Guru', photo: 'pak-indra', education: [] },
    { no: 10, name: 'Nofi Diadara Pratiwi, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-nofi', education: [] },
    { no: 11, name: 'Santi Sartika,S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-santi', education: [] },
    { no: 12, name: 'Yulia Betaviana, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-yulia', education: [] },
    { no: 13, name: 'Asadurrofiq, S.Pd.', category: 'Guru', position: 'Guru', photo: 'pak-rofiq', education: [] },
    { no: 14, name: 'Agung Rizky Prastowo, S.Pd., M. Pd.', category: 'Guru', position: 'Guru', photo: 'pak-agung', education: [] },
    { no: 15, name: 'Asri Yulianti, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-asri', education: [] },
    { no: 16, name: 'Fakhri Inayati, S.Pd.Si.', category: 'Guru', position: 'Guru', photo: 'bu-fakhri', education: [] },
    { no: 17, name: 'Wuri Handayani, S.Pd.Si', category: 'Guru', position: 'Guru', photo: 'bu-wuri', education: [] },
    { no: 18, name: 'Evda Noptha Damayanti, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-evda', education: [] },
    { no: 19, name: 'Ulilhuda Ahmad Ruhaendra, S.Pd.', category: 'Guru', position: 'Guru', photo: 'pak-ulil', education: [] },
    { no: 20, name: 'Fitriana Annisa, S. Pd.', category: 'Guru', position: 'Guru', photo: 'bu-anisa', education: [] },
    { no: 21, name: 'Tri Utami Ida Waluyati, S.Ag.', category: 'Guru', position: 'Guru', photo: 'bu-tri-utami', education: [] },
    { no: 22, name: 'Wahyu Mustika Sari, S.Pd. I', category: 'Guru', position: 'Guru', photo: 'bu-tika', education: [] },
    { no: 23, name: 'Enny Dwi Muslikhatin,S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-eny', education: [] },
    { no: 24, name: 'Muhammad Barlianta Halim P., M.Pd', category: 'Guru', position: 'Guru', photo: 'pak-halim', education: [] },
    { no: 25, name: 'Intan Rahmawati, S.Pd., M.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-intan', education: [] },
    { no: 26, name: 'Vara Dwiyossari Putri, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-vara', education: [] },
    { no: 28, name: 'Yongki Wahyono, S.Kom', category: 'Guru', position: 'Guru', photo: 'pak-yongki', education: [] },
    { no: 29, name: 'Wahyu Krisnawati,S.Sn.', category: 'Guru', position: 'Guru', photo: 'bu-wahyu', education: [] },
    { no: 30, name: 'Lathifah Sinta Asmain, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-sinta', education: [] },
    { no: 31, name: 'Mual Afiah, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-mual', education: [] },
    { no: 32, name: 'Sri Retno Rahayu, S.Pd.', category: 'Guru', position: 'Guru', photo: 'bu-retno', education: [] },
    { no: 33, name: 'Mijil Muthoha, S.Pd.', category: 'Guru', position: 'Guru', photo: 'pak-mijil', education: [] },
    { no: 34, name: 'Faiqah Dzakiyah, S.Pd', category: 'Guru', position: 'Guru', photo: 'bu-faikah', education: [] },
    { no: 35, name: 'Wahdaniyah Inayati, M.Psi.', category: 'Guru', position: 'Guru', photo: 'bu-iin', education: [] },
    { no: 36, name: 'Qurotu Ayun, S.E.', category: 'Tendik', position: 'Tendik', photo: 'bu-ayun', education: [] },
    { no: 37, name: 'Galih Wahyu W., A.Md', category: 'Tendik', position: 'Tendik', photo: 'pak-galih', education: [] },
    { no: 38, name: 'Fitriyani Khusna W., S.pd.', category: 'Tendik', position: 'Tendik', photo: 'bu-fitri', education: [] },
    { no: 39, name: 'Salahudin Kusumawardana', category: 'Tendik', position: 'Tendik', photo: 'pak-salah', education: [] },
    { no: 40, name: 'Slamet Fuji P', category: 'Tendik', position: 'Tendik', photo: 'pak-slamet', education: [] },
    { no: 41, name: 'Desi Inayati M', category: 'Tendik', position: 'Tendik', photo: 'bu-desy', education: [] },
    { no: 42, name: 'Aref Raharjo', category: 'Tendik', position: 'Tendik', photo: 'pak-aref', education: [] },
    { no: 43, name: 'Sarjono', category: 'Tendik', position: 'Tendik', photo: 'pak-jon', education: [] },
    { no: 44, name: 'Mistarto', category: 'Tendik', position: 'Tendik', photo: 'pak-mistarto', education: [] },
    { no: 45, name: 'Oliver', category: 'Tendik', position: 'Tendik', photo: 'pak-oliver', education: [] },
    { no: 46, name: 'Untung Suhendra', category: 'Tendik', position: 'Tendik', photo: 'pak-untung', education: [] },
    { no: 48, name: 'Ngadio', category: 'Tendik', position: 'Tendik', photo: 'pak-ngadio', education: [] },
    { no: 5, name: 'Firzal, S.Pd.', category: 'Guru', position: 'Guru', photo: 'firzal', education: [] },
    { no: 27, name: 'Fikih Darmawan, S.Pd.', category: 'Guru', position: 'Guru', photo: 'fikih', education: [] },
    { no: 47, name: 'Sri Purwanto', category: 'Tendik', position: 'Tendik', photo: 'sri-purwanto', education: [] }
  ]
};
