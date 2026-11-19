# Panduan menjawab pertanyaan simulasi K5

Folder `appi-k5` merupakan pusat belajar berdasarkan dua PDF LSP Pembiayaan Indonesia yang diunggah pengguna pada 19 November 2026. Subbidang TI dan SDM harus dibedakan.

## Mulai dari sumber

1. Baca `data/content.json`, `SOURCE_MAP.md`, dan `CONTENT_NOTES.md` untuk menemukan topik dan catatan ketelitian.
2. `STUDY_TI.md` memuat empat unit bersama dan unit Mengelola Sistem Informasi. `STUDY_SDM.md` memuat empat unit bersama dan unit Mengelola Sumber Daya Manusia.
3. Empat unit bersama menempati halaman PDF 4–81 pada kedua buku dan teks hasil ekstraksinya identik. Nomor buku = nomor PDF − 3 sejak halaman PDF 4. Nomor slide kecil berbeda dan tidak boleh digunakan sebagai nomor buku.
4. Untuk verifikasi yang membutuhkan detail di luar ringkasan, buka PDF asli yang dilampirkan pengguna dan baca halaman relevan. SHA-256 sumber ada di `data/content.json`. Jangan mengklaim telah memeriksa halaman asli hanya karena membaca ringkasan.
5. Script `tools/search_sources.py` dapat mencari ringkasan, soal latihan, dan indeks halaman. Jika diberi direktori ekstraksi per halaman, script juga mencari teks penuh secara lokal.

## Format jawaban cepat

- **Jawaban:** huruf pilihan dan teks pilihannya.
- **Alasan:** satu sampai tiga kalimat yang menghubungkan soal dengan materi.
- **Referensi:** subbidang, unit/topik, halaman PDF, dan halaman buku.
- **Catatan:** hanya jika soal ambigu, teks tidak terbaca, opsi tidak lengkap, sumber berbeda, atau ada kekeliruan pada tabel asli.

Contoh format: **Jawaban: B — [isi opsi].** Alasan: [...]. **Referensi: TI, Mengelola Sistem Informasi, PDF 97 / buku 94.**

## Ketelitian jawaban

- Gunakan sumber dari subbidang yang ditanyakan. Jika topik bersama, sebutkan berlaku pada kedua modul.
- Periksa kata negasi, seperti *kecuali*, *bukan*, *paling tepat*, dan *langkah pertama*.
- Bedakan jawaban eksplisit dalam modul dengan inferensi dari studi kasus. Jangan mengada-adakan lokasi halaman atau kutipan.
- Bila PDF pengguna berbeda revisi, pastikan penomoran ulang. Fingerprint di metadata digunakan oleh aplikasi untuk menjaga ketepatan rujukan.
- Tabel hitungan dan versi kerangka di `CONTENT_NOTES.md` memiliki beberapa inkonsistensi. Nyatakan angka yang tercetak dan hasil hitung yang benar secara terpisah bila soal menyentuhnya.
- Angka 80 berasal dari informasi pengguna sebagai target latihan. Jumlah soal, durasi, bobot unit, bentuk soal resmi, dan ambang lulus batch belum terverifikasi.
- Soal di `data/content.json` seluruhnya buatan untuk latihan, bukan bank soal resmi. Referensi resmi untuk alur asesmen ada di `BLUEPRINT.md`.
- Materi hukum/peraturan disajikan sebagai isi buku. Jika pengguna meminta penerapan hukum aktual, verifikasi ke sumber resmi yang berlaku.

## Pemeliharaan aplikasi

Situs adalah HTML/CSS/JavaScript statis tanpa backend AI. Pencarian menampilkan rujukan; tombol salin menyiapkan konteks untuk dibahas di ChatGPT. Jangan menampilkan pencarian sebagai jawaban AI yang pasti.

PDF asli dipilih di perangkat dan disimpan di browser bila tersedia. Jangan menambahkan PDF lengkap, data pribadi pengguna, jawaban peserta asli, atau kredensial ke repository publik. Progress dan hasil latihan lokal bukan rekam kelulusan resmi.

Jika memperbarui konten, pertahankan `data/content.json` dan `data/content.js` identik, jalankan `python3 tools/validate_content.py`, dan periksa alur yang terdampak sebelum menerbitkan.
