/* Tahapan CPNS TA 2026 — curated from published national rules and agency notices, checked 10 Dec 2026. No inference from salary or requirements data. */
(function(root){
'use strict';
const agencies=[
  {
    "code": "KEMENAG",
    "name": "Kementerian Agama",
    "reference": "https://drive.google.com/file/d/1eHPKDNMobdD1R4qOARl4OZ6qvZPST2as/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Dosen PTKN",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Praktik dan sikap kerja moderasi beragama",
              40,
              ""
            ],
            [
              "Wawancara moderasi beragama",
              10,
              ""
            ]
          ]
        }
      ],
      "source": "https://www.uinsalatiga.ac.id/pengadaan-calon-pegawai-negeri-sipil-cpns-kementerian-agama-ri-tahun-anggaran-2026/",
      "ref": "Pengumuman 1/SJ/KP.00.1/Peng/11/2026, bagian VI",
      "note": "",
      "evidence": "Kanal resmi UIN Salatiga"
    }
  },
  {
    "code": "KEMENDIKDASMEN",
    "name": "Kementerian Pendidikan Dasar dan Menengah",
    "reference": "https://drive.google.com/file/d/1MTcXIPrpx2va0pqgSsonuZ_pA5oUheCK/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Jabatan fungsional guru",
          "tests": [
            [
              "CAT BKN",
              50,
              "Wajib diikuti"
            ],
            [
              "Praktik mengajar",
              35,
              "Tidak menggugurkan tersendiri"
            ],
            [
              "Kemampuan bahasa Inggris",
              15,
              "Tidak menggugurkan tersendiri"
            ]
          ],
          "note": "Tidak mengikuti salah satu subtes menyebabkan gugur."
        },
        {
          "name": "Selain guru",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://pusatinformasi.ult.kemendikdasmen.go.id/hc/id/articles/65201669652249-Proses-Seleksi-CPNS-Kemendikdasmen-2026",
      "ref": "ULT Kemendikdasmen, 9 Desember 2026",
      "extraSource": "https://formasi-cpns.web.id/skb-cpns-2026",
      "extraLabel": "Ringkasan ketentuan selain guru",
      "note": "Pengumuman menyebut SKB tambahan untuk guru. Untuk jabatan lainnya CAT saja merupakan kesimpulan dari cakupan pengumuman.",
      "evidence": "Kanal/pengumuman instansi"
    }
  },
  {
    "code": "KEMENKES",
    "name": "Kementerian Kesehatan",
    "reference": "https://drive.google.com/file/d/1hXGHmygfz8v1XqUYNh8jSd6_XBPK-FC6/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Tenaga medis",
          "tests": [
            [
              "CAT BKN",
              65,
              ""
            ],
            [
              "Portofolio",
              25,
              "Tidak menggugurkan tersendiri"
            ],
            [
              "Wawancara",
              10,
              "Tidak menggugurkan tersendiri"
            ]
          ]
        },
        {
          "name": "Tenaga kesehatan",
          "tests": [
            [
              "CAT BKN",
              100,
              ""
            ]
          ]
        }
      ],
      "source": "https://casn.kemkes.go.id/documents26/cpns/Pengumuman_Pengadaan_CPNS_2026.pdf#page=8",
      "ref": "Pengumuman pengadaan CPNS 2026, halaman 8",
      "evidence": "Kanal/pengumuman instansi"
    }
  },
  {
    "code": "BIN",
    "name": "Badan Intelijen Negara",
    "reference": "https://drive.google.com/file/d/1cLXQ5BXKmkObcw6d9I29ibv4wknbG_hw/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Seluruh jabatan dalam pengumuman",
          "tests": [
            [
              "Psikologi",
              70,
              "Gugur jika nilai ≤ 54"
            ],
            [
              "Kesehatan fisik dan jiwa",
              25,
              "Gugur jika Status Kesehatan 4"
            ],
            [
              "Kesegaran jasmani (kesamaptaan)",
              5,
              "Gugur jika nilai ≤ 40; lari 12 menit, pull up, sit up, push up, shuttle run"
            ],
            [
              "Pendalaman mental ideologi",
              null,
              "Penilaian MS/TMS"
            ],
            [
              "Pemeriksaan bakat dan minat",
              null,
              "Tidak menggugurkan; bahan pertimbangan"
            ],
            [
              "Sidang Pantukhir",
              null,
              "Penentuan hasil seleksi berdasarkan SKD dan SKB"
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/27-bin.pdf#page=5",
      "ref": "Salinan PENG-01/PANSEL CPNS/XI/2026, hlm. 5–6",
      "note": "SKD CAT BKN. SKB tanpa CAT dan terpusat di Jakarta; waktu dan urutan pelaksanaan rinci menunggu pengumuman instansi.",
      "evidence": "Salinan pengumuman",
      "extraSource": "https://www.bin.go.id/BeritaInformasi/Publikasi_Siaran",
      "extraLabel": "Kanal resmi BIN",
      "nonCat": true,
      "location": "Jakarta (terpusat)"
    }
  },
  {
    "code": "KEMENIMIPAS",
    "name": "Kementerian Imigrasi dan Pemasyarakatan",
    "reference": "https://drive.google.com/file/d/12t35YOoG6XH3XYQEzCcwk2mQF8cfMFUH/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Pemeriksa Keimigrasian Pemula dan Pengaman Pemasyarakatan Pemula",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Kesamaptaan",
              30,
              "Menggugurkan"
            ],
            [
              "Kesehatan",
              10,
              "Menggugurkan"
            ],
            [
              "Wawancara",
              10,
              ""
            ]
          ]
        },
        {
          "name": "Pranata Komputer dan Widyaiswara",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Praktik kerja",
              30,
              ""
            ],
            [
              "Kesehatan",
              15,
              "Menggugurkan"
            ],
            [
              "Wawancara",
              5,
              ""
            ]
          ]
        },
        {
          "name": "Jabatan lainnya",
          "tests": [
            [
              "CAT BKN",
              70,
              ""
            ],
            [
              "Kesehatan",
              20,
              "Menggugurkan"
            ],
            [
              "Wawancara",
              10,
              ""
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/skb-cpns-2026",
      "ref": "Ringkasan SDM/SA.02.01/19/2026",
      "note": "Pilih kelompok sesuai jabatan. Bobot bersumber dari ringkasan pengumuman, cek dokumen asli.",
      "evidence": "Ringkasan sekunder",
      "partial": true
    }
  },
  {
    "code": "BPS",
    "name": "Badan Pusat Statistik",
    "reference": "https://drive.google.com/file/d/14regAIh_JtJoMI6lbYF9x1peIDBR2Xjj/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Semua jabatan",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/12-bps.pdf#page=8",
      "ref": "Salinan B-2/02000/KP.100/2026, hlm. 8",
      "note": "SKB menggunakan CAT BKN; bobot 60% nilai akhir. Tidak ada SKB tambahan yang tercantum.",
      "evidence": "Salinan pengumuman",
      "extraSource": "https://casn.bps.go.id/",
      "extraLabel": "Portal resmi BPS"
    }
  },
  {
    "code": "KEMENTAN",
    "name": "Kementerian Pertanian",
    "reference": "https://casn.pertanian.go.id/2026/pengumuman",
    "referenceKind": "Kanal resmi instansi",
    "detail": null,
    "pendingNote": "Pengumuman B-3728/KP.110/A2/11/2026 menyebut SKB 60% nilai akhir tetapi rincian metode/subtes belum ditemukan. Jadwal umum memuat CAT dan non-CAT; bukan bukti keduanya wajib untuk semua pelamar."
  },
  {
    "code": "BKKBN",
    "name": "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    "reference": "https://drive.google.com/file/d/1hm67q6gnnbyCvqh9aRfCsbkR6Mlaa5IH/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Semua jabatan",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://docshare.wps.com/id/document/announcement-2026-cpns-recruitment-selection-for-kemendukbanggabkkbn/812036/",
      "ref": "Salinan/ringkasan 7608/KP.02.02/B4/2026",
      "note": "SKB berbasis CAT; tidak ada tambahan dalam ringkasan yang ditemukan.",
      "evidence": "Ringkasan sekunder",
      "extraSource": "https://formasi-cpns.web.id/skb-cpns-2026",
      "extraLabel": "Indeks pembanding",
      "partial": true
    }
  },
  {
    "code": "KEMENLU",
    "name": "Kementerian Luar Negeri",
    "reference": "https://e-casn.kemlu.go.id/welcome/beranda",
    "referenceKind": "Kanal resmi instansi",
    "detail": {
      "groups": [
        {
          "name": "Diplomat, Penata Kanselerai, Pranata Informasi Diplomatik",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Kesehatan fisik dan psikis",
              null,
              "Menggugurkan"
            ],
            [
              "Bahasa asing",
              40,
              ""
            ],
            [
              "Esai dan wawancara substansi",
              10,
              ""
            ]
          ]
        },
        {
          "name": "Jabatan fungsional lain dan pelaksana",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Kesehatan fisik dan psikis",
              null,
              "Menggugurkan"
            ],
            [
              "Tes esai",
              40,
              ""
            ],
            [
              "Wawancara substansi",
              10,
              ""
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/20-kemlu.pdf#page=14",
      "ref": "Salinan PENGUMUMAN/00006/KP/11/2026/03, hlm. 14–15",
      "note": "",
      "evidence": "Salinan + ringkasan",
      "extraSource": "https://formasi-cpns.web.id/skb-cpns-2026",
      "extraLabel": "Ringkasan pembanding"
    }
  },
  {
    "code": "BGN",
    "name": "Badan Gizi Nasional",
    "reference": "https://drive.google.com/file/d/11q2D4oxk7PRBmkZ_2sVYPCwnVFqOBdoZ/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Semua jabatan",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/15-bgn.pdf#page=17",
      "ref": "Salinan 001/PANSELNAS.BGN/XI/2026, hlm. 17",
      "note": "SKB CAT; jumlah soal sesuai materi jabatan.",
      "evidence": "Salinan pengumuman"
    }
  },
  {
    "code": "KKP",
    "name": "Kementerian Kelautan dan Perikanan",
    "reference": "https://drive.google.com/file/d/1IkgH9eo6xpeKUQV4qL6zRn-VqRF61era/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Awak kapal negara (kepelautan)",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Potensi dan kepribadian",
              20,
              ""
            ],
            [
              "Pengamatan fisik dan kesamaptaan",
              30,
              ""
            ]
          ]
        },
        {
          "name": "Selain awak kapal — S-2, S-1, D-IV, profesi",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Potensi dan kepribadian",
              10,
              ""
            ],
            [
              "Situational Judgement Test (SJT)",
              20,
              ""
            ],
            [
              "Tes IQ",
              20,
              ""
            ]
          ]
        },
        {
          "name": "Selain awak kapal — D-III, SMA/SMK sederajat",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Potensi dan kepribadian",
              20,
              ""
            ],
            [
              "Situational Judgement Test (SJT)",
              30,
              ""
            ]
          ]
        }
      ],
      "source": "https://kartasn.com/skb/instansi/kkp",
      "ref": "Ringkasan B.1389/SJ/KP.310/XI/2026, hlm. 7–10",
      "note": "Ketentuan tes mengikuti kelompok jabatan dan jenjang; status gugur tidak disimpulkan jika tidak tercantum.",
      "evidence": "Ringkasan sekunder",
      "partial": true,
      "extraSource": "https://seleksi.barlve.com/cpns/dokumen/skb-2026/kkp.pdf",
      "extraLabel": "Salinan pengumuman"
    }
  },
  {
    "code": "KEMENHUT",
    "name": "Kementerian Kehutanan",
    "reference": "https://drive.google.com/file/d/1HczIZT-NCKrZjSqbRWPvWxV_3MacqIj8/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Polisi Kehutanan Ahli Pertama",
          "tests": [
            [
              "CAT BKN",
              60,
              ""
            ],
            [
              "Kesamaptaan",
              30,
              ""
            ],
            [
              "Sertifikat kompetensi",
              10,
              "Komponen nilai; bukan sesi tes"
            ],
            [
              "Tes kesehatan",
              null,
              "MS/TMS"
            ]
          ]
        },
        {
          "name": "Polisi Kehutanan Terampil / Pemula",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Kesamaptaan",
              40,
              ""
            ],
            [
              "Sertifikat kompetensi",
              10,
              "Komponen nilai; bukan sesi tes"
            ],
            [
              "Tes kesehatan",
              null,
              "MS/TMS"
            ]
          ]
        },
        {
          "name": "Manggala Agni Terampil / Pemula",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Kesamaptaan",
              40,
              ""
            ],
            [
              "Sertifikat kompetensi",
              10,
              "Komponen nilai; bukan sesi tes"
            ],
            [
              "Kesehatan / surat sehat",
              null,
              "Tabel mencantumkan MS/TMS; uraian mewajibkan surat sehat"
            ]
          ]
        },
        {
          "name": "Pengendali Ekosistem Hutan, Penyuluh Kehutanan, Pelatih/Perawat Satwa Liar",
          "tests": [
            [
              "CAT BKN",
              90,
              ""
            ],
            [
              "Sertifikat kompetensi",
              10,
              "Komponen nilai; bukan sesi tes"
            ]
          ]
        },
        {
          "name": "Jabatan di luar bidang kehutanan",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/01-kemenhut.pdf#page=17",
      "ref": "Salinan PG.2/MENHUT-SETJEN/ROSDM/PEG.02/11/2026, tabel bobot",
      "note": "Bobot sertifikat mengikuti tabel pengumuman; bagian persyaratan menyebut tambahan nilai. Cek penerapan pada jabatan yang dilamar.",
      "evidence": "Salinan + ringkasan",
      "extraSource": "https://formasi-cpns.web.id/formasi-cpns-2026/instansi/kemenhut",
      "extraLabel": "Ringkasan per kelompok"
    }
  },
  {
    "code": "KEMENHAM",
    "name": "Kementerian Hak Asasi Manusia",
    "reference": "https://drive.google.com/file/d/1N-h_UVsVqC07FbafbWo9OE6y2b18hSp2/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Seluruh kebutuhan jabatan",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Praktik kerja",
              40,
              ""
            ],
            [
              "Wawancara",
              10,
              ""
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/skb-cpns-2026",
      "ref": "Ringkasan SEK-1143.KP.02.01 Tahun 2026",
      "note": "",
      "evidence": "Ringkasan + salinan pengumuman",
      "extraSource": "https://formasi-cpns.web.id/static/pdf/skb-2026/12-kemenham.pdf#page=5",
      "extraLabel": "Salinan pengumuman, bagian VI"
    }
  },
  {
    "code": "MA",
    "name": "Mahkamah Agung RI",
    "reference": "https://drive.google.com/file/d/1viYReOP37yntNd3YTf4favKY-MEaTkNS/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Analis Perkara Peradilan / calon hakim",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Potensi akademik tertulis",
              25,
              ""
            ],
            [
              "Psikotes",
              15,
              ""
            ],
            [
              "Wawancara",
              10,
              "Calon hakim agama: wawancara dan baca kitab kuning"
            ]
          ]
        },
        {
          "name": "Pengadministrasi Perkantoran / Petugas Pengamanan Persidangan",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Kesamaptaan",
              30,
              "Menggugurkan"
            ],
            [
              "Psikotes",
              10,
              ""
            ],
            [
              "Wawancara",
              10,
              ""
            ]
          ]
        },
        {
          "name": "Jabatan lainnya",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Potensi akademik MA dan peradilan",
              40,
              ""
            ],
            [
              "Wawancara",
              10,
              ""
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/formasi-cpns-2026/instansi/ma",
      "ref": "Ringkasan 34/SEK/PENG.KP1.1.2/XI/2026",
      "note": "Perbedaan tes berdasarkan jabatan. Cek rincian pengumuman sebelum memilih kelompok.",
      "evidence": "Ringkasan + salinan pengumuman",
      "extraSource": "https://formasi-cpns.web.id/static/pdf/skb-2026/06-ma.pdf#page=13",
      "extraLabel": "Salinan pengumuman hlm. 13"
    }
  },
  {
    "code": "KEMENKOP",
    "name": "Kementerian Koperasi",
    "reference": "https://drive.google.com/file/d/1-7RY6I9a1Ho9M3oTsLL8X3dvGZRw8EVe/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Semua jabatan",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/formasi-cpns-2026/instansi/kemenkop",
      "ref": "Ringkasan 12/Pum/SM.KOP/2026",
      "note": "Pengumuman diringkas sebagai CAT saja; cek salinan dan pengumuman resmi.",
      "evidence": "Ringkasan sekunder",
      "extraSource": "https://seleksi.barlve.com/cpns/dokumen/skb-2026/kemenkop.pdf",
      "extraLabel": "Salinan pengumuman",
      "partial": true
    }
  },
  {
    "code": "POLRI",
    "name": "Kepolisian Negara",
    "reference": "https://portal.divhumas.polri.go.id/id/explore/peluang-berkarier-di-polri-750-formasi-cpns-2026-resmi-dibuka-b4936d31",
    "referenceKind": "Kanal resmi instansi",
    "detail": {
      "groups": [
        {
          "name": "Seluruh jabatan dalam pengumuman",
          "tests": [
            [
              "CAT BKN",
              70,
              ""
            ],
            [
              "Psikologi Polri",
              30,
              ""
            ],
            [
              "Pemeriksaan kesehatan",
              null,
              "MS/TMS; menggugurkan"
            ],
            [
              "Penelusuran mental kepribadian (PMK)",
              null,
              "MS/TMS; ambang nilai 60, menggugurkan"
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/22-polri.pdf#page=8",
      "ref": "Salinan PENG/33/XI/KEP/2026, hlm. 7–8",
      "note": "",
      "evidence": "Salinan pengumuman"
    }
  },
  {
    "code": "KEMENKUM",
    "name": "Kementerian Hukum",
    "reference": "https://drive.google.com/file/d/1ikrOgkUGxFQ8g1OgapVFe2x-2DxG2DJY/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Semua jabatan",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://casn.kemenkum.go.id/jadwal",
      "ref": "Portal resmi Kemenkum, alur seleksi 2026",
      "note": "Portal menyebut SKD CAT dan SKB CAT. Ringkasan pengumuman SEK.2-KP.02.01-326 juga tidak mencantumkan SKB tambahan.",
      "evidence": "Kanal resmi + ringkasan",
      "extraSource": "https://formasi-cpns.web.id/formasi-cpns-2026/instansi/kemenkum",
      "extraLabel": "Ringkasan pengumuman"
    }
  },
  {
    "code": "BPK",
    "name": "Badan Pemeriksa Keuangan",
    "reference": "https://drive.google.com/file/d/1AFbDktVfHgvn0sSLsN_vKYx6kq6aDARA/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Jabatan fungsional dan pelaksana",
          "tests": [
            [
              "CAT BKN (kemampuan umum dan khusus)",
              50,
              ""
            ],
            [
              "Psikologi lanjutan",
              25,
              "Gugur jika nilai < 51"
            ],
            [
              "Psikiatri",
              15,
              "Gugur jika nilai < 51"
            ],
            [
              "Wawancara pengguna",
              10,
              "Tidak menggugurkan tersendiri"
            ]
          ]
        }
      ],
      "source": "https://rekrutmencpns.id/dokumen/2026/bpk-pengumuman-cpns-2026.pdf#page=6",
      "ref": "Salinan 01/B/S.Peng/SETJEN/KPG.02.01/11/2026, hlm. 6",
      "note": "",
      "evidence": "Salinan pengumuman",
      "extraSource": "https://rekrutmen-asn.bpk.go.id/",
      "extraLabel": "Portal resmi BPK"
    }
  },
  {
    "code": "BPKP",
    "name": "Badan Pengawasan Keuangan dan Pembangunan",
    "reference": "https://drive.google.com/file/d/1DONfqPkAjARQTSPlxZIKBB7Mynud7FME/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Seluruh jabatan",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Psikotes",
              40,
              "Ambang minimal 61"
            ],
            [
              "Wawancara",
              10,
              ""
            ]
          ]
        }
      ],
      "source": "https://rekrutmencpns.id/dokumen/2026/bpkp-pengumuman-cpns-2026.pdf#page=4",
      "ref": "Salinan KP.00.01/PENG-2/SU/02/2026, hlm. 4",
      "note": "",
      "evidence": "Salinan pengumuman"
    }
  },
  {
    "code": "KEJAGUNG",
    "name": "Kejaksaan Republik Indonesia",
    "reference": "https://biropeg.kejaksaan.go.id/pengumuman/pelaksanaan-seleksi-pengadaan-cpns-kejaksaan-republik-indonesia-tahun-anggaran-2026",
    "referenceKind": "Kanal resmi instansi",
    "detail": {
      "groups": [
        {
          "name": "Sesuai jabatan dalam pengumuman",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Praktik kerja",
              40,
              "Materi sesuai jabatan"
            ],
            [
              "Wawancara",
              10,
              ""
            ],
            [
              "Tes kesehatan",
              null,
              "Menggugurkan (MS/TMS)"
            ]
          ],
          "note": "Contoh praktik: telaah perkara untuk Jaksa; simulasi insiden informasi untuk Sandiman; penanganan komputer/jaringan/data untuk Pranata Komputer; skenario kasus untuk tenaga kesehatan."
        }
      ],
      "source": "https://rekrutmen.kejaksaan.go.id/media/pengumuman/2026/PENG-1_2026_Pengadaan_CPNS_2026_signed.pdf#page=16",
      "ref": "Pengumuman Kejaksaan RI 2026, halaman 16–19",
      "evidence": "Kanal/pengumuman instansi"
    }
  },
  {
    "code": "KEMENKEU",
    "name": "Kementerian Keuangan",
    "reference": "https://rekrutmen.kemenkeu.go.id/pengumuman/fc64ddd7-7a0d-40a1-9f47-07e5f11396ef",
    "referenceKind": "Kanal resmi instansi",
    "detail": {
      "groups": [
        {
          "name": "Sesuai pengumuman instansi",
          "tests": [
            [
              "CAT BKN",
              50,
              "Tidak menggugurkan tersendiri"
            ],
            [
              "Psikotes",
              30,
              "Menggugurkan jika kriteria wajib tidak terpenuhi"
            ],
            [
              "Tes kesehatan dan kebugaran (TKK)",
              20,
              "Menggugurkan jika kriteria kesehatan tidak terpenuhi"
            ]
          ]
        }
      ],
      "source": "https://rekrutmen.kemenkeu.go.id/pengumuman/fc64ddd7-7a0d-40a1-9f47-07e5f11396ef",
      "ref": "PENG-1/PANREK/2026, bagian VII–VIII",
      "evidence": "Kanal/pengumuman instansi"
    }
  },
  {
    "code": "BSSN",
    "name": "Badan Siber dan Sandi Negara",
    "reference": "https://drive.google.com/file/d/1kFAmL25D7UrKqyJL-9sg73e5Mlbp37R4/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": {
      "groups": [
        {
          "name": "Seluruh jabatan",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Seleksi potensi",
              50,
              ""
            ],
            [
              "Seleksi kesehatan",
              null,
              "Menggugurkan"
            ],
            [
              "Penelitian personel (Litpers)",
              null,
              "Menggugurkan"
            ]
          ]
        }
      ],
      "source": "https://formasi-cpns.web.id/static/pdf/skb-2026/16-bssn.pdf#page=8",
      "ref": "Salinan PENG.102/BSSN/SU/KP.02.01/11/2026, hlm. 8",
      "note": "",
      "evidence": "Salinan pengumuman"
    }
  },
  {
    "code": "KEMDIKTI",
    "name": "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    "reference": "https://lldikti10.kemdiktisaintek.go.id/detail/seleksi-penerimaan-calon-pegawai-negeri-sipil-cpns-kementerian-pendidikan-tinggi-sains-dan-teknologi-tahun-anggaran-2026",
    "referenceKind": "Kanal resmi instansi",
    "detail": {
      "groups": [
        {
          "name": "Jabatan fungsional dosen",
          "tests": [
            [
              "CAT BKN",
              80,
              ""
            ],
            [
              "Wawancara",
              10,
              "Tidak menggugurkan tersendiri"
            ],
            [
              "Praktik mengajar (microteaching)",
              10,
              "Menggugurkan; ambang 12,5/25"
            ]
          ]
        },
        {
          "name": "JF guru SMA Unggul Garuda Baru",
          "tests": [
            [
              "CAT BKN",
              50,
              ""
            ],
            [
              "Psikotes",
              10,
              "Menggugurkan jika tidak direkomendasikan"
            ],
            [
              "Microteaching",
              30,
              "Menggugurkan; ambang 80/100"
            ],
            [
              "Wawancara",
              10,
              "Tidak menggugurkan tersendiri"
            ]
          ]
        },
        {
          "name": "Tenaga kependidikan, pelaksana dan kesehatan SMA Unggul Garuda Baru",
          "tests": [
            [
              "CAT BKN",
              80,
              ""
            ],
            [
              "Psikotes",
              10,
              "Menggugurkan sesuai kriteria"
            ],
            [
              "Wawancara",
              10,
              "Tidak menggugurkan tersendiri"
            ]
          ]
        },
        {
          "name": "Jabatan kampus dan kementerian selain dosen, di luar SMA Unggul Garuda Baru",
          "tests": [
            [
              "CAT BKN",
              100,
              "Tidak ada tes tambahan dalam pengumuman yang dirujuk."
            ]
          ]
        }
      ],
      "source": "https://osdm.kemdiktisaintek.go.id/pengadaan/uploads/jalur/PENGUMUMAN-SELEKSI-PENERIMAAN-CPNS-KEMDIKTISAINTEK-TA-2026-u-f63a099f0098.pdf#page=20",
      "ref": "4471/DST/A3/KP.01.00/2026, 3 Desember 2026",
      "note": "Kelompok CAT saja disimpulkan dari pengumuman yang menyebut tes tambahan khusus dosen dan SMA Unggul Garuda Baru. Cek jabatan dan unit penempatan.",
      "extraSource": "https://formasi-cpns.web.id/skb-cpns-2026",
      "extraLabel": "Ringkasan kelompok lainnya",
      "evidence": "Kanal/pengumuman instansi"
    }
  }
];

const sources={
 rule:'https://jdih.menpan.go.id/dokumen-hukum/peraturan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-republik-indonesia-nomor-18-2139',
 mechanism:'https://jdih.menpan.go.id/dokumen-hukum/keputusan-menteri-pendayagunaan-aparatur-negara-dan-reformasi-birokrasi-nomor-674-tahun-2026-tentang-2140',
 schedule:'https://cms2025.kemenag.go.id/storage/files/Lampiran%20I%20Pengumuman%20CPNS%20Tahun%20Anggaran%202026.pdf#page=1',
 schedule2:'https://pusatinformasi.ult.kemendikdasmen.go.id/hc/id/articles/65200677331609-Informasi-Umum-dan-Persyaratan-CPNS-Kemendikdasmen-2026',
 sscasn:'https://sscasn.bkn.go.id/'
};
const phases=[
 ['Persiapan dan pendaftaran','27 Nov–21 Des 2026','Daftar dan unggah dokumen di SSCASN. Tanggal mulai pendaftaran dapat berbeda menurut instansi.'],
 ['Seleksi administrasi','27 Nov 2026–4 Jan 2027','Verifikasi kualifikasi dan dokumen. Hasil administrasi direncanakan 5–8 Jan; sanggah 9–11 Jan; hasil pascasanggah 14–16 Jan 2027.'],
 ['SKD','2–21 Feb 2027','CAT BKN. Jadwal dan lokasi peserta diumumkan 27 Jan–1 Feb; hasil SKD 1–7 Mar 2027.'],
 ['SKB','30 Mar–12 Apr 2027','CAT dijadwalkan 30 Mar–6 Apr; non-CAT, bila ada, 3–12 Apr. Pemilihan titik lokasi CAT 18–20 Mar 2027.'],
 ['Kelulusan akhir','15–20 Apr 2027','Pengolahan integrasi SKD dan SKB. Masa sanggah hasil akhir 21–23 Apr; hasil pascasanggah 29 Apr–2 Mei.'],
 ['Pemberkasan dan NIP','3–22 Mei 2027','Pengisian DRH NIP 3–17 Mei dan usul penetapan NIP 8–22 Mei, mengikuti pengumuman instansi.']
];
const skd=[['TWK','Wawasan kebangsaan',30,150,65,'Nasionalisme, integritas dan pemahaman kebangsaan.'],['TIU','Intelegensia umum',35,175,80,'Kemampuan verbal, numerik, dan figural.'],['TKP','Karakteristik pribadi',45,225,166,'Pelayanan publik, jejaring, sosial kultural, TIK dan profesionalisme.']];
const thresholds=[['Umum','TWK ≥ 65; TIU ≥ 80; TKP ≥ 166'],['Cum laude / diaspora','Total ≥ 311; TIU ≥ 85'],['Disabilitas / putra-putri Papua','Total ≥ 286; TIU ≥ 60'],['Olahragawan berprestasi','Ambang mengikuti nilai terendah pelamar kebutuhan khusus tersebut.']];
const num=new Intl.NumberFormat('id-ID'),coll=new Intl.Collator('id-ID',{sensitivity:'base'});
const norm=x=>String(x??'').normalize('NFKC').toLocaleLowerCase('id-ID').trim();
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=String(txt);if(cls)n.className=cls;return n;};
function add(node,...children){node.append(...children.filter(Boolean));return node;}
function section(name,sub,...children){return add(el('section',null,'panel ai-panel sel-panel'),el('h3',name,'ai-title'),sub?el('p',sub,'ai-hint'):null,...children);}
function link(label,url){const n=el('a',label,'sel-source-link');n.href=url;n.target='_blank';n.rel='noopener noreferrer';return n;}
function sourceLinks(...xs){return add(el('div',null,'sel-sources'),...xs.map(([l,u])=>link(l,u)));}
function fold(label,...children){return add(el('details',null,'sel-fold'),el('summary',label),...children);}
function field(label,control){control.setAttribute('aria-label',label);return add(el('label',null,'ai-field'),el('span',label),control);}
function select(options){const n=el('select');for(const [v,t] of options){const o=el('option',t);o.value=v;n.append(o);}return n;}
function simpleTable(headers,rows,caption){const wrap=el('div',null,'ai-table-wrap sel-table');wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label',caption);const table=el('table',null,'ai-table'),h=el('thead'),tr=el('tr'),b=el('tbody');for(const label of headers){const th=el('th',label);th.scope='col';tr.append(th);}h.append(tr);for(const row of rows){const r=el('tr');row.forEach((v,i)=>{const td=el(i===0?'th':'td',v);if(i===0)td.scope='row';r.append(td);});b.append(r);}table.append(el('caption',caption,'sr-only'),h,b);wrap.append(table);return wrap;}
function timeline(){const list=el('ol',null,'sel-timeline');for(const [i,[name,date,desc]] of phases.entries()){const item=el('li');add(item,el('span',i+1,'sel-step'),add(el('div'),el('h4',name),el('p',date,'sel-date'),el('p',desc,'sel-text')));list.append(item);}return list;}
// Classify the announced SKB components, not the national schedule.
const typeNames={cat:'SKB CAT saja',mixed:'SKB CAT + tambahan',noncat:'SKB tanpa CAT',varies:'Bervariasi menurut jabatan',unknown:'Metode SKB belum diketahui'};
function groupType(g){
 if(!g?.tests?.length)return 'unknown';
 const hasCAT=g.tests.some(([name])=>/\bCAT\b/i.test(name)&&!/\bnon[- ]?CAT\b/i.test(name));
 if(!hasCAT)return 'noncat';
 return g.tests.length===1&&g.tests[0][1]===100?'cat':'mixed';
}
function agencyType(a){
 if(!a.detail?.groups?.length)return 'unknown';
 const types=new Set(a.detail.groups.map(groupType));
 // Different component sets are also meaningful even when both are CAT + additional.
 return a.detail.groups.length>1?'varies':[...types][0];
}
function eligibleAgencies(rows,scope='filtered',kind='all'){
 const matching=new Set((rows??[]).map(r=>norm(r.instansi)));
 return agencies.filter(a=>(scope==='all'||matching.has(norm(a.name)))&&(kind==='all'||agencyType(a)===kind)).sort((a,b)=>coll.compare(a.name,b.name));
}
const sourceStatus=d=>d?(d.partial?'Rangkuman sekunder / belum diverifikasi penuh':d.evidence||'Pengumuman instansi'):'Rincian belum ditemukan';
let selectedAgency='',selectedScope='filtered',selectedKind='all';
function agencyDirectory(ctx){
 const scoped=eligibleAgencies(ctx.rows),single=scoped.length===1,scope=select([['filtered','Dalam filter utama'],['all','Semua instansi (23)']]),kind=select([['all','Semua jenis SKB'],...Object.entries(typeNames)]),chosen=select([]),groupChoice=select([]),groupField=field('Kelompok jabatan',groupChoice),detail=el('div',null,'sel-agency-detail'),count=el('p',null,'ai-hint'),compareBody=el('div',null,'sel-compare-body');
 const result=el('div',null,'sel-agency-summary');count.setAttribute('role','status');
 scope.value=single?'filtered':selectedScope;kind.value=single?'all':selectedKind;
 groupField.hidden=true;
 const compare=fold('Bandingkan metode tes antarinstansi',compareBody);
 function populateGroups(a){
  const groups=a?.detail?.groups??[];
  groupChoice.replaceChildren();
  if(groups.length>1){const opt=el('option','Semua kelompok — bandingkan');opt.value='all';groupChoice.append(opt);}
  for(const [i,g] of groups.entries()){const opt=el('option',g.name);opt.value=String(i);groupChoice.append(opt);}
  groupChoice.value=groups.length>1?'all':'0';
  groupField.hidden=groups.length<=1;groupChoice.disabled=groups.length<=1;
 }
 function path(a,groups){
  const d=a.detail,types=new Set(groups.map(groupType)),type=groups.length>1?'varies':groups.length?groupType(groups[0]):'unknown';
  const p=el('ol',null,'sel-path');
  const stages=[
   ['Administrasi','Verifikasi dokumen dan persyaratan; hanya peserta yang lulus dapat lanjut.'],
   ['SKD · CAT BKN','TWK, TIU dan TKP; bobot 40% dari nilai akhir. Penggunaan nilai 2024 mengikuti syarat resmi.'],
   ['SKB · '+(type==='varies'?'sesuai jabatan':type==='cat'?'CAT BKN saja':type==='mixed'?'CAT + komponen tambahan':type==='noncat'?'tanpa CAT':'metode belum diketahui'),type==='unknown'?'Bobot SKB 60% pada skema nasional; metode khusus belum terkonfirmasi.':(d?.location?'Lokasi: '+d.location+'. ':'')+'Bobot SKB 60% dari nilai akhir. Lihat komponen dan ketentuan gugur di bawah.'],
   ['Hasil akhir & NIP','Integrasi SKD/SKB, hasil seleksi, sanggah dan pemberkasan sesuai pengumuman.']
  ];
  for(const [i,[title,desc]] of stages.entries()){const li=el('li',null,i===2?'sel-path-focus':'');li.append(el('span',i+1,'sel-step'),add(el('div'),el('strong',title),el('p',desc,'sel-text')));p.append(li);}
  return p;
 }
 function groupCard(g,d){
  const box=el('section',null,'sel-test-group'),type=groupType(g),table=simpleTable(['Komponen SKB / penilaian','Bobot SKB','Ketentuan'],g.tests.map(([test,w,n])=>[test,w==null?'—':w+'%',n||'Lihat ketentuan sumber']),g.name+' — komponen SKB');
  box.append(el('h5',g.name),el('p',typeNames[type],'sel-type-label'),table);
  if(g.note)box.append(el('p',g.note,'ai-hint'));
  return box;
 }
 function renderDetail(){
  detail.replaceChildren();
  const a=agencies.find(x=>x.code===chosen.value);
  if(!a){detail.append(el('p','Tidak ada instansi yang cocok. Ubah jenis SKB atau cakupan instansi.','ai-note'));return;}
  const d=a.detail,groups=d?.groups??[],visible=groupChoice.value==='all'||groups.length<=1?groups:groups.filter((g,i)=>String(i)===groupChoice.value),type=visible.length>1?'varies':visible.length?groupType(visible[0]):'unknown';
  const head=el('div',null,'sel-agency-head');head.append(el('h4',a.name,'sel-agency-name'),el('span',typeNames[type],'sel-type-label'),el('p','Sumber: '+sourceStatus(d),'sel-state'));detail.append(head,path(a,visible));
  if(d){
   if(d.note)detail.append(el('p',d.note,'ai-note'));
   detail.append(el('h4','Komponen SKB sesuai pengumuman','sel-section-heading'),el('p','Bobot adalah porsi dalam SKB. Daftar komponen bukan urutan atau jadwal sesi; tanda — berarti tidak ada angka bobot yang dirangkum, bukan berarti nilainya nol.','ai-hint'));
   if(groups.length>1)detail.append(el('p','Pilih kelompok berdasarkan jabatan, jenjang, dan unit penempatan yang benar. Pilihan ini tidak mengubah filter formasi utama.','ai-hint'));
   visible.forEach(g=>detail.append(groupCard(g,d)));
   detail.append(sourceLinks([d.ref,d.source],...(d.extraSource?[[d.extraLabel||'Sumber pembanding',d.extraSource]]:[])));
  }else detail.append(el('p',a.pendingNote||'Metode SKB dan tes tambahan belum diketahui dari sumber yang tersedia. Jangan menganggap tidak ada tes tambahan.','ai-note'));
  detail.append(sourceLinks([a.referenceKind==='PDF Drive'?'Arsip dokumen instansi (Drive)':'Rujukan instansi',a.reference],['SSCASN resmi',sources.sscasn]));
 }
 function renderComparison(items){
  compareBody.replaceChildren();
  if(!items.length){compareBody.append(el('p','Tidak ada instansi dalam cakupan ini.','ai-hint'));return;}
  const wrap=el('div',null,'ai-table-wrap sel-table');wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Perbandingan metode SKB');
  const t=el('table',null,'ai-table'),thead=el('thead'),tr=el('tr'),tbody=el('tbody');
  for(const l of ['Instansi','Jenis SKB','Cakupan sumber']){const th=el('th',l);th.scope='col';tr.append(th);}thead.append(tr);
  for(const a of items){const row=el('tr'),th=el('th'),b=el('button',a.name,'ai-link');th.scope='row';b.type='button';b.onclick=()=>{chosen.value=a.code;selectedAgency=a.code;populateGroups(a);renderDetail();chosen.focus();};th.append(b);row.append(th,el('td',typeNames[agencyType(a)]),el('td',sourceStatus(a.detail)));tbody.append(row);}
  t.append(el('caption','Metode SKB pada instansi dalam cakupan','sr-only'),thead,tbody);wrap.append(t);compareBody.append(wrap);
 }
 function update(){
  const items=eligibleAgencies(ctx.rows,scope.value,kind.value),prior=chosen.value||selectedAgency;
  chosen.replaceChildren(...items.map(a=>{const o=el('option',a.name);o.value=a.code;return o;}));
  if(items.some(a=>a.code===prior))chosen.value=prior;else if(items.length)chosen.value=(items.find(a=>a.code===scoped[0]?.code)||items.find(a=>a.detail&&!a.detail.partial)||items[0]).code;
  chosen.disabled=!items.length;
  const found=items.filter(a=>a.detail).length,partial=items.filter(a=>a.detail?.partial).length;
  count.textContent=num.format(items.length)+' instansi · '+found+' dengan rincian ('+partial+' rangkuman sekunder) · '+(items.length-found)+' belum diketahui';
  populateGroups(items.find(a=>a.code===chosen.value));renderComparison(items);renderDetail();
 }
 chosen.addEventListener('change',()=>{selectedAgency=chosen.value;populateGroups(agencies.find(a=>a.code===chosen.value));renderDetail();});
 scope.addEventListener('change',()=>{selectedScope=scope.value;selectedKind='all';kind.value='all';update();});
 kind.addEventListener('change',()=>{selectedKind=kind.value;update();});
 groupChoice.addEventListener('change',renderDetail);
 const controls=add(el('div',null,'ai-controls sel-picker'),field('Cakupan instansi',scope),field('Jenis SKB',kind),field('Pilih instansi',chosen),groupField);
 result.append(controls,count,detail,compare);update();return result;
}

function render(ctx){
 const view=el('div',null,'ai-stack sel-view'),skdCards=el('div',null,'sel-skd-grid');
 for(const [short,name,n,max,pg,desc] of skd){skdCards.append(add(el('div',null,'sel-skd-card'),el('h4',short),el('p',name,'sel-text'),el('strong',n+' soal · '+max+' poin'),el('p','Ambang umum: '+pg,'sel-date'),el('p',desc,'ai-hint')));}
 const weights=add(el('div',null,'sel-weights'),el('div','SKD 40%','sel-weight-skd'),el('div','SKB 60%','sel-weight-skb'));weights.setAttribute('aria-label','Bobot akhir SKD 40 persen dan SKB 60 persen');
 view.append(section('Alur seleksi CPNS 2026','Pilih instansi untuk melihat alur tes khusus. Jika filter utama hanya mencakup satu instansi, alurnya langsung ditampilkan. Tahap nasional tidak berarti semua instansi mengikuti jenis SKB yang sama.',agencyDirectory(ctx)),
 section('Jadwal nasional (rujukan)','Jadwal rencana bersama; tanggal, lokasi dan metode tes yang berlaku mengikuti pengumuman instansi dan kartu peserta.',fold('Lihat jadwal nasional lengkap',timeline(),sourceLinks(['Rujukan jadwal Kemenag',sources.schedule],['Jadwal Kemendikdasmen',sources.schedule2],['Portal SSCASN',sources.sscasn]))),
 section('SKD · Seleksi Kompetensi Dasar','110 soal, 100 menit, nilai maksimal 550. Durasi 130 menit untuk pelamar disabilitas sensorik netra pada kebutuhan khusus disabilitas.',skdCards,el('p','TWK dan TIU: benar 5, salah/kosong 0. TKP: pilihan bernilai 1–5, kosong 0.','sel-text'),fold('Ambang batas kebutuhan khusus & penggunaan nilai 2024',simpleTable(['Jenis kebutuhan','Ambang batas 2026'],thresholds,'Ambang batas SKD 2026'),el('p','Nilai SKD 2024 dapat digunakan dengan syarat NIK dan jenjang sama, memenuhi ambang 2026 serta lulus administrasi. Jika memilih tes 2026, nilai baru yang berlaku.','ai-hint')),el('p','Lolos ambang bukan jaminan lanjut SKB. Peserta SKB ditentukan menurut peringkat terbaik, pada umumnya paling banyak tiga kali kebutuhan jabatan, dengan ketentuan seri nilai sesuai aturan.','ai-note'),sourceLinks(['Kepmen PANRB 674/2026',sources.mechanism])),
 section('SKB · Seleksi Kompetensi Bidang','Pedoman nasional untuk SKB yang memakai CAT. Tidak semua instansi memakai CAT pada SKB. Materi mengikuti jabatan; CAT biasanya 90 menit; 120 menit untuk pelamar disabilitas sensorik netra pada kebutuhan khusus disabilitas. Terdapat 80 soal untuk materi dominan hitungan atau 100 soal lainnya; benar 5, salah/kosong 0.',weights,el('p','Bobot integrasi hasil akhir: SKD 40% dan SKB 60%. Bobot subtes dalam SKB bukan bobot langsung nilai akhir.','sel-text'),fold('Ketentuan tes tambahan',el('p','Instansi pusat dapat menambah maksimal tiga jenis tes dengan persetujuan Menteri. Total bobot tambahan maksimal 50% dari SKB; wawancara maksimal 10%. Tes tambahan dapat berupa psikotes, bahasa asing, kesehatan jiwa, kebugaran, praktik kerja atau jenis lain sesuai jabatan. Instansi daerah memiliki aturan tambahan tersendiri. Instansi dengan ketentuan khusus dapat menerapkan mekanisme berbeda, misalnya SKB tanpa CAT pada BIN. Lihat pengumuman masing-masing.','sel-text')),sourceLinks(['Permen PANRB 18/2026, Pasal 29–33 dan 40',sources.rule],['Kepmen PANRB 674/2026',sources.mechanism])),

 section('Sumber dan cakupan','Diperiksa 10 Desember 2026 berdasarkan pengumuman, kanal instansi, dan beberapa salinan/indeks publik yang merujuk pengumuman. Rincian parsial bukan verifikasi lengkap. Aturan nasional berlaku terpisah dari filter formasi.',sourceLinks(['Permen PANRB 18/2026',sources.rule],['Kepmen PANRB 674/2026',sources.mechanism],['SSCASN',sources.sscasn])));
 return view;
}
const api={render,agencies,phases,skd,thresholds,sources,groupType,agencyType,eligibleAgencies,typeNames};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.FormasiSelection=api;
})(typeof globalThis!=='undefined'?globalThis:this);
