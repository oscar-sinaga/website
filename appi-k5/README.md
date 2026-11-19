# K5 Study Desk — Teknologi Informasi & SDM

Pusat belajar interaktif berbahasa Indonesia untuk persiapan sertifikasi Kualifikasi 5 bidang pembiayaan berdasarkan dua modul LSPPI dari pengguna.

**Buka:** https://oscar-sinaga.github.io/website/appi-k5/

## Isi

- Ringkasan berdasarkan unit kompetensi/KUK, terpisah untuk TI dan SDM.
- Pencarian topik, soal latihan, glosarium, dan indeks setiap halaman PDF.
- Rujukan nomor halaman PDF dan nomor halaman buku, disertai pembuka PDF lokal.
- Latihan dengan pembahasan, simulasi bertimer, navigasi soal, tanda ragu, dan analisis hasil per unit.
- Kartu ingatan dan kemajuan belajar di perangkat.
- Panduan ujian berdasarkan sumber resmi yang berhasil diverifikasi, serta catatan kekeliruan atau ambiguitas modul.
- Konteks yang dapat disalin untuk diskusi soal simulasi di ChatGPT.

## Dokumen pendamping

| Dokumen | Kegunaan |
|---|---|
| [STUDY_TI.md](STUDY_TI.md) | Materi dan latihan untuk Teknologi Informasi |
| [STUDY_SDM.md](STUDY_SDM.md) | Materi dan latihan untuk Sumber Daya Manusia |
| [SOURCE_MAP.md](SOURCE_MAP.md) | Peta seluruh halaman kedua PDF |
| [BLUEPRINT.md](BLUEPRINT.md) | Kisi-kisi belajar berbasis unit/KUK, temuan sumber resmi, hal yang belum terverifikasi |
| [CONTENT_NOTES.md](CONTENT_NOTES.md) | Catatan ketelitian dan inkonsistensi yang ditemukan di modul |
| [AGENTS.md](AGENTS.md) | Petunjuk rujukan untuk menjawab pertanyaan lanjutan dengan akurat |

## Memakai PDF sumber

Pilih PDF TI dan/atau SDM dari perangkat melalui menu sumber pada aplikasi. Aplikasi memeriksa kecocokan file dengan SHA-256 sumber. PDF diproses dan ditampilkan di browser; tidak dikirim ke server. Jika browser tidak menyediakan penyimpanan persisten, pilih ulang file ketika diperlukan. Ringkasan dan latihan tetap dapat digunakan tanpa memasukkan PDF.

Nomor PDF dihitung sejak sampul. Sejak PDF 4, nomor buku pada footer paling bawah = nomor PDF − 3. Angka slide kecil di dalam halaman adalah penomoran lain.

## Batas penggunaan dan interpretasi

Semua soal adalah latihan buatan berdasarkan materi, bukan soal resmi atau prediksi yang dijamin keluar. Nilai 80 adalah target latihan dari pengguna; jumlah soal, timer, dan target aplikasi tidak menyatakan ketentuan resmi batch. Ikuti informasi penyelenggara untuk gladi resik, ujian online, dan asesmen. Hasil latihan membantu menemukan topik yang perlu diulang, bukan menjamin kelulusan.

Pencarian bekerja pada ringkasan dan indeks; tidak melakukan penalaran AI otomatis. Gunakan hasilnya untuk membuka sumber atau menyiapkan pertanyaan lanjutan di ChatGPT. Aturan/peraturan yang diringkas adalah isi modul yang diunggah, bukan verifikasi seluruh ketentuan hukum terbaru.

## Menjalankan dan memelihara

Tidak ada proses build dan tidak ada API key. Layani direktori ini dengan server statis atau GitHub Pages. `index.html` juga dapat dibuka langsung untuk membaca dan berlatih; beberapa fitur browser seperti penyimpanan PDF atau clipboard memerlukan konteks aman/HTTPS.

Validasi konten:

```bash
python3 tools/validate_content.py
node --check app.js
```

Pencarian untuk asisten:

```bash
python3 tools/search_sources.py 'perbedaan BCP DRP DRC' --track ti
python3 tools/search_sources.py 'evaluasi pelatihan behaviour' --track sdm
```

Konten utama ada di `data/content.json`. Setelah mengubah JSON, sinkronkan `data/content.js` sebagai `window.K5_DATA = <JSON>;`. Materi baru perlu memiliki rujukan halaman yang telah diperiksa.

## Pratinjau

![K5 Study Desk](docs/preview.jpg)
