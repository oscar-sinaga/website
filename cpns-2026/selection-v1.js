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
              null,
              ""
            ],
            [
              "Praktik dan sikap kerja berwawasan moderasi beragama",
              null,
              ""
            ],
            [
              "Wawancara moderasi beragama",
              null,
              ""
            ]
          ]
        }
      ],
      "source": "https://lampung.kemenag.go.id/berita/kemenag-buka-seleksi-5840-formasi-cpns-dosen-ptkn-pendaftaran-sampai-21-desember-2026",
      "ref": "Kemenag, informasi resmi seleksi 2026",
      "note": "Bobot per subtes dan kriteria gugur belum dirangkum; lihat pengumuman lengkap."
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
              "SKB sesuai ketentuan Panselnas",
              null,
              ""
            ]
          ]
        }
      ],
      "source": "https://pusatinformasi.ult.kemendikdasmen.go.id/hc/id/articles/65201669652249-Proses-Seleksi-CPNS-Kemendikdasmen-2026",
      "ref": "ULT Kemendikdasmen, 9 Desember 2026"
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
      "ref": "Pengumuman pengadaan CPNS 2026, halaman 8"
    }
  },
  {
    "code": "BIN",
    "name": "Badan Intelijen Negara",
    "reference": "https://drive.google.com/file/d/1cLXQ5BXKmkObcw6d9I29ibv4wknbG_hw/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "KEMENIMIPAS",
    "name": "Kementerian Imigrasi dan Pemasyarakatan",
    "reference": "https://drive.google.com/file/d/12t35YOoG6XH3XYQEzCcwk2mQF8cfMFUH/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "BPS",
    "name": "Badan Pusat Statistik",
    "reference": "https://drive.google.com/file/d/14regAIh_JtJoMI6lbYF9x1peIDBR2Xjj/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "KEMENTAN",
    "name": "Kementerian Pertanian",
    "reference": "https://casn.pertanian.go.id/2026/formasi?jalur=CPNS",
    "referenceKind": "Kanal resmi instansi",
    "detail": null
  },
  {
    "code": "BKKBN",
    "name": "Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional",
    "reference": "https://drive.google.com/file/d/1hm67q6gnnbyCvqh9aRfCsbkR6Mlaa5IH/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "KEMENLU",
    "name": "Kementerian Luar Negeri",
    "reference": "https://e-casn.kemlu.go.id/welcome/beranda",
    "referenceKind": "Kanal resmi instansi",
    "detail": {
      "partial": true,
      "groups": [
        {
          "name": "Komponen yang terkonfirmasi dalam salinan pengumuman",
          "tests": [
            [
              "Tes substansi jabatan (CAT BKN)",
              50,
              ""
            ],
            [
              "Pemeriksaan kesehatan fisik dan psikis",
              null,
              "Menggugurkan jika tidak memenuhi standar"
            ]
          ],
          "note": "Komponen lain dan bobotnya belum dirangkum."
        }
      ],
      "source": "https://rekrutmencpns.id/dokumen/2026/kemlu-pengumuman-cpns-2026.pdf#page=15",
      "ref": "Salinan pengumuman Kemenlu, halaman 15",
      "note": "Rangkuman sebagian; cek pengumuman resmi Kemenlu."
    }
  },
  {
    "code": "BGN",
    "name": "Badan Gizi Nasional",
    "reference": "https://drive.google.com/file/d/11q2D4oxk7PRBmkZ_2sVYPCwnVFqOBdoZ/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "KKP",
    "name": "Kementerian Kelautan dan Perikanan",
    "reference": "https://drive.google.com/file/d/1IkgH9eo6xpeKUQV4qL6zRn-VqRF61era/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "KEMENHUT",
    "name": "Kementerian Kehutanan",
    "reference": "https://drive.google.com/file/d/1HczIZT-NCKrZjSqbRWPvWxV_3MacqIj8/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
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
              "Tes praktik kerja",
              40,
              "Komponen nilai SKB"
            ]
          ],
          "note": "Jenis dan bobot komponen SKB lain perlu diperiksa pada pengumuman; tidak disimpulkan dari FAQ saja."
        }
      ],
      "source": "https://www.kemenham.go.id/faq-cpns-2026",
      "ref": "FAQ resmi CPNS Kementerian HAM 2026",
      "note": "Rangkuman parsial: FAQ mengonfirmasi praktik kerja, bukan seluruh susunan SKB.",
      "partial": true
    }
  },
  {
    "code": "MA",
    "name": "Mahkamah Agung RI",
    "reference": "https://drive.google.com/file/d/1viYReOP37yntNd3YTf4favKY-MEaTkNS/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "KEMENKOP",
    "name": "Kementerian Koperasi",
    "reference": "https://drive.google.com/file/d/1-7RY6I9a1Ho9M3oTsLL8X3dvGZRw8EVe/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
  },
  {
    "code": "POLRI",
    "name": "Kepolisian Negara",
    "reference": "https://portal.divhumas.polri.go.id/id/explore/peluang-berkarier-di-polri-750-formasi-cpns-2026-resmi-dibuka-b4936d31",
    "referenceKind": "Kanal resmi instansi",
    "detail": null
  },
  {
    "code": "KEMENKUM",
    "name": "Kementerian Hukum",
    "reference": "https://drive.google.com/file/d/1ikrOgkUGxFQ8g1OgapVFe2x-2DxG2DJY/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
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
              "CAT (kemampuan umum dan khusus)",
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
      "source": "https://formasi-cpns.web.id/formasi-cpns-2026/instansi/bpk",
      "ref": "Indeks publik yang merujuk pengumuman BPK 01/B/S.Peng/SETJEN/KPG.02.01/11/2026",
      "partial": true,
      "note": "Bobot dan ketentuan dirangkum dari rujukan pengumuman yang tersedia pada indeks publik; konfirmasi kembali ke dokumen resmi BPK."
    }
  },
  {
    "code": "BPKP",
    "name": "Badan Pengawasan Keuangan dan Pembangunan",
    "reference": "https://drive.google.com/file/d/1DONfqPkAjARQTSPlxZIKBB7Mynud7FME/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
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
      "ref": "Pengumuman Kejaksaan RI 2026, halaman 16–19"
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
      "ref": "PENG-1/PANREK/2026, bagian VII–VIII"
    }
  },
  {
    "code": "BSSN",
    "name": "Badan Siber dan Sandi Negara",
    "reference": "https://drive.google.com/file/d/1kFAmL25D7UrKqyJL-9sg73e5Mlbp37R4/view?usp=drivesdk",
    "referenceKind": "PDF Drive",
    "detail": null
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
        }
      ],
      "source": "https://osdm.kemdiktisaintek.go.id/pengadaan/uploads/jalur/PENGUMUMAN-SELEKSI-PENERIMAAN-CPNS-KEMDIKTISAINTEK-TA-2026-u-f63a099f0098.pdf#page=20",
      "ref": "4471/DST/A3/KP.01.00/2026, 3 Desember 2026",
      "note": "Ringkasan untuk kelompok jabatan yang disebutkan. Bobot dan syarat jabatan lain perlu dirujuk ke pengumuman lengkap."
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
function agencyDirectory(ctx){
 const matching=new Set((ctx.rows??[]).map(r=>norm(r.instansi))),scope=select([['filtered','Dalam filter utama'],['all','Semua instansi (23)']]),chosen=select([]),detail=el('div',null,'sel-agency-detail'),count=el('p',null,'ai-hint');
 count.setAttribute('role','status');const result=el('div',null,'sel-agency-summary');
 function renderDetail(){detail.replaceChildren();const agency=agencies.find(a=>a.code===chosen.value);if(!agency){detail.append(el('p','Tidak ada instansi yang cocok. Ubah cakupan atau filter utama.','ai-note'));return;}
 const d=agency.detail;detail.append(el('h4',agency.name,'sel-agency-name'),el('p',d?(d.partial?'Rincian parsial — cek dokumen resmi':'Rincian tes ditemukan pada sumber 2026'):'Rincian SKB tambahan belum diverifikasi','sel-state'));
 if(d){if(d.note)detail.append(el('p',d.note,'ai-hint'));for(const g of d.groups){const box=el('section',null,'sel-test-group');box.append(el('h5',g.name),simpleTable(['Komponen SKB','Bobot SKB','Ketentuan'],g.tests.map(([test,w,n])=>[test,w==null?'—':w+'%',n||'Lihat ketentuan sumber']),g.name+' — komponen SKB'));if(g.note)box.append(el('p',g.note,'ai-hint'));detail.append(box);}detail.append(sourceLinks([d.ref,d.source]));}
 else detail.append(el('p','Belum diketahui dari ringkasan ini apakah instansi hanya memakai CAT atau juga tes tambahan. Periksa pengumuman 2026; jangan menganggap tidak ada tes tambahan.','ai-note'));
 detail.append(sourceLinks([agency.referenceKind==='PDF Drive'?'Arsip dokumen instansi (Drive)':'Rujukan instansi',agency.reference],['SSCASN resmi',sources.sscasn]));
 }
 function update(){const prior=chosen.value,items=agencies.filter(a=>scope.value==='all'||matching.has(norm(a.name))).sort((a,b)=>coll.compare(a.name,b.name));chosen.replaceChildren(...items.map(a=>{const o=el('option',a.name);o.value=a.code;return o;}));if(items.some(a=>a.code===prior))chosen.value=prior;else if(items.length)chosen.value=(items.find(a=>a.detail&&!a.detail.partial)||items.find(a=>a.detail)||items[0]).code;chosen.disabled=!items.length;const verified=items.filter(a=>a.detail).length;count.textContent=num.format(items.length)+' instansi dalam cakupan · '+verified+' dengan rincian ditemukan (termasuk parsial) · '+(items.length-verified)+' belum diverifikasi';renderDetail();}
 chosen.addEventListener('change',renderDetail);scope.addEventListener('change',update);
 result.append(add(el('div',null,'ai-controls'),field('Cakupan instansi',scope),field('Pilih instansi',chosen)),count,detail);update();return result;
}
function render(ctx){
 const view=el('div',null,'ai-stack sel-view'),skdCards=el('div',null,'sel-skd-grid');
 for(const [short,name,n,max,pg,desc] of skd){skdCards.append(add(el('div',null,'sel-skd-card'),el('h4',short),el('p',name,'sel-text'),el('strong',n+' soal · '+max+' poin'),el('p','Ambang umum: '+pg,'sel-date'),el('p',desc,'ai-hint')));}
 const weights=add(el('div',null,'sel-weights'),el('div','SKD 40%','sel-weight-skd'),el('div','SKB 60%','sel-weight-skb'));weights.setAttribute('aria-label','Bobot akhir SKD 40 persen dan SKB 60 persen');
 view.append(section('Alur seleksi CPNS 2026','Jadwal rencana nasional berdasarkan pengumuman instansi. Jadwal pribadi dan perubahan resmi tetap mengikuti SSCASN.',timeline(),sourceLinks(['Rujukan jadwal Kemenag',sources.schedule],['Jadwal Kemendikdasmen',sources.schedule2],['Portal SSCASN',sources.sscasn])),
 section('SKD · Seleksi Kompetensi Dasar','110 soal, 100 menit, nilai maksimal 550. Durasi 130 menit untuk pelamar disabilitas sensorik netra pada kebutuhan khusus disabilitas.',skdCards,el('p','TWK dan TIU: benar 5, salah/kosong 0. TKP: pilihan bernilai 1–5, kosong 0.','sel-text'),fold('Ambang batas kebutuhan khusus & penggunaan nilai 2024',simpleTable(['Jenis kebutuhan','Ambang batas 2026'],thresholds,'Ambang batas SKD 2026'),el('p','Nilai SKD 2024 dapat digunakan dengan syarat NIK dan jenjang sama, memenuhi ambang 2026 serta lulus administrasi. Jika memilih tes 2026, nilai baru yang berlaku.','ai-hint')),el('p','Lolos ambang bukan jaminan lanjut SKB. Peserta SKB ditentukan menurut peringkat terbaik, pada umumnya paling banyak tiga kali kebutuhan jabatan, dengan ketentuan seri nilai sesuai aturan.','ai-note'),sourceLinks(['Kepmen PANRB 674/2026',sources.mechanism])),
 section('SKB · Seleksi Kompetensi Bidang','Materi mengikuti jabatan yang dilamar. CAT biasanya 90 menit; 120 menit untuk pelamar disabilitas sensorik netra pada kebutuhan khusus disabilitas. Terdapat 80 soal untuk materi dominan hitungan atau 100 soal lainnya; benar 5, salah/kosong 0.',weights,el('p','Bobot integrasi hasil akhir: SKD 40% dan SKB 60%. Bobot subtes dalam SKB bukan bobot langsung nilai akhir.','sel-text'),fold('Ketentuan tes tambahan',el('p','Instansi pusat dapat menambah maksimal tiga jenis tes dengan persetujuan Menteri. Total bobot tambahan maksimal 50% dari SKB; wawancara maksimal 10%. Tes tambahan dapat berupa psikotes, bahasa asing, kesehatan jiwa, kebugaran, praktik kerja atau jenis lain sesuai jabatan. Instansi daerah memiliki aturan tambahan tersendiri.','sel-text')),sourceLinks(['Permen PANRB 18/2026, Pasal 29–33 dan 40',sources.rule],['Kepmen PANRB 674/2026',sources.mechanism])),
 section('Rincian tes per instansi','Pilih instansi untuk melihat ringkasan SKB tambahan dan tautan bukti. Bobot yang kosong berarti belum dirangkum, bukan nol. Ringkasan tidak menggantikan pengumuman dan tidak menetapkan kelulusan.',agencyDirectory(ctx)),
 section('Sumber dan cakupan','Diperiksa 10 Desember 2026 berdasarkan pengumuman, kanal instansi, dan beberapa salinan/indeks publik yang merujuk pengumuman. Rincian parsial bukan verifikasi lengkap. Aturan nasional berlaku terpisah dari filter formasi.',sourceLinks(['Permen PANRB 18/2026',sources.rule],['Kepmen PANRB 674/2026',sources.mechanism],['SSCASN',sources.sscasn])));
 return view;
}
const api={render,agencies,phases,skd,thresholds,sources};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.FormasiSelection=api;
})(typeof globalThis!=='undefined'?globalThis:this);
