(() => {
  'use strict';
  const DATA = window.K5_DATA;
  const main = document.getElementById('main-content');
  const icons = {
    overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    search:'<circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.3 16.3 4.7 4.7"/>',
    quiz:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h3"/>',
    cards:'<rect x="7" y="6" width="14" height="15" rx="2"/><path d="M17 6V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2M11 11h6M11 15h4"/>',
    guide:'<path d="M12 21V5M12 5C9 2 4 2 2 3v15c4-1 7 0 10 3 3-3 6-4 10-3V3c-2-1-7-1-10 2Z"/>',
    book:'<path d="M4 3h14a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V3ZM4 17h16M8 7h8M8 11h5"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 13h8M8 17h6"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.2"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>',
    flag:'<path d="M5 22V3c5-4 9 4 14 0v12c-5 4-9-4-14 0"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/>',
    spark:'<path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/>',
    shuffle:'<path d="M3 6h3c5 0 7 12 12 12h3M3 18h3c2 0 3-2 4-4M14 8c1-2 2-2 4-2h3M18 3l3 3-3 3M18 15l3 3-3 3"/>',
    chart:'<path d="M4 3v18h17M8 16V9M13 16V5M18 16v-5"/>',
    link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
  };
  const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.book}</svg>`;
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeURL = x => { try { const u = new URL(x, location.href); return ['https:','http:'].includes(u.protocol) ? esc(u.href) : '#'; } catch { return '#'; } };
  if (!DATA || !Array.isArray(DATA.modules)) {
    main.innerHTML = `<div class="empty-state"><div class="empty-icon">${icon('book')}</div><h1>Data belajar belum termuat</h1><p>Pastikan file <strong>data/content.js</strong> tersedia bersama halaman ini, lalu muat ulang.</p><button class="button button-primary" onclick="location.reload()">Muat ulang</button></div>`;
    return;
  }
  const modules = DATA.modules || [], questions = DATA.questions || [], cards = DATA.flashcards || [], glossary = DATA.glossary || [], pages = DATA.pageIndex || [];
  const moduleMap = new Map(modules.map(m => [m.id,m]));
  const questionMap = new Map(questions.map(q => [q.id,q]));
  const cardMap = new Map(cards.map(c => [c.id,c]));
  const topics = modules.flatMap(m => (m.topics || []).map(t => ({...t, moduleId:m.id, track:m.track})));
  const topicMap = new Map(topics.map(t => [t.id,t]));
  const pageMap = new Map(pages.map(p => [`${p.track}:${p.page}`,p]));
  const SOURCE = DATA.meta?.sources || {};
  const THRESHOLD = Number(DATA.meta?.threshold) || 80;
  const STORAGE = 'k5-study-progress-v1';
  const SESSION = 'k5-study-session-v1';
  const trackName = t => ({ti:'Teknologi Informasi',sdm:'Sumber Daya Manusia',common:'Materi bersama',all:'TI & SDM'}[t] || t);
  const trackShort = t => ({ti:'TI',sdm:'SDM',common:'Bersama',all:'TI & SDM'}[t] || t);
  function readStorage(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } }
  const saved = readStorage(STORAGE, {});
  const state = {
    track:['ti','sdm','all'].includes(saved.track) ? saved.track : 'ti', view:'overview', moduleId:null,
    completed:saved.completed || {}, bookmarks:saved.bookmarks || {}, knownCards:saved.knownCards || {}, history:Array.isArray(saved.history) ? saved.history : [],
    search:'', searchResults:[], searchLimit:20, bookmarkOnly:false,
    quizMode:'practice', quizFilter:null, quizCount:'20', quizDuration:60, session:readStorage(SESSION,null), showSetup:false, reviewFilter:'wrong',
    flashModule:'all', flashUnknown:false, flashOrder:[], flashIndex:0, flashRevealed:false,
    pdfs:{}, pdfUrls:{}, sourceTrack:'ti', sourcePage:1, timer:null, toastTimeout:null, storageWarning:false,
  };
  if (state.session && (!Array.isArray(state.session.ids) || state.session.ids.some(id => !questionMap.has(id)))) state.session = null;
  const navItems = [['overview','Ringkasan','overview'],['search','Cari rujukan','search'],['quiz','Latihan','quiz'],['cards','Kartu ingatan','cards'],['guide','Panduan ujian','guide']];
  function persist() {
    try { localStorage.setItem(STORAGE,JSON.stringify({track:state.track,completed:state.completed,bookmarks:state.bookmarks,knownCards:state.knownCards,history:state.history.slice(0,30)})); }
    catch { if(!state.storageWarning){ toast('Penyimpanan browser penuh atau dibatasi. Progres sesi ini tetap bisa digunakan.'); state.storageWarning = true; } }
  }
  function persistSession() {
    try { if(state.session) localStorage.setItem(SESSION,JSON.stringify(state.session)); else localStorage.removeItem(SESSION); } catch { /* Session remains usable in memory. */ }
  }
  function toast(message) { const el=document.getElementById('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(state.toastTimeout); state.toastTimeout=setTimeout(()=>el.classList.remove('show'),4000); }
  function filtered(items, track=state.track) { return items.filter(item => track==='all' || item.track===track || (track!=='common' && item.track==='common')); }
  function sourceTrack(track) { return track==='common' ? (state.track==='sdm' ? 'sdm':'ti') : track; }
  function bookPage(n) { return n>=4 ? ` · buku ${n-3}` : ''; }
  function refLabel(track,n) { return `${trackShort(track)} · PDF ${n}${bookPage(n)}`; }
  function refs(track, nums=[]) {
    const valid = [...new Set(nums)].filter(n=>Number.isInteger(n)&&n>0);
    const tracks = track==='common' ? (state.track==='all' ? ['ti','sdm'] : [sourceTrack(track)]) : [track];
    return `<div class="refs">${tracks.flatMap(t=>valid.map(n=>`<button class="ref-button" data-action="source" data-track="${esc(t)}" data-page="${n}">${icon('file')}${esc(refLabel(t,n))}</button>`)).join('')}</div>`;
  }
  function badge(track) { return `<span class="badge ${esc(track)}">${esc(trackName(track))}</span>`; }
  function empty(title,text,ico='search',extra='') { return `<div class="empty-state"><div class="empty-icon">${icon(ico)}</div><h3>${esc(title)}</h3><p>${esc(text)}</p>${extra}</div>`; }
  function heading(title,description,extra='') { return `<div class="page-heading"><div><div class="eyebrow">K5 Study Desk</div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${extra}</div>`; }
  function updateChrome() {
    document.getElementById('navigation').innerHTML=navItems.map(([id,label,ico])=>`<a href="#${id}" data-nav="${id}" class="nav-link ${state.view===id || (state.view==='module'&&id==='overview')?'active':''}" ${state.view===id?'aria-current="page"':''}>${icon(ico)}<span>${label}</span></a>`).join('');
    document.getElementById('track-select').value=state.track;
    const list=filtered(topics),done=list.filter(t=>state.completed[t.id]).length,pct=list.length?Math.round(done/list.length*100):0;
    document.getElementById('side-progress').innerHTML=`<p>Progres materi <strong>${pct}%</strong></p><div class="progress-track" role="progressbar" aria-label="Progres materi" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${pct}%"></div></div><small>${done} dari ${list.length} topik ditandai dipahami</small>`;
    document.title=`${state.view==='module' ? (moduleMap.get(state.moduleId)?.title || 'Materi') : (navItems.find(n=>n[0]===state.view)?.[1] || 'Ringkasan')} — K5 Study Desk`;
  }
  function navigate(view, options={}) {
    state.view=view;
    if(options.moduleId) state.moduleId=options.moduleId;
    if(options.query!==undefined) state.search=options.query;
    updateChrome(); render();
    if(!options.keepScroll){ window.scrollTo({top:0,behavior:'instant'}); main.focus({preventScroll:true}); }
    const hash = view==='module' ? `module/${encodeURIComponent(state.moduleId)}` : view;
    try { history.replaceState(null,'',`#${hash}`); } catch { /* file URL fallback */ }
  }
  function render() {
    if(state.view==='overview') renderOverview();
    else if(state.view==='module') renderModule();
    else if(state.view==='search') renderSearch();
    else if(state.view==='quiz') renderQuiz();
    else if(state.view==='cards') renderCards();
    else renderGuide();
  }
  function metric(label,value,note,ico) { return `<div class="metric"><div class="metric-top">${esc(label)}${icon(ico)}</div><div class="metric-value">${value}</div><div class="metric-note">${esc(note)}</div></div>`; }
  function renderOverview() {
    const ms=filtered(modules),qs=filtered(questions),ts=filtered(topics),done=ts.filter(t=>state.completed[t.id]).length;
    const relatedHistory=state.history.filter(h=>state.track==='all'||h.track===state.track||h.track==='common');
    const best=relatedHistory.length?Math.max(...relatedHistory.map(h=>h.score)):null;
    const shown=state.bookmarkOnly?ms.filter(m=>(m.topics||[]).some(t=>state.bookmarks[t.id])):ms;
    main.innerHTML=`<section class="hero"><div><div class="eyebrow">${esc(trackName(state.track))} · Kualifikasi 5</div><h1>Belajar terarah.<br>Jawab dengan <em>rujukan.</em></h1><p>Pelajari inti materi, uji pemahaman, dan telusuri setiap jawaban ke halaman modul. Satu ruang belajar untuk persiapan gladi resik Anda.</p><div class="hero-actions"><button class="button button-primary" data-nav="quiz">${icon('quiz')}Mulai latihan</button><button class="button button-outline" data-nav="search">${icon('search')}Cari rujukan soal</button></div></div><div class="hero-visual" aria-hidden="true"><div class="source-card"><span class="book-tag">LSPPI · K5</span><h3>Teknologi<br>Informasi</h3><small>${SOURCE.ti?.pageCount||113} halaman PDF</small><div class="source-lines"><i></i><i></i><i></i></div></div><div class="source-card second"><span class="book-tag">LSPPI · K5</span><h3>Sumber Daya<br>Manusia</h3><small>${SOURCE.sdm?.pageCount||106} halaman PDF</small><div class="source-lines"><i></i><i></i><i></i></div></div><div class="hero-source-label">${icon('link')}Rujukan sampai ke halaman sumber</div></div></section>
      <div class="metrics">${metric('Unit kompetensi',`${ms.length}<span>unit</span>`,'Materi dasar + bidang spesifik','book')}${metric('Bank latihan',`${qs.length}<span>soal</span>`,'Dengan pembahasan dan rujukan','quiz')}${metric('Topik dipahami',`${done}<span>/ ${ts.length}</span>`,'Tandai setelah selesai belajar','checkCircle')}${metric('Target latihan',`${THRESHOLD}<span>/ 100</span>`,best!==null?`Skor terbaik Anda: ${best}/100`:'Target pribadi; bukan ketentuan resmi','target')}</div>
      <div class="section-heading"><div><h2>Peta materi Anda</h2><p>Empat unit bersama, lalu unit khusus sesuai subbidang.</p></div><button class="chip-button ${state.bookmarkOnly?'active':''}" data-action="toggle-bookmarks">${icon('bookmark')}Tersimpan</button></div>
      ${shown.length?`<div class="module-grid">${shown.map(m=>moduleCard(m)).join('')}</div>`:empty('Belum ada topik tersimpan','Buka salah satu unit, lalu simpan topik yang ingin Anda ulangi.','bookmark','<button class="button button-outline" data-action="toggle-bookmarks">Lihat semua unit</button>')}
      <div class="quick-grid"><div class="quick-panel"><div class="quick-icon">${icon('search')}</div><div><h3>Punya soal simulasi?</h3><p>Tempel soal dan pilihan jawabannya untuk menemukan materi yang relevan, lalu salin konteksnya ke ChatGPT.</p><button class="text-button" data-nav="search">Cari rujukan soal</button></div></div><div class="quick-panel"><div class="quick-icon">${icon('file')}</div><div><h3>Buka halaman buku langsung</h3><p>Hubungkan PDF asli di perangkat ini. Setiap label halaman dapat membuka sumber yang sesuai.</p><button class="text-button" data-action="open-sources">Hubungkan PDF sumber</button></div></div></div>
      <div class="info-banner">${icon('info')}<p><strong>Angka halaman dibuat jelas.</strong> “PDF” adalah urutan halaman pada pembaca PDF. “Buku” adalah nomor tercetak utama; halaman PDF 4 sama dengan buku 1. Nomor slide kecil yang dimulai ulang per unit tidak digunakan.</p></div>
      <section class="all-pages"><div class="section-heading"><div><h2>Indeks seluruh halaman</h2><p>Telusuri cakupan sumber, termasuk pembuka dan penutup.</p></div><button class="text-button" data-action="toggle-index" aria-expanded="false">Tampilkan indeks</button></div><div id="page-index-content" hidden>${pageIndexHTML()}</div></section>`;
  }
  function moduleCard(m) {
    const ts=m.topics||[],done=ts.filter(t=>state.completed[t.id]).length;
    const r=m.range||[];
    return `<article class="module-card ${m.track!=='common'?'special':''}"><div class="module-head"><div class="module-kicker">${badge(m.track)}<span class="module-code">${esc(m.code||'')}</span></div><h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p><div class="module-meta"><span>${icon('book')}${ts.length} topik</span><span>${icon('file')}PDF ${esc(r[0]??'')}–${esc(r[1]??'')}</span></div></div><div class="module-bottom"><small>${done}/${ts.length} dipahami</small><button class="text-button" data-action="module" data-id="${esc(m.id)}">Pelajari unit</button></div></article>`;
  }
  function pageIndexHTML() {
    return `<div class="page-index-list">${pages.filter(p=>state.track==='all'||p.track===state.track).map(p=>`<button class="page-index-button" data-action="source" data-track="${esc(p.track)}" data-page="${p.page}"><span>${esc(trackShort(p.track))} ${p.page}</span><span>${esc(p.title||'Halaman sumber')}</span></button>`).join('')}</div>`;
  }
  function renderModule() {
    const m=moduleMap.get(state.moduleId);
    if(!m){ navigate('overview'); return; }
    const ts=(m.topics||[]).filter(t=>!state.bookmarkOnly||state.bookmarks[t.id]);
    main.innerHTML=`<div class="breadcrumbs"><button class="text-button" data-nav="overview">Ringkasan</button><span>/</span><span>${esc(trackName(m.track))}</span></div><div class="page-heading"><div><div class="eyebrow">${esc(m.code||'Unit kompetensi')}</div><h1>${esc(m.title)}</h1><p>${esc(m.summary)}</p></div>${badge(m.track)}</div>
      <div class="filter-row"><span class="small muted">${(m.topics||[]).length} topik dalam unit ini</span><span class="spacer"></span><button class="chip-button ${state.bookmarkOnly?'active':''}" data-action="toggle-bookmarks">${icon('bookmark')}Hanya tersimpan</button><button class="button button-soft compact" data-action="quiz-module" data-id="${esc(m.id)}">${icon('quiz')}Latih unit ini</button></div>
      <div class="topic-list">${ts.map((t,i)=>topicHTML(t,m,i)).join('')}</div>${!ts.length?empty('Belum ada topik tersimpan','Gunakan tombol simpan pada topik untuk menandainya.','bookmark','<button class="button button-outline" data-action="toggle-bookmarks">Lihat semua topik</button>'):''}
      ${moduleGlossary(m.id,m.track)}
      <div class="info-banner" style="margin-top:24px">${icon('info')}<p>Ringkasan ini menjelaskan isi modul. Untuk memastikan istilah, tabel, atau angka, buka rujukan halaman sumber.</p></div>`;
  }
  function topicHTML(t,m,i) {
    return `<details class="topic" data-topic-id="${esc(t.id)}" ${i===0?'open':''}><summary><span class="topic-check ${state.completed[t.id]?'done':''}">${state.completed[t.id]?icon('check'):''}</span><span>${esc(t.title)}</span></summary><div class="topic-body"><p>${esc(t.summary)}</p>${t.points?.length?`<ul>${t.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}${t.pitfall?`<div class="pitfall"><strong>Perhatikan saat menjawab</strong>${esc(t.pitfall)}</div>`:''}${refs(m.track,t.pages)}${t.keywords?.length?`<div class="keywords">${t.keywords.map(k=>`<span class="keyword">${esc(k)}</span>`).join('')}</div>`:''}<div class="topic-tools"><div class="topic-actions"><button class="button ${state.completed[t.id]?'button-teal':'button-outline'} compact" data-action="complete-topic" data-id="${esc(t.id)}">${icon('checkCircle')}${state.completed[t.id]?'Sudah dipahami':'Tandai dipahami'}</button><button class="icon-button ${state.bookmarks[t.id]?'selected':''}" data-action="bookmark-topic" data-id="${esc(t.id)}" aria-label="${state.bookmarks[t.id]?'Hapus penanda':'Simpan topik'}" aria-pressed="${!!state.bookmarks[t.id]}">${icon('bookmark')}</button></div><button class="text-button" data-action="search-topic" data-id="${esc(t.id)}">Cari rujukan terkait</button></div></div></details>`;
  }
  function moduleGlossary(moduleId,track) {
    const m=moduleMap.get(moduleId),range=m?.range||[1,999];
    const list=glossary.filter(g=>(g.track===track||g.track==='common')&&(g.pages||[]).some(p=>p>=range[0]&&p<=range[1])).slice(0,12);
    return list.length?`<section style="margin-top:30px"><div class="section-heading"><h2>Istilah kunci</h2></div><div class="glossary-list">${list.map(g=>`<article class="glossary-item"><h3>${esc(g.term)}</h3><p>${esc(g.definition)}</p>${refs(g.track,g.pages)}</article>`).join('')}</div></section>`:'';
  }

  // Evidence retrieval is local lexical search. It does not synthesize an AI answer.
  const normalize = x => String(x||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const STOP = new Set('yang dan atau di ke dari untuk pada dalam dengan ini itu adalah oleh apa apakah bagaimana mengapa mana manakah kapan berikut berikutnya tersebut sebuah suatu seorang perusahaan mengenai tentang jelaskan pilih pilihan jawaban paling benar tepat termasuk kecuali tidak akan dapat sebagai yaitu antara menurut menjadi ada jika bila agar juga terhadap secara saja saya kami anda soal pernyataan dilakukan melakukan merupakan memiliki setiap telah sudah salah satu a b c d'.split(' '));
  const ALIASES = {bcp:['business continuity','kelangsungan usaha'],drp:['disaster recovery','pemulihan bencana'],cdd:['customer due diligence','identifikasi verifikasi'],edd:['enhanced due diligence','nasabah risiko tinggi'],apu:['pencucian uang'],ppt:['pendanaan terorisme'],pppspm:['proliferasi senjata'],sdlc:['system development','pengembangan sistem'],sdm:['sumber daya manusia'],ti:['teknologi informasi'],inheren:['inherent'],kpi:['indikator kinerja'],tna:['kebutuhan pelatihan'],sop:['prosedur operasional'],bsc:['balanced scorecard'],sistem:['system'],risiko:['risk'],drc:['disaster recovery center','pusat pemulihan','pusat cadangan'],keberlangsungan:['business continuity','kelangsungan','bcp'],kelangsungan:['business continuity','bcp'],pemulihan:['disaster recovery','drp','bencana'],cadangan:['drc','recovery center'],residual:['sisa','setelah kontrol','setelah mitigasi'],sisa:['residual'],kemungkinan:['probabilitas','likelihood'],probabilitas:['kemungkinan','likelihood'],dampak:['impact'],impact:['dampak']};
  const corpus=[];
  modules.forEach(m=>(m.topics||[]).forEach(t=>corpus.push({id:`topic:${t.id}`,type:'Ringkasan topik',title:t.title,text:[t.summary,...(t.points||[])].join(' '),summary:t.summary,keywords:t.keywords||[],pages:t.pages||[],track:m.track,moduleId:m.id,topicId:t.id})));
  questions.forEach(q=>corpus.push({id:`q:${q.id}`,type:'Contoh latihan buatan',title:q.question,text:q.explanation,summary:`Jawaban contoh: ${q.options?.[q.answer]||''}. ${q.explanation||''}`,keywords:q.options||[],pages:q.pages||[],track:q.track,moduleId:q.moduleId,questionId:q.id}));
  glossary.forEach((g,i)=>corpus.push({id:`g:${i}`,type:'Istilah kunci',title:g.term,text:g.definition,summary:g.definition,keywords:[g.term],pages:g.pages||[],track:g.track}));
  pages.forEach(p=>corpus.push({id:`page:${p.track}:${p.page}`,type:'Indeks halaman',title:p.title,text:p.summary,summary:p.summary,keywords:p.keywords||[],pages:[p.page],track:p.track}));
  corpus.forEach(r=>{r.normTitle=normalize(r.title);r.normText=normalize(r.text);r.normKeywords=normalize(r.keywords.join(' '));});
  function queryTokens(query) {
    const raw=normalize(query).split(' ').filter(w=>w.length>=2&&!STOP.has(w));
    return [...new Set(raw)].slice(0,45);
  }
  function search(query) {
    const tokens=queryTokens(query);
    if(!tokens.length)return [];
    const phrase=normalize(query),results=[];
    filtered(corpus).forEach(r=>{
      let score=0,hits=0;
      tokens.forEach(token=>{
        let weight=0;
        if(r.normTitle.includes(token))weight=6;
        else if(r.normKeywords.includes(token))weight=4;
        else if(r.normText.includes(token))weight=2;
        if(!weight&&ALIASES[token]){if(ALIASES[token].some(a=>`${r.normTitle} ${r.normText} ${r.normKeywords}`.includes(a)))weight=1.5;}
        if(weight){hits++;score+=weight;}
      });
      if(!hits)return;
      const coverage=hits/tokens.length;
      if(tokens.length>=4&&hits<2)return;
      if(tokens.length>=8&&coverage<.12)return;
      score+=coverage*12;
      if(phrase.length>4&&r.normTitle.includes(phrase))score+=16;
      if(phrase.length>4&&r.normText.includes(phrase))score+=8;
      if(r.type==='Ringkasan topik')score+=1;
      if(r.type==='Indeks halaman')score-=1;
      results.push({...r,score,hits});
    });
    const seen=new Set();
    return results.sort((a,b)=>b.score-a.score).filter(r=>{const key=state.track==='all'&&r.type==='Indeks halaman'?`${r.pages[0]}:${r.normTitle}`:r.id;if(seen.has(key))return false;seen.add(key);return true;});
  }
  function highlight(text,query) {
    const words=queryTokens(query).sort((a,b)=>b.length-a.length).slice(0,20);
    if(!words.length)return esc(text);
    const pattern=new RegExp(`(${words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')})`,'gi');
    return String(text||'').split(pattern).map(part=>words.includes(normalize(part))?`<mark>${esc(part)}</mark>`:esc(part)).join('');
  }
  function renderSearch() {
    main.innerHTML=heading('Cari rujukan soal','Tempel soal atau masukkan kata kunci. Hasil menampilkan bagian materi yang relevan untuk diperiksa.')+
      `<form id="search-form"><div class="search-box">${icon('search')}<textarea id="search-input" rows="2" maxlength="6000" aria-label="Soal atau kata kunci" placeholder="Contoh: Apa perbedaan risiko inheren dan risiko residual? Atau tempel soal lengkap beserta pilihan A–D…">${esc(state.search)}</textarea><button class="button button-primary" type="submit">Cari rujukan</button></div></form>
      <div class="search-examples"><span>Coba:</span>${['risiko inheren','CDD dan EDD','rencana bisnis',state.track==='sdm'?'kebutuhan pelatihan':'pemulihan bencana'].map(q=>`<button class="search-example" data-action="example-search" data-query="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      <div class="info-banner">${icon('info')}<p><strong>Pencarian berbasis materi.</strong> Hasil ini membantu menemukan bukti, bukan keputusan jawaban otomatis. Untuk soal baru, periksa konteks dan pilihan jawabannya; gunakan “Salin untuk ChatGPT” bila perlu pembahasan.</p></div><div id="search-results"></div>`;
    renderSearchResults();
    document.getElementById('search-form').addEventListener('submit',e=>{e.preventDefault();state.search=document.getElementById('search-input').value.trim();state.searchLimit=20;renderSearchResults();});
    document.getElementById('search-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();document.getElementById('search-form').requestSubmit();}});
  }
  function renderSearchResults() {
    const el=document.getElementById('search-results'); if(!el)return;
    state.searchResults=search(state.search);
    if(!state.search.trim()){el.innerHTML=empty('Temukan dasar jawabannya','Pencarian mencakup ringkasan topik, istilah, pembahasan latihan, dan indeks seluruh halaman modul.','search');return;}
    if(!state.searchResults.length){el.innerHTML=empty('Belum ada rujukan yang cukup cocok','Coba 2–5 istilah inti, singkatan yang digunakan dalam modul, atau ubah pilihan subbidang. Ketiadaan hasil tidak membuktikan jawabannya tidak ada.','search');return;}
    el.innerHTML=`<div class="search-toolbar"><span><strong>${state.searchResults.length}</strong> hasil untuk “${esc(state.search.length>70?state.search.slice(0,70)+'…':state.search)}”</span><button class="button button-outline compact" data-action="copy-context">${icon('copy')}Salin untuk ChatGPT</button></div>${state.searchResults.slice(0,state.searchLimit).map(r=>`<article class="search-result"><div class="result-meta">${badge(r.track)}<span class="result-type">${esc(r.type)}</span>${r.moduleId?`<span>${esc(moduleMap.get(r.moduleId)?.title||'')}</span>`:''}</div><h3>${highlight(r.title,state.search)}</h3><p>${highlight(r.summary||r.text,state.search)}</p>${refs(r.track,r.pages)}${r.topicId?`<button class="text-button" style="margin-top:14px" data-action="open-topic" data-id="${esc(r.topicId)}">Buka topik lengkap</button>`:''}</article>`).join('')}${state.searchResults.length>state.searchLimit?'<button class="button button-outline" data-action="more-results">Tampilkan hasil lainnya</button>':''}`;
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); toast('Tersalin. Tempel di percakapan ChatGPT ini.'); }
    catch {
      const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();
      const ok=document.execCommand('copy');area.remove();toast(ok?'Tersalin. Tempel di percakapan ChatGPT ini.':'Penyalinan otomatis dibatasi browser. Pilih dan salin teks yang diperlukan.');
    }
  }
  function copyContext() {
    const selected=state.searchResults.slice(0,6);
    const lines=['Bantu jawab soal SIMULASI sertifikasi K5 LSPPI berikut berdasarkan dua modul yang sudah saya berikan.',`Subbidang: ${trackName(state.track)}.`,`Soal dan pilihan:\n${state.search}`,'','Rujukan awal dari K5 Study Desk (hasil pencarian, belum tentu semuanya relevan):'];
    selected.forEach((r,i)=>{const track=sourceTrack(r.track);lines.push(`${i+1}. ${r.title}`,`Jenis: ${r.type}. Sumber: ${r.pages.map(n=>refLabel(track,n)).join('; ')}.`,r.summary||r.text,'');});
    lines.push('Tolong jawab: opsi dan isi jawaban, alasan singkat, nama modul + halaman PDF + halaman buku. Periksa sumber asli bila angka/istilah ambigu. Bedakan fakta yang tertulis, inferensi, dan hal yang belum terverifikasi. Jangan menganggap contoh latihan buatan sebagai soal resmi.');
    copyText(lines.join('\n'));
  }

  // Quiz sessions keep a fixed question set and a wall-clock deadline, including after reload.
  function shuffle(items) { const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a; }
  function sampleBalanced(pool,count) {
    const groups=new Map();pool.forEach(q=>{if(!groups.has(q.moduleId))groups.set(q.moduleId,[]);groups.get(q.moduleId).push(q);});
    const buckets=shuffle([...groups.values()].map(shuffle));const result=[];
    while(result.length<count&&buckets.some(b=>b.length)){for(const b of buckets){if(b.length&&result.length<count)result.push(b.pop());}}
    return shuffle(result);
  }
  function renderQuiz() {
    const s=state.session;
    if(s&&!state.showSetup){if(s.finishedAt)renderQuizResults();else renderQuizQuestion();}
    else renderQuizSetup();
  }
  function renderQuizSetup() {
    const filter=state.quizFilter||state.track;
    const isModule=moduleMap.has(filter);
    const pool=isModule?questions.filter(q=>q.moduleId===filter):filtered(questions,filter);
    const s=state.session;
    main.innerHTML=heading('Latihan untuk menguatkan pemahaman','Pilih belajar dengan pembahasan langsung atau berlatih dengan batas waktu.')+
      `${s?`<div class="resume-card"><div><h3>${s.finishedAt?'Sesi terakhir sudah selesai':'Ada sesi yang dapat dilanjutkan'}</h3><p>${s.ids.length} soal · ${s.mode==='simulation'?'Simulasi':'Latihan'} · ${s.finishedAt?'Lihat pembahasan kembali':`${Object.keys(s.answers||{}).length} sudah dijawab`}</p></div><div><button class="button button-primary compact" data-action="resume-quiz">${s.finishedAt?'Lihat hasil':'Lanjutkan sesi'}</button><button class="button button-outline compact" data-action="discard-quiz">Hapus sesi</button></div></div>`:''}
      <div class="panel"><h2>Atur sesi belajar</h2><p class="setup-description">Latihan di sini disusun dari modul untuk persiapan. Jumlah, durasi, dan target dapat berbeda dari ujian resmi.</p><div class="mode-options"><button class="mode-option ${state.quizMode==='practice'?'selected':''}" data-action="quiz-mode" data-mode="practice" aria-pressed="${state.quizMode==='practice'}">${icon('book')}<span><strong>Latihan belajar</strong><small>Periksa jawaban dan baca pembahasan setelah setiap soal. Tanpa batas waktu.</small></span></button><button class="mode-option ${state.quizMode==='simulation'?'selected':''}" data-action="quiz-mode" data-mode="simulation" aria-pressed="${state.quizMode==='simulation'}">${icon('clock')}<span><strong>Simulasi mandiri</strong><small>Kerjakan dengan timer. Jawaban dan pembahasan muncul setelah sesi selesai.</small></span></button></div><div class="form-grid"><div class="form-field"><label for="quiz-filter">Cakupan materi</label><select id="quiz-filter"><option value="ti" ${filter==='ti'?'selected':''}>TI + empat unit bersama</option><option value="sdm" ${filter==='sdm'?'selected':''}>SDM + empat unit bersama</option><option value="common" ${filter==='common'?'selected':''}>Empat unit bersama saja</option><option value="all" ${filter==='all'?'selected':''}>Seluruh unit TI & SDM</option><optgroup label="Fokus satu unit">${modules.map(m=>`<option value="${esc(m.id)}" ${filter===m.id?'selected':''}>${esc(m.title)}</option>`).join('')}</optgroup></select><small>${pool.length} soal tersedia. Sampel dibagi merata antarunit sejauh jumlah soal memungkinkan.</small></div><div class="form-field"><label for="quiz-count">Jumlah soal</label><select id="quiz-count">${['10','20','40','all'].map(n=>`<option value="${n}" ${state.quizCount===n?'selected':''}>${n==='all'?`Semua (${pool.length} soal)`:`${n} soal${pool.length<Number(n)?` (tersedia ${pool.length})`:''}`}</option>`).join('')}</select><small>Pertanyaan diacak pada setiap sesi baru.</small></div>${state.quizMode==='simulation'?`<div class="form-field"><label for="quiz-duration">Durasi simulasi</label><select id="quiz-duration">${[15,30,45,60,90,120].map(n=>`<option value="${n}" ${state.quizDuration===n?'selected':''}>${n} menit</option>`).join('')}</select><small>Timer tetap berjalan jika halaman ditutup atau dipindahkan.</small></div>`:''}<div class="form-field"><label>Target belajar</label><div class="info-banner" style="margin:0">${icon('target')}<p><strong>${THRESHOLD}/100</strong> adalah target latihan Anda. Pencapaian ini tidak menjamin hasil sertifikasi.</p></div></div></div><div class="setup-footer"><small>Periksa rujukan untuk memahami alasan jawaban. Hindari hanya menghafal huruf pilihan.</small><button class="button button-primary" data-action="start-quiz" ${!pool.length?'disabled':''}>${icon('quiz')}Mulai ${state.quizMode==='simulation'?'simulasi':'latihan'}</button></div></div>
      ${state.history.length?historyHTML():''}`;
    document.getElementById('quiz-filter').addEventListener('change',e=>{state.quizFilter=e.target.value;renderQuizSetup();});
    document.getElementById('quiz-count').addEventListener('change',e=>state.quizCount=e.target.value);
    document.getElementById('quiz-duration')?.addEventListener('change',e=>state.quizDuration=Number(e.target.value));
  }
  function startQuiz() {
    const filter=state.quizFilter||state.track;
    const pool=moduleMap.has(filter)?questions.filter(q=>q.moduleId===filter):filtered(questions,filter);
    const n=state.quizCount==='all'?pool.length:Math.min(Number(state.quizCount)||20,pool.length);
    if(!n){toast('Belum ada soal untuk cakupan ini.');return;}
    if(state.session&&!state.session.finishedAt&&!window.confirm('Memulai sesi baru akan mengganti sesi yang belum selesai. Mulai sesi baru?'))return;
    const sessionTrack=moduleMap.get(filter)?.track||filter;
    if(['ti','sdm','all'].includes(sessionTrack)){state.track=sessionTrack;persist();updateChrome();}
    const selected=sampleBalanced(pool,n),now=Date.now();
    state.session={id:`s-${now}`,version:DATA.meta?.version||'1',track:filter,mode:state.quizMode,ids:selected.map(q=>q.id),answers:{},checked:{},flagged:{},index:0,startedAt:now,deadline:state.quizMode==='simulation'?now+state.quizDuration*60000:null,finishedAt:null};
    state.showSetup=false;state.reviewFilter='wrong';persistSession();renderQuizQuestion();
  }
  function sessionScore(s) { const right=s.ids.filter(id=>s.answers[id]===questionMap.get(id)?.answer).length;return {right,total:s.ids.length,unanswered:s.ids.filter(id=>s.answers[id]===undefined).length,score:Math.round(right/s.ids.length*1000)/10}; }
  function renderQuizQuestion() {
    const s=state.session;if(!s||s.finishedAt){renderQuiz();return;}
    if(s.deadline&&Date.now()>=s.deadline){finishQuiz(true);return;}
    const q=questionMap.get(s.ids[s.index]);if(!q)return;
    const checked=!!s.checked[q.id]&&s.mode==='practice',answer=s.answers[q.id];
    main.innerHTML=heading(s.mode==='simulation'?'Simulasi mandiri':'Latihan belajar',`Cakupan: ${moduleMap.get(s.track)?.title||trackName(s.track)}. `+(s.mode==='simulation'?'Pembahasan akan terbuka setelah sesi berakhir. Tandai soal yang masih meragukan.':'Pilih jawaban, lalu periksa alasan dan rujukan sebelum melanjutkan.'),`<button class="button button-outline compact" data-action="quiz-setup">Pengaturan sesi</button>`)+
      `<div class="quiz-layout"><div class="quiz-main"><article class="quiz-card"><div class="question-top"><div class="question-meta"><strong>Soal ${s.index+1} / ${s.ids.length}</strong>${badge(q.track)}${q.type==='case'?'<span class="badge case">Kasus</span>':''}</div><button class="button button-outline compact flag-button ${s.flagged[q.id]?'selected':''}" data-action="flag-question" aria-pressed="${!!s.flagged[q.id]}">${icon('flag')}${s.flagged[q.id]?'Ditandai':'Ragu-ragu'}</button></div><p class="small muted" style="margin-bottom:14px">${esc(moduleMap.get(q.moduleId)?.title||'')}</p><h2 class="question-text">${esc(q.question)}</h2><div class="answer-options" role="group" aria-label="Pilihan jawaban">${q.options.map((opt,i)=>`<button class="answer-option ${answer===i?'selected':''} ${checked&&i===q.answer?'correct':''} ${checked&&answer===i&&i!==q.answer?'incorrect':''}" data-action="answer" data-index="${i}" aria-pressed="${answer===i}" ${checked?'disabled':''}><span class="answer-letter">${String.fromCharCode(65+i)}</span><span>${esc(opt)}</span>${checked&&i===q.answer?`<span class="correct-icon">${icon('check')}</span>`:''}</button>`).join('')}</div>${checked?feedbackHTML(q,answer):''}<div class="question-actions"><button class="button button-outline" data-action="previous-question" ${s.index===0?'disabled':''}>Sebelumnya</button><div class="right-actions">${s.mode==='practice'&&!checked?`<button class="button button-primary" data-action="check-answer" ${answer===undefined?'disabled':''}>Periksa jawaban</button>`:''}${s.index<s.ids.length-1?'<button class="button button-outline" data-action="next-question">Selanjutnya</button>':'<button class="button button-primary" data-action="finish-quiz">Selesaikan sesi</button>'}</div></div><p class="question-disclaimer">Contoh soal latihan buatan berdasarkan modul; bukan bank soal resmi LSPPI.</p></article></div><aside class="quiz-aside"><div class="quiz-status"><h3>${s.mode==='simulation'?'Waktu tersisa':'Waktu belajar'}</h3><div class="timer" id="quiz-timer">00:00</div><span class="timer-note">${s.mode==='simulation'?'Sesi berakhir saat waktu habis':'Tanpa batas waktu'}</span><div class="quiz-counts"><strong>${Object.keys(s.answers).length}</strong> dijawab · <strong>${s.ids.filter(id=>s.flagged[id]).length}</strong> ragu</div></div><div class="quiz-status"><h3>Navigasi soal</h3><div class="question-grid">${s.ids.map((id,i)=>`<button class="question-number ${s.answers[id]!==undefined?'answered':''} ${i===s.index?'current':''} ${s.flagged[id]?'flagged':''}" data-action="jump-question" data-index="${i}" aria-label="Soal ${i+1}${s.answers[id]!==undefined?', sudah dijawab':''}${s.flagged[id]?', ragu-ragu':''}" ${i===s.index?'aria-current="true"':''}>${i+1}</button>`).join('')}</div><div class="grid-legend"><span><i class="legend-square"></i>Dijawab</span><span><i class="legend-square flag"></i>Ragu-ragu</span></div><button class="button button-outline" data-action="finish-quiz">Selesaikan sesi</button></div></aside></div>`;
    tick();
  }
  function feedbackHTML(q,answer) {
    const correct=answer===q.answer;
    return `<section class="feedback ${correct?'':'wrong'}" aria-live="polite"><h3>${icon(correct?'checkCircle':'info')} ${correct?'Jawaban tepat':'Mari periksa alasannya'}</h3><p><strong>${String.fromCharCode(65+q.answer)}. ${esc(q.options[q.answer])}</strong></p><p>${esc(q.explanation)}</p>${q.evidenceQuote?`<blockquote class="evidence-quote">“${esc(q.evidenceQuote)}”</blockquote>`:''}<div class="ref-note">Rujukan modul</div>${refs(q.track,q.pages)}</section>`;
  }
  function finishQuiz(expired=false) {
    const s=state.session;if(!s||s.finishedAt)return;
    const unanswered=s.ids.filter(id=>s.answers[id]===undefined).length;
    if(!expired&&!window.confirm(unanswered?`Masih ada ${unanswered} soal belum dijawab. Selesaikan sesi dan lihat hasil?`:'Selesaikan sesi dan tampilkan pembahasan?'))return;
    s.finishedAt=Date.now();s.expired=expired;
    const result=sessionScore(s);
    state.history.unshift({id:s.id,track:s.track,mode:s.mode,date:s.finishedAt,...result});state.history=state.history.slice(0,30);
    state.reviewFilter='wrong';persistSession();persist();
    if(state.view==='quiz'){renderQuizResults();window.scrollTo({top:0,behavior:'instant'});}
    if(expired)toast('Waktu simulasi habis. Jawaban tersimpan dan hasil sudah tersedia.');
  }
  function renderQuizResults() {
    const s=state.session;if(!s){renderQuizSetup();return;}
    const result=sessionScore(s),pass=result.score>=THRESHOLD;
    const breakdown=new Map();s.ids.forEach(id=>{const q=questionMap.get(id);if(!breakdown.has(q.moduleId))breakdown.set(q.moduleId,{right:0,total:0});const b=breakdown.get(q.moduleId);b.total++;if(s.answers[id]===q.answer)b.right++;});
    let review=s.ids.map(id=>questionMap.get(id));
    if(state.reviewFilter==='wrong')review=review.filter(q=>s.answers[q.id]!==q.answer);
    if(state.reviewFilter==='flagged')review=review.filter(q=>s.flagged[q.id]);
    main.innerHTML=heading('Hasil dan pembahasan','Gunakan hasil ini untuk menentukan bagian yang perlu dipelajari kembali.',`<button class="button button-primary compact" data-action="new-quiz">${icon('quiz')}Latihan baru</button>`)+
      `<section class="score-panel"><div class="score-ring" style="--score:${result.score}%"><div class="score-ring-inner"><strong>${result.score}</strong><small>dari 100</small></div></div><div><div class="eyebrow" style="color:#8ce0c8;margin-bottom:8px">${s.mode==='simulation'?'Simulasi mandiri':'Latihan belajar'}</div><h2>${pass?'Target latihan tercapai':'Ada materi untuk dikuatkan'}</h2><p>${pass?`Anda mencapai target pribadi ${THRESHOLD}/100 pada sesi ini. Ulangi dengan pertanyaan lain dan periksa pemahaman per unit.`:`Target pribadi Anda ${THRESHOLD}/100. Mulai dari unit dengan nilai paling rendah, baca rujukannya, lalu coba sesi baru.`} Hasil ini bukan keputusan kelulusan resmi.</p><div class="score-stats"><span><strong>${result.right}</strong> benar</span><span><strong>${result.total-result.right-result.unanswered}</strong> salah</span><span><strong>${result.unanswered}</strong> belum dijawab</span><span>${formatDuration((s.finishedAt-s.startedAt)/1000)}</span></div></div></section>
      ${s.expired?`<div class="info-banner warning">${icon('clock')}<p>Simulasi selesai karena waktu habis. Soal yang belum dijawab dihitung belum benar pada skor latihan.</p></div>`:''}
      <div class="section-heading"><h2>Pemahaman per unit</h2></div><div class="score-breakdown">${[...breakdown.entries()].sort((a,b)=>a[1].right/a[1].total-b[1].right/b[1].total).map(([id,b])=>{const percent=Math.round(b.right/b.total*1000)/10;return `<div class="score-unit"><div class="score-unit-title"><span>${esc(moduleMap.get(id)?.title||id)}</span><strong>${percent}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%;background:${percent>=THRESHOLD?'#36b491':'#dfa957'}"></div></div><small>${b.right}/${b.total} benar · <button class="text-button" style="font-size:inherit" data-action="module" data-id="${esc(id)}">Pelajari kembali</button></small></div>`;}).join('')}</div>
      <div class="section-heading"><h2>Pembahasan soal</h2><span class="small muted">${review.length} ditampilkan</span></div><div class="filter-row">${[['wrong','Salah / belum dijawab'],['flagged','Ditandai ragu'],['all','Semua soal']].map(([v,label])=>`<button class="chip-button ${state.reviewFilter===v?'active':''}" data-action="review-filter" data-filter="${v}">${label}</button>`).join('')}<span class="spacer"></span><button class="text-button" data-action="copy-score">${icon('copy')} Salin hasil</button></div>
      ${review.length?review.map(q=>reviewHTML(q,s)).join(''):empty(state.reviewFilter==='wrong'?'Semua jawaban pada sesi ini tepat':'Tidak ada soal dalam filter ini',state.reviewFilter==='wrong'?'Lihat semua pembahasan untuk menguatkan alasan di balik setiap jawaban.':'Pilih filter lain untuk melihat pembahasan.','checkCircle')}`;
  }
  function reviewHTML(q,s) {
    const answer=s.answers[q.id],correct=answer===q.answer,number=s.ids.indexOf(q.id)+1;
    return `<article class="review-card"><div class="review-header"><div><span class="badge ${correct?'success':'warning'}">${correct?'Benar':answer===undefined?'Belum dijawab':'Belum tepat'}</span>${badge(q.track)}</div><span class="tiny muted">Soal ${number}</span></div><h3>${esc(q.question)}</h3><div class="review-answer ${correct?'right':'wrong'}"><strong>Jawaban Anda</strong><span>${answer===undefined?'Belum dijawab':`${String.fromCharCode(65+answer)}. ${esc(q.options[answer])}`}</span></div><div class="review-answer right"><strong>Jawaban tepat</strong><span>${String.fromCharCode(65+q.answer)}. ${esc(q.options[q.answer])}</span></div><p class="review-explanation">${esc(q.explanation)}</p>${q.evidenceQuote?`<blockquote class="evidence-quote">“${esc(q.evidenceQuote)}”</blockquote>`:''}${refs(q.track,q.pages)}</article>`;
  }
  function historyHTML() {
    return `<section class="panel"><h2>Riwayat belajar di perangkat ini</h2><div class="table-scroll"><table class="history-table"><thead><tr><th>Tanggal</th><th>Cakupan</th><th>Mode</th><th>Benar</th><th>Skor</th></tr></thead><tbody>${state.history.slice(0,10).map(h=>`<tr><td>${esc(new Date(h.date).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}))}</td><td>${esc(moduleMap.get(h.track)?.title||trackName(h.track))}</td><td>${h.mode==='simulation'?'Simulasi':'Latihan'}</td><td>${h.right}/${h.total}</td><td><span class="badge ${h.score>=THRESHOLD?'success':'warning'}"><strong>${h.score}/100</strong></span></td></tr>`).join('')}</tbody></table></div><p class="tiny muted" style="margin:14px 0 0">Riwayat ini tersimpan di browser. Mode privat atau penghapusan data browser dapat menghapusnya.</p></section>`;
  }
  function formatDuration(seconds) {const n=Math.max(0,Math.floor(seconds)),m=Math.floor(n/60),s=n%60;return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;}
  function tick() {
    const s=state.session;if(!s||s.finishedAt)return;
    if(s.deadline&&Date.now()>=s.deadline){finishQuiz(true);return;}
    const el=document.getElementById('quiz-timer');if(el){const seconds=s.deadline?(s.deadline-Date.now())/1000:(Date.now()-s.startedAt)/1000;el.textContent=formatDuration(seconds);el.classList.toggle('low',!!s.deadline&&seconds<300);}
  }

  function flashPool() {return filtered(cards).filter(c=>(state.flashModule==='all'||c.moduleId===state.flashModule)&&(!state.flashUnknown||!state.knownCards[c.id]));}
  function resetFlash(shuffled=false) {state.flashOrder=(shuffled?shuffle(flashPool()):flashPool()).map(c=>c.id);state.flashIndex=0;state.flashRevealed=false;}
  function renderCards() {
    const pool=flashPool();
    if(!state.flashOrder.length||state.flashOrder.some(id=>!pool.some(c=>c.id===id))||state.flashOrder.length!==pool.length)resetFlash();
    const c=cardMap.get(state.flashOrder[state.flashIndex]),known=filtered(cards).filter(c=>state.knownCards[c.id]).length,total=filtered(cards).length;
    main.innerHTML=heading('Kartu ingatan','Uji kemampuan mengingat sebelum melihat jawaban. Ulangi konsep yang masih terasa samar.')+
      `<div class="filter-row"><label for="flash-module">Unit</label><select id="flash-module"><option value="all">Seluruh unit ${esc(trackShort(state.track))}</option>${filtered(modules).map(m=>`<option value="${esc(m.id)}" ${state.flashModule===m.id?'selected':''}>${esc(m.title)}</option>`).join('')}</select><span class="spacer"></span><button class="chip-button ${state.flashUnknown?'active':''}" data-action="flash-unknown">Belum dikuasai</button><button class="chip-button" data-action="shuffle-cards">${icon('shuffle')}Acak</button></div>
      ${c?`<div class="flash-layout"><div class="flash-progress"><span>Kartu <strong>${state.flashIndex+1}</strong> dari ${state.flashOrder.length}</span>${badge(c.track)}</div><div class="flash-card ${state.flashRevealed?'revealed':''}" role="button" tabindex="0" data-action="flip-card" aria-label="${state.flashRevealed?'Tampilkan pertanyaan':'Balik kartu untuk melihat jawaban'}"><span class="flash-label">${state.flashRevealed?'Jawaban & rujukan':'Ingat kembali'}</span><h2>${esc(state.flashRevealed?c.back:c.front)}</h2>${state.flashRevealed?refs(c.track,c.pages):''}<span class="flash-hint">${state.flashRevealed?'Klik untuk kembali ke pertanyaan':'Pikirkan jawabannya, lalu klik untuk membalik'}</span></div><div class="flash-controls"><button class="button button-outline" data-action="previous-card" ${state.flashIndex===0?'disabled':''}>Sebelumnya</button><button class="button ${state.knownCards[c.id]?'button-teal':'button-soft'}" data-action="know-card">${icon('checkCircle')}${state.knownCards[c.id]?'Sudah dikuasai':'Tandai dikuasai'}</button><button class="button button-outline" data-action="next-card" ${state.flashIndex===state.flashOrder.length-1?'disabled':''}>Selanjutnya</button></div><div class="flash-bottom">${known} dari ${total} kartu sudah ditandai dikuasai. <br>${esc(moduleMap.get(c.moduleId)?.title||'')}</div></div>`:empty(state.flashUnknown?'Semua kartu pada filter ini telah ditandai dikuasai':'Tidak ada kartu untuk filter ini','Ubah filter unit atau pelajari kembali seluruh kartu.','cards','<button class="button button-outline" data-action="flash-all">Lihat semua kartu</button>')}`;
    document.getElementById('flash-module').addEventListener('change',e=>{state.flashModule=e.target.value;resetFlash();renderCards();});
    main.querySelector('.flash-card')?.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){if(e.target.closest('.ref-button'))return;e.preventDefault();state.flashRevealed=!state.flashRevealed;renderCards();main.querySelector('.flash-card')?.focus();}});
  }
  function renderGuide() {
    const guide=DATA.examGuide||{},verified=guide.verified||[],unverified=guide.unverified||[],tips=guide.tips||[];
    const observations=(DATA.observations||[]).map(o=>typeof o==='string'?o:JSON.stringify(o));
    main.innerHTML=heading('Panduan ujian & cara belajar','Pisahkan informasi resmi, contoh latihan, dan hal yang masih perlu dipastikan pada undangan peserta.')+
      `<div class="process-steps"><div class="process-step">${icon('book')}<h3>Pahami unit kompetensi</h3><p>Mulai dari empat unit bersama, kemudian dalami pengelolaan TI atau SDM sesuai skema yang diikuti.</p></div><div class="process-step">${icon('quiz')}<h3>Latih konsep dan kasus</h3><p>Jelaskan alasan pilihan jawaban. Gunakan mode simulasi untuk berlatih mengatur waktu dan menandai keraguan.</p></div><div class="process-step">${icon('file')}<h3>Periksa bukti halaman</h3><p>Buka rujukan saat pembahasan. Catat istilah, angka, dan perbedaan konsep yang mudah tertukar.</p></div></div>
      <div class="guide-grid"><div><section class="panel"><div class="eyebrow">Berdasarkan sumber resmi</div><h2>Yang berhasil diverifikasi</h2>${verified.length?verified.map(v=>`<article class="guide-item"><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p>${v.url?`<a href="${safeURL(v.url)}" target="_blank" rel="noopener noreferrer">Buka sumber resmi</a>`:''}</article>`).join(''):'<p class="muted">Lihat daftar unit pada halaman PDF 2 dari masing-masing modul. Informasi tambahan mengikuti panduan dan undangan resmi peserta.</p>'}</section><section class="panel"><h2>Alur tanya soal di ChatGPT</h2><ol class="guide-list"><li>Kirim teks atau foto soal simulasi yang terbaca, beserta seluruh pilihan jawabannya.</li><li>Sebutkan subbidang TI atau SDM. Jika perlu, gunakan “Cari rujukan” lalu “Salin untuk ChatGPT”.</li><li>Minta format: <strong>opsi + isi jawaban, alasan, modul, halaman PDF, dan halaman buku</strong>.</li><li>Jika pilihan ambigu atau berbeda dengan buku, periksa kutipan sumber sebelum menyimpulkan.</li></ol><div class="info-banner" style="margin:20px 0 0">${icon('info')}<p>Simpan percakapan dan tautan pusat belajar ini. Pemahaman sumber dapat diperiksa ulang dari modul, bukan bergantung pada ingatan percakapan semata.</p></div></section></div><div><section class="panel"><div class="eyebrow" style="color:#a97925">Perlu konfirmasi peserta</div><h2>Jangan diasumsikan resmi</h2><ul class="guide-list">${(unverified.length?unverified:['Jumlah soal, durasi, distribusi bobot tiap unit, dan ambang kelulusan mengikuti ketentuan ujian peserta.','Target 80/100 di aplikasi adalah target pribadi untuk latihan.','Soal aplikasi ini merupakan latihan buatan berdasarkan modul, bukan soal resmi atau bocoran ujian.']).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section><section class="panel"><h2>Strategi belajar terarah</h2><ul class="guide-list">${(tips.length?tips:['Pelajari alasan jawaban, tidak hanya huruf pilihannya.','Ulangi unit dengan skor paling rendah dan buka halaman sumbernya.','Gunakan kartu ingatan untuk istilah dan urutan langkah yang mudah tertukar.','Lakukan simulasi baru setelah memahami kesalahan sesi sebelumnya.']).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section></div></div>
      <section class="panel"><h2>Panduan yang bisa disimpan</h2><p>Unduh versi Markdown lengkap untuk dibaca, dicetak, atau digunakan sebagai rujukan diskusi berikutnya.</p><div class="source-actions"><a class="button button-outline compact" href="STUDY_TI.md" download>Unduh panduan TI</a><a class="button button-outline compact" href="STUDY_SDM.md" download>Unduh panduan SDM</a><a class="button button-outline compact" href="BLUEPRINT.md" download>Unduh kisi-kisi belajar</a><a class="button button-outline compact" href="SOURCE_MAP.md" download>Unduh indeks halaman</a></div></section>
      ${observations.length?`<section class="panel"><div class="eyebrow" style="color:#a97925">Catatan pembacaan modul</div><h2>Hal yang perlu diperhatikan</h2><ul class="guide-list">${observations.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="guide-footnote" style="margin-top:18px">Jika terdapat ketidakkonsistenan pada contoh atau angka, jadikan halaman sumber sebagai bahan konfirmasi kepada penyelenggara. Ringkasan tidak mengubah teks asli modul.</p></section>`:''}
      <section class="panel"><h2>Sumber belajar</h2><div class="glossary-list">${['ti','sdm'].map(t=>`<article class="glossary-item">${badge(t)}<h3 style="margin-top:11px">${esc(SOURCE[t]?.title||trackName(t))}</h3><p>${SOURCE[t]?.pageCount||'?'} halaman PDF · nomor buku mulai pada PDF 4.</p>${refs(t,[2,3])}<button class="text-button" style="margin-top:14px" data-action="attach-pdf" data-track="${t}">${state.pdfs[t]?'Ganti PDF lokal':'Hubungkan PDF asli'}</button></article>`).join('')}</div><p class="guide-footnote" style="margin-top:18px">Versi materi ${esc(DATA.meta?.version||'1')} · Disiapkan ${esc(DATA.meta?.generated||'2026-11-19')}. PDF yang dipilih hanya digunakan di perangkat ini.</p></section>`;
  }

  // Original PDFs stay in this browser. The content checksum prevents cross-document citations.
  let pdfDBPromise;
  function pdfDB() {
    if(!window.indexedDB)return Promise.reject(new Error('Penyimpanan PDF tidak tersedia'));
    if(!pdfDBPromise)pdfDBPromise=new Promise((resolve,reject)=>{const req=indexedDB.open('k5-study-source-files',1);req.onupgradeneeded=()=>req.result.createObjectStore('pdfs');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
    return pdfDBPromise;
  }
  async function dbGet(track) {const db=await pdfDB();return new Promise((resolve,reject)=>{const tx=db.transaction('pdfs','readonly'),r=tx.objectStore('pdfs').get(track);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
  async function dbPut(track,value) {const db=await pdfDB();return new Promise((resolve,reject)=>{const tx=db.transaction('pdfs','readwrite');if(value)tx.objectStore('pdfs').put(value,track);else tx.objectStore('pdfs').delete(track);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});}
  function setPDF(track,blob) {if(state.pdfUrls[track])URL.revokeObjectURL(state.pdfUrls[track]);state.pdfs[track]=blob;state.pdfUrls[track]=URL.createObjectURL(blob);}
  async function restorePDFs() {
    await Promise.all(['ti','sdm'].map(async track=>{try{const stored=await dbGet(track);if(stored?.blob&&stored.sha256===SOURCE[track]?.sha256)setPDF(track,stored.blob);}catch{/* Browser may disallow persistent PDF storage. */}}));
    if(document.getElementById('manage-dialog').open)renderSourceManager();
    if(document.getElementById('source-dialog').open)renderSourceDialog();
  }
  async function attachPDF(track,file) {
    if(!file)return;
    if(file.size>80*1024*1024){toast('File terlalu besar. Pilih PDF modul asli yang diberikan.');return;}
    toast('Memeriksa kecocokan PDF dengan sumber materi…');
    try {
      const buffer=await file.arrayBuffer();
      const prefix=new TextDecoder().decode(buffer.slice(0,5));if(prefix!=='%PDF-')throw new Error('File yang dipilih bukan PDF yang valid.');
      if(!crypto.subtle)throw new Error('Verifikasi PDF membutuhkan HTTPS atau localhost. Buka versi website yang diterbitkan.');
      const digest=await crypto.subtle.digest('SHA-256',buffer),hash=[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
      const expected=SOURCE[track]?.sha256;
      if(!expected)throw new Error('Checksum sumber belum tersedia; PDF belum dapat diverifikasi.');
      if(hash!==expected)throw new Error(`PDF tidak cocok dengan modul ${trackName(track)} yang menjadi sumber. Pilih file asli yang diberikan, bukan versi yang diubah atau dikompresi.`);
      const blob=new Blob([buffer],{type:'application/pdf'});setPDF(track,blob);
      let saved=true;try{await dbPut(track,{blob,sha256:hash,name:file.name});}catch{saved=false;}
      toast(saved?`PDF ${trackShort(track)} terhubung dan tersimpan di browser ini.`:`PDF ${trackShort(track)} terhubung untuk sesi ini. Penyimpanan browser tidak tersedia.`);
      if(document.getElementById('manage-dialog').open)renderSourceManager();
      if(document.getElementById('source-dialog').open)renderSourceDialog();
    } catch(error){toast(error.message||'PDF tidak dapat dibaca. Coba pilih kembali file aslinya.');}
    document.getElementById(`pdf-input-${track}`).value='';
  }
  function showDialog(id) {const d=document.getElementById(id);if(!d.open)d.showModal();}
  function renderSourceManager() {
    document.getElementById('manage-dialog-content').innerHTML=`<div class="dialog-header"><div><div class="eyebrow" style="margin-bottom:5px">Dokumen rujukan</div><h2 id="manage-dialog-title">Hubungkan PDF sumber</h2><p>Pilih kedua file asli yang diberikan untuk membuka halaman rujukan langsung.</p></div><button class="icon-button" data-action="close-dialog" data-dialog="manage-dialog" aria-label="Tutup">${icon('close')}</button></div><div class="dialog-body"><div class="info-banner">${icon('info')}<p>PDF tetap berada di browser perangkat ini. File diperiksa agar nomor rujukan cocok dengan versi modul yang dipelajari.</p></div>${['ti','sdm'].map(t=>`<div class="manage-source-card">${badge(t)}<h3>${esc(SOURCE[t]?.title||trackName(t))}</h3><p>${esc(SOURCE[t]?.pdfName||'Pilih PDF materi pendalaman sertifikasi K5')} · ${SOURCE[t]?.pageCount||'?'} halaman</p><div class="source-status ${state.pdfs[t]?'attached':''}">${icon(state.pdfs[t]?'checkCircle':'file')}${state.pdfs[t]?'PDF cocok dan sudah terhubung':'Belum terhubung di perangkat ini'}</div><div class="source-buttons"><button class="button ${state.pdfs[t]?'button-outline':'button-primary'} compact" data-action="attach-pdf" data-track="${t}">${icon('upload')}${state.pdfs[t]?'Ganti PDF':'Pilih PDF asli'}</button>${state.pdfs[t]?`<button class="button button-soft compact" data-action="source" data-track="${t}" data-page="2">Lihat daftar unit</button><button class="text-button" data-action="remove-pdf" data-track="${t}">Lepaskan PDF</button>`:''}</div></div>`).join('')}<p class="tiny muted" style="margin:14px 0 0">Di perangkat atau browser lain, pilih PDF kembali. Menghapus data browser akan menghapus salinan lokal PDF dan progres belajar.</p></div>`;
  }
  function openSource(track,page) {
    if(!['ti','sdm'].includes(track))track=sourceTrack(track);
    state.sourceTrack=track;state.sourcePage=Math.max(1,Math.min(Number(page)||1,SOURCE[track]?.pageCount||999));
    renderSourceDialog();showDialog('source-dialog');
  }
  function renderSourceDialog() {
    const t=state.sourceTrack,n=state.sourcePage,p=pageMap.get(`${t}:${n}`),attached=!!state.pdfs[t];
    const related=topics.filter(x=>(x.track===t||x.track==='common')&&(x.pages||[]).includes(n));
    const summary=p?.summary||related.map(x=>x.summary).join(' ')||'Halaman ini dapat diperiksa langsung pada PDF sumber.';
    const pdfURL=attached?`${state.pdfUrls[t]}#page=${n}&view=FitH`:'';
    const count=SOURCE[t]?.pageCount||1;
    document.getElementById('source-dialog-content').innerHTML=`<div class="dialog-header"><div><div class="eyebrow" style="margin-bottom:5px">${esc(trackName(t))}</div><h2 id="source-dialog-title">${esc(refLabel(t,n))}</h2><p>${esc(SOURCE[t]?.title||'Materi pendalaman sertifikasi K5')}</p></div><button class="icon-button" data-action="close-dialog" data-dialog="source-dialog" aria-label="Tutup rujukan">${icon('close')}</button></div><div class="dialog-body"><div class="source-summary"><h3 class="source-page-title">${esc(p?.title||related[0]?.title||'Halaman sumber')}</h3><p>${esc(summary)}</p><small>Ringkasan halaman untuk navigasi. Periksa PDF asli untuk teks, diagram, dan tabel lengkap.</small></div><div class="source-actions">${attached?`<a class="button button-primary compact" href="${esc(pdfURL)}" target="_blank" rel="noopener">${icon('file')}Buka PDF halaman ${n}</a>`:`<button class="button button-primary compact" data-action="attach-pdf" data-track="${t}">${icon('upload')}Pilih PDF ${trackShort(t)} asli</button>`}<button class="button button-outline compact" data-action="copy-source">${icon('copy')}Salin rujukan</button></div>${attached?`<iframe class="pdf-frame" src="${esc(pdfURL)}" title="PDF ${esc(trackName(t))}, halaman ${n}"></iframe><p class="source-verification">PDF cocok dengan sumber. Jika pembaca pada HP tidak melompat otomatis, masukkan halaman <strong>${n}</strong> di pembaca PDF.</p>`:`<div class="info-banner" style="margin-bottom:0">${icon('info')}<p>Hubungkan PDF asli sekali untuk membuka halaman lengkap. Tanpa PDF, ringkasan dan nomor rujukan tetap dapat digunakan.</p></div>`}<div class="source-footer"><button class="button button-outline" data-action="source-prev" ${n<=1?'disabled':''}>Sebelumnya</button><label class="tiny muted" for="source-page-jump">PDF <input id="source-page-jump" type="number" min="1" max="${count}" value="${n}" style="width:62px;border:1px solid #cfd8e4;border-radius:6px;padding:5px 6px;font-size:inherit"> / ${count}</label><button class="button button-outline" data-action="source-next" ${n>=count?'disabled':''}>Selanjutnya</button></div></div>`;
    document.getElementById('source-page-jump').addEventListener('change',e=>openSource(t,Number(e.target.value)));
  }

  document.addEventListener('click',async e=>{
    const nav=e.target.closest('[data-nav]');
    if(nav){e.preventDefault();if(nav.dataset.nav==='quiz')state.showSetup=false;navigate(nav.dataset.nav);return;}
    const b=e.target.closest('[data-action]');if(!b||b.disabled)return;
    const a=b.dataset.action,id=b.dataset.id;
    if(a==='source'){e.stopPropagation();openSource(b.dataset.track,Number(b.dataset.page));return;}
    if(a==='close-dialog'){document.getElementById(b.dataset.dialog)?.close();return;}
    if(a==='open-sources'){renderSourceManager();showDialog('manage-dialog');return;}
    if(a==='attach-pdf'){document.getElementById(`pdf-input-${b.dataset.track}`)?.click();return;}
    if(a==='remove-pdf'){const t=b.dataset.track;if(state.pdfUrls[t])URL.revokeObjectURL(state.pdfUrls[t]);delete state.pdfs[t];delete state.pdfUrls[t];try{await dbPut(t,null);}catch{}renderSourceManager();toast(`PDF ${trackShort(t)} dilepaskan dari browser.`);return;}
    if(a==='source-prev'){openSource(state.sourceTrack,state.sourcePage-1);return;}
    if(a==='source-next'){openSource(state.sourceTrack,state.sourcePage+1);return;}
    if(a==='copy-source'){const p=pageMap.get(`${state.sourceTrack}:${state.sourcePage}`);copyText(`${SOURCE[state.sourceTrack]?.title||trackName(state.sourceTrack)}\n${refLabel(state.sourceTrack,state.sourcePage)}\n${p?.title||''}\nRingkasan: ${p?.summary||''}\nRujukan angka halaman untuk diperiksa pada PDF asli.`);return;}
    if(a==='print'){window.print();return;}
    if(a==='module'){state.bookmarkOnly=false;navigate('module',{moduleId:id});return;}
    if(a==='toggle-bookmarks'){state.bookmarkOnly=!state.bookmarkOnly;render();return;}
    if(a==='toggle-index'){const el=document.getElementById('page-index-content');el.hidden=!el.hidden;b.textContent=el.hidden?'Tampilkan indeks':'Sembunyikan indeks';b.setAttribute('aria-expanded',String(!el.hidden));return;}
    if(a==='complete-topic'||a==='bookmark-topic'){
      const group=a==='complete-topic'?'completed':'bookmarks';state[group][id]=!state[group][id];persist();updateChrome();
      const detail=b.closest('details'),wasOpen=detail?.open,m=moduleMap.get(state.moduleId),t=topicMap.get(id);
      if(detail&&m&&t){const holder=document.createElement('div');holder.innerHTML=topicHTML(t,m,1);const replacement=holder.firstElementChild;replacement.open=wasOpen;detail.replaceWith(replacement);}else render();return;
    }
    if(a==='search-topic'){navigate('search',{query:topicMap.get(id)?.title||''});return;}
    if(a==='open-topic'){const t=topicMap.get(id);if(t){state.bookmarkOnly=false;navigate('module',{moduleId:t.moduleId});const el=[...main.querySelectorAll('[data-topic-id]')].find(x=>x.dataset.topicId===id);if(el){el.open=true;el.scrollIntoView({block:'start',behavior:'smooth'});}}return;}
    if(a==='example-search'){state.search=b.dataset.query;document.getElementById('search-input').value=state.search;state.searchLimit=20;renderSearchResults();return;}
    if(a==='more-results'){state.searchLimit+=20;renderSearchResults();return;}
    if(a==='copy-context'){copyContext();return;}
    if(a==='quiz-module'){state.quizFilter=id;state.showSetup=true;navigate('quiz');return;}
    if(a==='quiz-mode'){state.quizMode=b.dataset.mode;renderQuizSetup();return;}
    if(a==='quiz-setup'){state.showSetup=true;renderQuizSetup();return;}
    if(a==='resume-quiz'){state.showSetup=false;renderQuiz();return;}
    if(a==='discard-quiz'){if(window.confirm('Hapus sesi ini? Riwayat sesi yang sudah selesai tetap tersimpan.')){state.session=null;persistSession();renderQuizSetup();}return;}
    if(a==='start-quiz'){startQuiz();return;}
    if(a==='new-quiz'){state.showSetup=true;renderQuizSetup();window.scrollTo({top:0,behavior:'instant'});return;}
    if(a==='review-filter'){state.reviewFilter=b.dataset.filter;const y=window.scrollY;renderQuizResults();window.scrollTo({top:y,behavior:'instant'});return;}
    if(a==='copy-score'){const s=state.session,r=sessionScore(s);copyText(`Hasil ${s.mode==='simulation'?'simulasi':'latihan'} K5 Study Desk\nCakupan: ${moduleMap.get(s.track)?.title||trackName(s.track)}\nSkor: ${r.score}/100; target pribadi: ${THRESHOLD}/100\nBenar: ${r.right}/${r.total}; belum dijawab: ${r.unanswered}\nSoal yang perlu dibahas:\n${s.ids.filter(id=>s.answers[id]!==questionMap.get(id).answer).map(id=>{const q=questionMap.get(id);return `- ${q.question}\n  Jawaban benar: ${q.options[q.answer]}. Rujukan: ${q.pages.map(p=>refLabel(sourceTrack(q.track),p)).join('; ')}`;}).join('\n')}\nLatihan buatan berdasarkan modul; bukan hasil ujian resmi.`);return;}
    if(['answer','check-answer','flag-question','previous-question','next-question','jump-question','finish-quiz'].includes(a)){
      const s=state.session;if(!s||s.finishedAt)return;if(s.deadline&&Date.now()>=s.deadline){finishQuiz(true);return;}
      const q=questionMap.get(s.ids[s.index]);
      if(a==='answer'){if(s.checked[q.id]&&s.mode==='practice')return;s.answers[q.id]=Number(b.dataset.index);}
      if(a==='check-answer'){if(s.answers[q.id]===undefined)return;s.checked[q.id]=true;}
      if(a==='flag-question')s.flagged[q.id]=!s.flagged[q.id];
      if(a==='previous-question')s.index=Math.max(0,s.index-1);
      if(a==='next-question')s.index=Math.min(s.ids.length-1,s.index+1);
      if(a==='jump-question')s.index=Math.max(0,Math.min(s.ids.length-1,Number(b.dataset.index)));
      if(a==='finish-quiz'){finishQuiz();return;}
      persistSession();const y=window.scrollY;renderQuizQuestion();if(a==='answer'||a==='flag-question'||a==='check-answer')window.scrollTo({top:y,behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});return;
    }
    if(a==='flash-unknown'){state.flashUnknown=!state.flashUnknown;resetFlash();renderCards();return;}
    if(a==='shuffle-cards'){resetFlash(true);renderCards();return;}
    if(a==='flash-all'){state.flashUnknown=false;state.flashModule='all';resetFlash();renderCards();return;}
    if(a==='flip-card'){state.flashRevealed=!state.flashRevealed;renderCards();return;}
    if(a==='previous-card'){state.flashIndex=Math.max(0,state.flashIndex-1);state.flashRevealed=false;renderCards();return;}
    if(a==='next-card'){state.flashIndex=Math.min(state.flashOrder.length-1,state.flashIndex+1);state.flashRevealed=false;renderCards();return;}
    if(a==='know-card'){const current=state.flashOrder[state.flashIndex];if(current){state.knownCards[current]=!state.knownCards[current];persist();if(state.flashUnknown)resetFlash();renderCards();}return;}
  });
  document.getElementById('track-select').addEventListener('change',e=>{state.track=e.target.value;state.quizFilter=null;state.bookmarkOnly=false;state.flashModule='all';resetFlash();persist();if(state.view==='module'&&!filtered(modules).some(m=>m.id===state.moduleId))state.view='overview';updateChrome();render();});
  ['ti','sdm'].forEach(t=>document.getElementById(`pdf-input-${t}`).addEventListener('change',e=>attachPDF(t,e.target.files?.[0])));
  ['source-dialog','manage-dialog'].forEach(id=>{const d=document.getElementById(id);d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});});
  window.addEventListener('storage',e=>{if(e.key===SESSION){const latest=readStorage(SESSION,null);if(latest?.id===state.session?.id&&latest.finishedAt&&!state.session.finishedAt){state.session=latest;if(state.view==='quiz')renderQuiz();}}});
  window.addEventListener('visibilitychange',tick);
  window.addEventListener('beforeunload',()=>{persistSession();persist();});
  state.timer=setInterval(tick,1000);
  const initial=decodeURIComponent(location.hash.slice(1));
  if(initial.startsWith('module/')&&moduleMap.has(initial.slice(7))){state.view='module';state.moduleId=initial.slice(7);}
  else if(navItems.some(n=>n[0]===initial))state.view=initial;
  updateChrome();render();restorePDFs();tick();
})();
