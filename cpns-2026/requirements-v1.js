/* Formasi requirements and competencies — computed from the original per-vacancy detail references. */
(function(root){
'use strict';
const C=root.CPNS,A=()=>root.FormasiIntelligence,UX=()=>root.FormasiUX;
const nf=new Intl.NumberFormat('id-ID'),df=new Intl.NumberFormat('id-ID',{maximumFractionDigits:1}),num=x=>x==null?'—':nf.format(x),pct=(n,d)=>d>0?df.format(n/d*100)+'%':'—';
const count=(rows,m)=>m==='quota'?rows.reduce((s,r)=>s+(Number.isInteger(r.kuota)?r.kuota:0),0):rows.length;
const uniq=a=>[...new Set(a)],plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/gi,' ').replace(/&amp;/gi,'&').replace(/\s+/g,' ').trim();
const mandatory=q=>q&&typeof q==='object'&&(q.mandatory===1||q.mandatory==='1'||q.mandatory===true);
function checksum(rows){let h=2166136261;for(const r of rows)for(const ch of r.id+'|')h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h;}
function unpack(index,rows,manifest,dict){if(index.schema!==1||index.stamp!==manifest.downloaded_at||index.catalog_sha256!==manifest.catalog_sha256||index.rows!==rows.length||index.requirement_count!==dict.length||index.id_checksum!==checksum(rows)||!Array.isArray(index.sets)||!Array.isArray(index.runs))throw Error('Indeks rincian tidak cocok dengan snapshot aktif');const map=new Map();let i=0;for(const [k,n] of index.runs){if(!Number.isInteger(k)||k<0||k>=index.sets.length||!Number.isInteger(n)||n<1||i+n>rows.length)throw Error('Indeks rincian tidak valid');const x=index.sets[k];if(!Array.isArray(x)||!Array.isArray(x[0])||x[0].some(j=>!Number.isInteger(j)||j<0||j>=dict.length)||!Array.isArray(x[2]))throw Error('Referensi indeks tidak valid');for(let j=0;j<n;j++,i++)map.set(rows[i].id,x);}if(i!==rows.length)throw Error('Cakupan indeks tidak lengkap');return {dict,map,indexed:true};}
const patterns=[
 ['Ijazah, transkrip & akreditasi',/\b(ijazah|transkrip|rapor|akreditasi|penyetaraan|nilai akademik|pddikti|ban.pt)\b/i],
 ['Identitas & foto',/\b(ktp|kartu tanda penduduk|pas foto|pasfoto|swafoto|kartu keluarga|identitas|paspor|akta kelahiran)\b/i],
 ['Surat lamaran & pernyataan',/\b(surat lamaran|surat pernyataan|pernyataan|kesediaan penempatan|surat persetujuan)\b/i],
 ['STR & izin profesi',/\b(str|surat tanda regi(?:s|st)trasi|surat izin praktik|sip|registrasi profesi)\b/i],
 ['Bahasa asing',/\b(toefl|ielts|toeic|pte|bahasa inggris|bahasa asing|bahasa prancis|bahasa spanyol|bahasa arab|bahasa mandarin)\b/i],
 ['Sertifikat & keterampilan bidang',/\b(sertifikat kompetensi|sertifikat keterampilan|sertifikat keahlian|sertifikasi|bst|atkapin|ankapin|bela diri|sertifikat pendidik)\b/i],
 ['Kesehatan & kondisi fisik',/\b(kesehatan|surat keterangan sehat|buta warna|tinggi badan|berat badan|bmi|keterangan dokter|bebas narkoba|kesamaptaan)\b/i],
 ['Kebutuhan khusus',/\b(cum laude|lulusan terbaik|disabilitas|papua|kepala suku|derajat kedisabilitasan)\b/i],
 ['Pengalaman & portofolio',/\b(pengalaman|portofolio|riwayat hidup|drh|curriculum vitae|pengalaman kerja)\b/i],
 ['Catatan kepolisian',/\b(skck|catatan kepolisian)\b/i],
 ['Status perkawinan',/\b(belum menikah|belum pernah menikah|tidak pernah menikah)\b/i]
];
function tags(text){const out=patterns.filter(x=>x[1].test(text)).map(x=>x[0]);return out.length?out:['Lainnya / belum terklasifikasi'];}
function summarize(rows,dataset,metric,onlyMandatory){
 const dict=dataset.dict,available=[],missing=[],withReq=[],withDesc=[],emptyReq=[],references=new Map(),topics=new Map(),themes=new Map(),docCounts=new Map(),mandatoryCounts=new Map(),special=new Map(),disability=new Map();let rel=0,allRel=0,requiredRel=0;
 const meta=dict.map(q=>({name:plain(typeof q==='string'?q:q.nama),mandatory:mandatory(q),category:typeof q==='object'?q.jenis_formasi_nama||'Tidak dibatasi pada field kategori':'Tidak tercantum',scope:typeof q==='object'?[q.jabatan_id?'Jabatan':null,q.lokasi_formasi_id?'Lokasi':null].filter(Boolean).join(' & ')||'Tidak dibatasi pada field jabatan/lokasi':'Tidak tercantum'}));
 const topicList=meta.map(q=>tags(q.name));
 const add=(map,k,r)=>{let o=map.get(k);if(!o){o={key:k,rows:0,quota:0};map.set(k,o);}o.rows++;o.quota+=Number.isInteger(r.kuota)?r.kuota:0;};
 for(const r of rows){const x=dataset.map.get(r.id);if(!x){missing.push(r);continue;}available.push(r);const all=uniq(x[0]),req=all.filter(i=>!onlyMandatory||meta[i].mandatory),must=all.filter(i=>meta[i].mandatory);allRel+=all.length;requiredRel+=must.length;rel+=req.length;all.length?withReq.push(r):emptyReq.push(r);if(x[1])withDesc.push(r);
  add(docCounts,String(req.length),r);add(mandatoryCounts,String(must.length),r);
  req.forEach(i=>add(references,i,r));uniq(req.flatMap(i=>topicList[i])).forEach(t=>add(topics,t,r));uniq(x[2]).forEach(t=>add(themes,t,r));
  add(special,all.some(i=>meta[i].scope!=='Tidak dibatasi pada field jabatan/lokasi'&&meta[i].scope!=='Tidak tercantum')?'Ada referensi lingkup jabatan/lokasi':'Tidak ada penanda lingkup jabatan/lokasi',r);
  add(disability,x[3]==='1'?'Ya (field API)':x[3]==='0'?'Tidak (field API)':'Belum tercantum',r);
 }
 const rank=m=>[...m.values()].map(g=>({...g,value:metric==='quota'?g.quota:g.rows})).sort((a,b)=>b.value-a.value||String(a.key).localeCompare(String(b.key),'id'));
 return {available,missing,withReq,withDesc,emptyReq,references:rank(references),topics:rank(topics),themes:rank(themes),docCounts:rank(docCounts).sort((a,b)=>Number(a.key)-Number(b.key)),mandatoryCounts:rank(mandatoryCounts).sort((a,b)=>Number(a.key)-Number(b.key)),special:rank(special),disability:rank(disability),rel,allRel,requiredRel,meta};
}
const api={checksum,unpack,tags,summarize,mandatory,plain};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
if(typeof document==='undefined'){root.FormasiRequirements=api;return;}
const el=(tag,t,cls)=>{let n=document.createElement(tag);if(t!=null)n.textContent=String(t);if(cls)n.className=cls;return n;};
const add=(p,...nodes)=>{p.append(...nodes.filter(Boolean));return p;},hint=t=>el('p',t,'ai-hint'),note=t=>el('p',t,'ai-note');
const panel=(name,sub,...xs)=>add(el('section',null,'panel ai-panel'),el('h3',name,'ai-title'),sub?hint(sub):null,...xs);
const grid=(...xs)=>add(el('div',null,'ai-grid'),...xs),stat=(l,v,s)=>add(el('div',null,'ai-stat'),el('span',l),el('strong',v),el('small',s)),stats=(...xs)=>add(el('div',null,'ai-stats'),...xs);
function btn(t,cb){let b=el('button',t,'button secondary');b.type='button';b.onclick=cb;return b;}
function chart(rows,den,limit=12,scaleMax=null){if(!rows.some(r=>r.value>0))return hint('Tidak ada nilai terukur untuk grafik ini.');let box=el('div',null,'ai-bars'),max=scaleMax??Math.max(1,...rows.map(x=>x.value));box._uxRows={items:rows,limit,label:x=>x.key,render:subset=>chart(subset,den,subset.length,max)};rows.slice(0,limit).forEach(r=>{let label=add(el('div',null,'ai-bar-label'),el('span',r.key),el('strong',num(r.value)+(den?' · '+pct(r.value,den):''))),track=el('div',null,'ai-track'),fill=el('div',null,'ai-fill');fill.style.width=100*r.value/max+'%';track.append(fill);box.append(add(el('div',null,'ai-bar'),label,track));});return box;}
function table(name,headers,rows){let t=el('table',null,'ai-table'),head=el('thead'),r=el('tr'),body=el('tbody');headers.forEach(s=>{let c=el('th',s);c.scope='col';r.append(c);});head.append(r);rows.forEach(x=>{let r=el('tr');x.forEach((v,i)=>{let c=el(i?'td':'th',v);if(!i)c.scope='row';r.append(c);});body.append(r);});t.append(el('caption',name,'sr-only'),head,body);let w=el('div',null,'ai-table-wrap');w.setAttribute('role','region');w.setAttribute('aria-label',name);w.tabIndex=0;w.append(t);return UX().wrapTable(w,name);}
let cache=null,cacheKey='',onlyMandatory=false;const waiters=new Set();
function announce(message){for(const host of waiters)if(host.isConnected){const line=host.querySelector('.req-progress');if(line)line.textContent=message;}}
async function fetchData(ctx){const dict=await ctx.loadRequirements();if(!Array.isArray(dict))throw Error('Kamus persyaratan tidak valid');
 try{const index=await ctx.loadIndex();return unpack(index,ctx.all,ctx.manifest,dict);}catch(e){announce('Indeks belum tersedia / tidak cocok. Membaca rincian asli (satu kali untuk snapshot ini)…');}
 const map=new Map(),chunks=uniq(ctx.all.map(r=>String(r.detail).padStart(4,'0'))).sort();let loaded=0;
 for(let i=0;i<chunks.length;i+=6){const rs=await Promise.all(chunks.slice(i,i+6).map(k=>ctx.loadDetail(k)));for(const arr of rs){if(!Array.isArray(arr))throw Error('Rincian API tidak valid');for(const x of arr){if(!x.id||map.has(x.id)||!Array.isArray(x.requirements)||x.requirements.some(k=>!Number.isInteger(k)||k<0||k>=dict.length))throw Error('ID atau referensi rincian tidak valid');const has=typeof x.jobdesc==='string'&&!!x.jobdesc.trim();map.set(x.id,[uniq(x.requirements),has?1:0,A().skillTags(has?x.jobdesc:''),x.is_disabilitas==null?null:String(x.is_disabilitas)]);}loaded++;}announce('Membaca rincian asli: '+loaded+' / '+chunks.length+' kelompok');}
 if(map.size!==ctx.all.length||ctx.all.some(r=>!map.has(r.id)))throw Error('Cakupan rincian tidak lengkap terhadap katalog');return {dict,map,indexed:false};
}
function content(data,ctx,repaint){const {rows,metric}=ctx,m=metric==='quota'?'quota':'rows',unit=m==='quota'?'kursi':'baris',s=summarize(rows,data,m,onlyMandatory),den=count(s.available,m),total=count(rows,m),covered=count(s.withReq,m),desc=count(s.withDesc,m);let r=el('div',null,'ai-stack');
 const toggle=el('label',null,'ai-check'),cb=el('input');cb.type='checkbox';cb.checked=onlyMandatory;cb.onchange=()=>{onlyMandatory=cb.checked;repaint();};toggle.append(cb,el('span','Tampilkan hanya referensi yang ditandai wajib oleh API'));
 r.append(panel('Dokumen & persyaratan','Mengikuti filter utama. Satu referensi bisa berisi beberapa dokumen/ketentuan; ini bukan checklist administratif yang lengkap.',stats(stat('Cakupan rincian',pct(den,total),num(s.available.length)+' dari '+num(rows.length)+' baris'),stat('Memiliki referensi syarat',num(covered),unit+' • '+pct(covered,total)),stat('Definisi syarat ditemukan',num(s.references.length),'ID referensi unik di hasil filter'),stat('Relasi formasi–syarat',num(s.rel),'Bukan jumlah dokumen fisik')),toggle,hint((data.indexed?'Indeks ringan tervalidasi terhadap katalog.':'Dihitung dari seluruh rincian asli yang diperlukan.')+' '+num(s.allRel)+' relasi semua flag; '+num(s.requiredRel)+' relasi ditandai wajib. Status selain wajib tidak otomatis berarti opsional.')));
 const docCounts=s.docCounts.map(x=>({...x,key:x.key+' referensi'})),mustCounts=s.mandatoryCounts.map(x=>({...x,key:x.key+' referensi wajib'}));
 r.append(grid(panel('Sebaran jumlah referensi per formasi','Jumlah referensi berbeda dari jumlah file unggahan. Kategori tidak tumpang tindih.',chart(docCounts,den,30)),panel('Tema persyaratan yang disebut','Multi-label berdasarkan kata kunci teks persyaratan. Satu formasi dihitung sekali per tema; persentase bisa melebihi 100%.',chart(s.topics,den,15))),grid(panel('Referensi wajib per formasi','Menghitung hanya flag mandatory dari API, terlepas dari pilihan di atas.',chart(mustCounts,den,30)),panel('Lingkup khusus jabatan / lokasi','Hanya penanda lingkup dari field API; tidak menyimpulkan semua persyaratan khusus.',chart(s.special,den))));
 const refRows=s.references.map(x=>{const q=s.meta[x.key];return [q.name,q.mandatory?'Wajib (field API)':'Tidak ditandai wajib',q.category,q.scope,num(x.rows),num(x.quota),pct(x.value,den)];});
 r.append(panel('Daftar persyaratan yang dapat ditelusuri','Cari kata seperti TOEFL, STR, ijazah, IPK atau akreditasi; urutkan jumlah formasi dan kuota. Referensi tidak digabung menurut kemiripan teks.',table('Referensi dokumen dan persyaratan',['Teks persyaratan','Flag wajib','Lingkup kategori','Lingkup jabatan/lokasi','Formasi','Kuota','Porsi hasil'],refRows)));
 r.append(panel('Tema kemampuan dari uraian tugas','Pemetaan kata kunci, bukan silabus SKB atau hasil asesmen kemampuan. Persentase menggunakan hanya uraian yang tidak kosong.',stats(stat('Uraian tersedia',num(desc),unit+' • '+pct(desc,total)),stat('Uraian kosong',num(den-desc),unit+' tanpa uraian tugas'),stat('Tema terdeteksi',num(s.themes.length),'Kategori dapat tumpang tindih'),stat('Cakupan uraian',pct(desc,total),num(s.withDesc.length)+' baris')),chart(s.themes,desc,15),table('Tema kompetensi pekerjaan',['Tema','Formasi','Kuota','Porsi uraian tersedia'],s.themes.map(x=>[x.key,num(x.rows),num(x.quota),pct(x.value,desc)]))));
 r.append(panel('Penanda aksesibilitas penempatan','Field is_disabilitas pada rincian API, bukan jaminan kecocokan kebutuhan khusus atau penilaian kondisi pribadi.',chart(s.disability,den)),note('Periksa surat pengumuman, lampiran, dan ketentuan pada akun SSCASN. Ketersediaan referensi API tidak berarti setiap syarat pada surat resmi telah dicocokkan satu per satu.'));return UX().enhanceView(r);
}
function render(ctx){let host=el('div',null,'req-root');if(ctx.source!=='api'){host.append(panel('Dokumen & persyaratan','Rincian terstruktur tersedia pada snapshot API.',note('Pilih sumber API BKN untuk analisis dokumen dan tema tugas. Arsip PDF tetap dapat dibuka melalui Sumber & kualitas.')));return host;}if(!ctx.all.length){host.append(note('Data belum dimuat.'));return host;}host.setAttribute('aria-busy','true');host.append(el('p','Memuat indeks dokumen dan uraian tugas…','ai-hint req-progress'));waiters.add(host);
 const key=ctx.stamp+'|'+ctx.manifest.catalog_sha256;if(cacheKey!==key){cacheKey=key;cache=null;}if(!cache){const k=key;cache=fetchData(ctx).catch(e=>{if(cacheKey===k)cache=null;throw e;});}
 cache.then(data=>{waiters.delete(host);if(!host.isConnected)return;const repaint=()=>{host.replaceChildren(content(data,ctx,repaint));host.setAttribute('aria-busy','false');};repaint();}).catch(e=>{waiters.delete(host);if(!host.isConnected)return;host.setAttribute('aria-busy','false');host.replaceChildren(note('Rincian belum berhasil diverifikasi: '+e.message),btn('Coba lagi',()=>host.replaceWith(render(ctx))));});return host;
}
root.FormasiRequirements={...api,render};
})(typeof globalThis!=='undefined'?globalThis:this);
