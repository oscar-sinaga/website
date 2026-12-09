# CPNS 2026 — Formasi Explorer v4

Dashboard: https://oscar-sinaga.github.io/website/cpns-2026/

## Sumber utama dan batas cakupan

Sumber utama adalah respons JSON lengkap endpoint publik BKN untuk event `01a1f6d0-b9de-7098-8ffc-ea929f5ad285` (Seleksi CASN Nasional 2026). Respons tidak memuat metadata pagination. Importer membaca sampai akhir, memvalidasi JSON, skema, ID, kuota, dan indikator pagination yang dikenal sebelum menerbitkan.

Snapshot awal v4 diambil 9 Desember 2026, mulai 11.17 WIB dan selesai sebelum 11.25 WIB. Respons aslinya berukuran 70.382.115 byte, SHA-256 `a0615bacb74aeb2c84b60d0052345ae831251b1cff41719ae73563cc9c1867d8`.

| Pemeriksaan snapshot awal | Hasil |
|---|---:|
| ID formasi unik | 28.683 |
| Kuota | 142.954 |
| Instansi | 23 |
| Duplikat ID | 0 |
| Baris tanpa nama pendidikan dari API | 263 |
| Baris tanpa lokasi | 0 |
| S1 Fisika eksplisit | 103 baris / 123 kursi |
| S1 Kesehatan Masyarakat / Ilmu Kesehatan Masyarakat | 215 baris / 717 kursi |

Nilai terbaru selalu lihat `api/manifest.json`, bukan tabel historis di README ini. Respons lengkap suatu event **bukan** bukti bahwa semua alokasi nasional, instansi, atau event lain telah dipublikasikan BKN.

Seluruh 22 kelompok instansi pada inventaris folder Drive ditemukan pada respons API. Instansi tambahan di API adalah Kementerian Pendidikan Tinggi, Sains, dan Teknologi. Rincian kelengkapan tampil di panel “Sumber, kelengkapan, dan batas penggunaan”.

## Mengapa angka sebelumnya terlalu kecil

Arsip PDF lama hanya berisi 4.005 baris / 13.325 kursi dari 8 instansi. Contohnya, BIN hanya 1 baris / 1 kursi, padahal total lampirannya 300 kursi. Kemenkes sebelumnya hanya pedoman pendidikan, bukan alokasi formasi. API sekarang berisi 202 ID / 300 kursi BIN dan 9.922 ID / 12.612 kursi Kemenkes.

Arsip PDF disimpan utuh sebagai mode **terpisah**. API dan PDF tidak dijumlahkan. Perbedaan jumlah baris bisa berasal dari pengelompokan lokasi atau pemisahan kategori kebutuhan. Contoh Kemendikdasmen: arsip PDF 1.165 baris dan API 1.229 ID, keduanya 3.187 kursi; tambahan 64 baris sesuai pemisahan kebutuhan disabilitas.

## Kualifikasi pendidikan dan data kosong

- Teks pendidikan asli tidak diganti oleh nama dasar.
- Filter nama dasar digunakan untuk eksplorasi, bukan keputusan kelayakan administratif.
- Mode teks lengkap tersedia untuk pencocokan persis.
- Jenjang harus cocok pada entri pendidikan yang sama, bukan sekadar muncul di baris yang sama.
- S1 Fisika tidak disamakan dengan Teknik Fisika, Pendidikan Fisika, Fisika Medis, S2 Fisika, atau D3 Fisika.
- Peminatan, profesi, sertifikat dan syarat tambahan tetap terlihat.
- 263 baris yang pendidikan asalnya `null` tetap disertakan pada total dan tabel, tetapi tidak otomatis lolos filter jurusan. Terdiri atas 97 baris Kemendikdasmen (1.154 kursi) dan 166 baris Kemdiktisaintek (225 kursi), semuanya jabatan guru pada snapshot awal. Nama jabatan guru tidak digunakan untuk mengarang daftar ijazah yang diterima.
- STR/penghasilan yang `null` ditampilkan sebagai tidak tercantum, bukan nol atau tidak wajib.
- Persyaratan ditampilkan sesuai API, termasuk metadata wajib dan lingkup kategori/jabatan/lokasi bila tersedia. Tetap rujuk pengumuman instansi dan akun SSCASN.

## Struktur data

- `api/catalog.json`: katalog ringkas dengan kamus teks; satu baris per ID sumber.
- `api/details/`: uraian tugas dan referensi persyaratan, dimuat saat membuka detail.
- `api/requirements.json`: persyaratan sumber dideduplikasi untuk ukuran unduhan, tanpa mengubah isi.
- `api/manifest.json`: waktu snapshot, hash respons, pemeriksaan mutu, total instansi.
- `api/formasi.csv`: ekspor snapshot semua ID.
- `api/quality.json`: ID dengan data pendidikan/lokasi kosong atau kuota nol.
- `drive-sources.json`: inventaris Drive dan status cakupan arsip lama.
- Empat CSV lama tetap menjadi arsip PDF terpisah.

## Pembaruan berikutnya

Buka GitHub Actions → **CPNS BKN snapshot sync** → **Run workflow**. Pengambilan berikutnya meminta respons baru langsung dari API BKN, bukan menyalin arsip lama. Tidak ada jadwal harian yang diaktifkan.

Importer tidak menerbitkan JSON terpotong, skema tak dikenal, kuota invalid, konflik ID, atau respons berindikator pagination yang belum ditangani. Snapshot sebelumnya tetap tersedia jika proses baru gagal. Respons mentah disimpan sebagai artifact audit selama 30 hari. Pembaruan Drive tidak otomatis mengubah inventaris/arsip PDF; mode utama mengikuti snapshot API.

## Pengujian

`node cpns-2026/tests/core.cjs` menguji seluruh entri kualifikasi dan invarian jumlah data. Pengujian awal lulus 2.268.634 assertion atas 205.770 entri pendidikan dan 205.863 kunci pencarian.

`tests/browser.cjs` menggunakan Chromium untuk memeriksa pemuatan nyata, filter Fisika/IKM, pemisahan jenjang, mode persis, klik grafik, usia/penghasilan, pagination, ekspor seluruh hasil, rincian persyaratan, perpindahan API/PDF tanpa duplikasi, tampilan mobile dan kesalahan JavaScript. Setelah halaman utama v4 diterbitkan, pengujian juga memeriksa URL GitHub Pages secara langsung.

Jumlah assertion adalah pengujian perangkat lunak, **bukan** klaim semua isi sumber telah diverifikasi administratif satu per satu.
