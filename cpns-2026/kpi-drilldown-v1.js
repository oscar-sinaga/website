/* Filter-preserving KPI detail explorer. Quota is counted once per source row. */
(function(root){
'use strict';
const norm=v=>String(v??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('id');
const compare=new Intl.Collator('id',{numeric:true,sensitivity:'base'}).compare;
const known=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
const fmt=v=>Number(v).toLocaleString('id-ID');
function summarize(rows){
 const agencies=new Set(),jobs=new Set(),locations=new Set();let quota=0,unknown=0;
 for(const r of rows){if(r.instansi)agencies.add(r.instansi);if(r.jabatan)jobs.add(r.jabatan);if(r.unit)locations.add(r.unit);if(known(r.kuota))quota+=r.kuota;else unknown++;}
 return {count:rows.length,quota:rows.length>0&&rows.length===unknown?null:quota,unknown,agencies:agencies.size,jobs:jobs.size,locations:locations.size};
}
function aggregate(rows,key){
 if(!['instansi','jabatan'].includes(key))throw Error('Pengelompokan tidak dikenal');
 const groups=new Map();for(const row of rows){const value=row[key]||'';if(!groups.has(value))groups.set(value,[]);groups.get(value).push(row);}
 return [...groups].map(([key,items])=>({key,name:key||'Tidak tercantum',rows:items,...summarize(items)}));
}
function queryRows(rows,query){const terms=norm(query).trim().split(/\s+/).filter(Boolean);return rows.filter(r=>{const hay=norm([r.instansi,r.jabatan,r.unit,r.jurusan,r.kategori,r.id].join(' '));return terms.every(t=>hay.includes(t));});}
function csvCell(value){let s=String(value??'');if(/^[\s]*[=+@-]/.test(s)||/^[\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
const API={summarize,aggregate,queryRows,csvCell};
if(typeof module!=='undefined'&&module.exports)module.exports=API;
if(typeof document==='undefined')return;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n;};
const button=(text,fn,cls='button secondary')=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b;};
const money=v=>known(v)?'Rp'+fmt(v):'Tidak tercantum';
const quotaLabel=s=>s.quota==null?'Tidak tercantum':fmt(s.quota)+(s.unknown?' + '+fmt(s.unknown)+' baris belum tercantum':'');
const captions={formasi:'Formasi ditemukan',instansi:'Instansi',jabatan:'Jabatan unik'};
function mount(adapter){
 const area=document.getElementById('kpiArea');if(!area||area.dataset.drilldownMounted)return;
 area.dataset.drilldownMounted='true';
 let context=null,mode='formasi',scopeRows=[],search='',order='quota',page=1,pageSize=25,groupName='',history=[],trigger=null;
 const dialog=el('dialog',null,'kpi-drilldown');dialog.id='kpiDrilldownDialog';dialog.setAttribute('aria-labelledby','kpiDrillTitle');dialog.setAttribute('aria-describedby','kpiDrillContext');
 const header=el('header',null,'kpi-drill-header'),heading=el('div'),title=el('h2');title.id='kpiDrillTitle';
 const close=button('Tutup',()=>dialog.close());close.id='kpiDrillClose';close.autofocus=true;
 heading.append(el('span','RINCIAN HASIL FILTER','eyebrow'),title);header.append(heading,close);
 const intro=el('p',null,'kpi-drill-context');intro.id='kpiDrillContext';
 const filters=el('p',null,'kpi-drill-context');filters.id='kpiDrillFilters';
 const tabs=el('div',null,'kpi-drill-tabs');tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Jenis rincian');
 const tabButtons={};for(const key of Object.keys(captions)){tabButtons[key]=button(captions[key],()=>{mode=key;scopeRows=context.rows;groupName='';history=[];search='';input.value='';page=1;draw();});tabButtons[key].dataset.kpiMode=key;tabs.append(tabButtons[key]);}
 const breadcrumb=el('div',null,'kpi-drill-breadcrumb');
 const metrics=el('div',null,'kpi-drill-metrics');metrics.id='kpiDrillMetrics';
 const controls=el('div',null,'kpi-drill-controls');
 const searchLabel=el('label','Cari dalam daftar ini'),input=el('input');input.type='search';input.id='kpiDrillSearch';input.placeholder='Nama instansi, jabatan, atau lokasi';searchLabel.htmlFor=input.id;searchLabel.append(input);input.addEventListener('input',()=>{search=input.value;page=1;draw();});
 const sortLabel=el('label','Urutkan'),sort=el('select');sort.id='kpiDrillSort';sortLabel.htmlFor=sort.id;sortLabel.append(sort);for(const [v,label] of [['quota','Kuota terbesar'],['name','Nama A–Z'],['count','Jumlah formasi terbesar']])sort.add(new Option(label,v));sort.onchange=()=>{order=sort.value;page=1;draw();};
 const sizeLabel=el('label','Baris per halaman'),size=el('select');size.id='kpiDrillSize';sizeLabel.htmlFor=size.id;sizeLabel.append(size);for(const n of [25,50,100])size.add(new Option(String(n),String(n)));size.onchange=()=>{pageSize=Number(size.value);page=1;draw();};
 const exportButton=button('Ekspor seluruh hasil CSV',()=>download());exportButton.id='kpiDrillExport';controls.append(searchLabel,sortLabel,sizeLabel,exportButton);
 const status=el('p',null,'kpi-drill-status');status.id='kpiDrillStatus';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 const tableBox=el('div',null,'kpi-drill-table-wrap');tableBox.tabIndex=0;tableBox.setAttribute('role','region');tableBox.setAttribute('aria-label','Tabel rincian, geser untuk melihat semua kolom');
 const pager=el('div',null,'kpi-drill-pager'),first=button('Pertama',()=>changePage(1)),prev=button('Sebelumnya',()=>changePage(page-1)),next=button('Berikutnya',()=>changePage(page+1)),last=button('Terakhir',()=>changePage(pageCount())),pageText=el('span');next.id='kpiDrillNext';prev.id='kpiDrillPrev';pager.append(first,prev,pageText,next,last);
 const note=el('p','Kuota adalah kursi pada hasil filter, bukan jumlah pelamar atau peluang lolos. Kualifikasi dan persyaratan lengkap tersedia melalui tombol Rincian.','kpi-drill-context');
 dialog.append(header,intro,filters,tabs,breadcrumb,metrics,controls,status,tableBox,pager,note);document.body.append(dialog);
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
 dialog.addEventListener('close',()=>{if(trigger){trigger.setAttribute('aria-expanded','false');if(trigger.isConnected&&!trigger.disabled)trigger.focus({preventScroll:true});}});
 function selected(){
  let list=mode==='formasi'?queryRows(scopeRows,search):aggregate(scopeRows,mode==='instansi'?'instansi':'jabatan').filter(x=>norm(x.name).includes(norm(search).trim()));
  return list.slice().sort((a,b)=>{const name=x=>mode==='formasi'?[x.instansi,x.jabatan,x.unit,x.id].join(' '):x.name;const q=x=>mode==='formasi'?(known(x.kuota)?x.kuota:-1):(x.quota??-1);return (order==='quota'?q(b)-q(a):order==='count'&&mode!=='formasi'?b.count-a.count:0)||compare(name(a),name(b));});
 }
 function pageCount(){return Math.max(1,Math.ceil(selected().length/pageSize));}
 function changePage(value){page=Math.max(1,Math.min(pageCount(),value));draw();tableBox.scrollTop=0;status.focus({preventScroll:true});}status.tabIndex=-1;
 function drill(group){history.push({mode,scopeRows,search,order,page,groupName});mode='formasi';scopeRows=group.rows;groupName=group.name;search='';input.value='';page=1;draw();title.tabIndex=-1;title.focus({preventScroll:true});}
 function back(){const saved=history.pop();if(!saved)return;({mode,scopeRows,search,order,page,groupName}=saved);input.value=search;sort.value=order;draw();title.focus({preventScroll:true});}
 function draw(){
  title.textContent=groupName?'Formasi: '+groupName:captions[mode]+' — hasil pencarian';
  for(const [key,b] of Object.entries(tabButtons))b.setAttribute('aria-pressed',String(mode===key));
  breadcrumb.replaceChildren();if(history.length)breadcrumb.append(button('← Kembali ke daftar '+(history.at(-1).mode==='instansi'?'instansi':'jabatan'),back));
  const list=selected(),visibleRows=mode==='formasi'?list:list.flatMap(x=>x.rows),summary=summarize(visibleRows);
  metrics.replaceChildren();for(const [label,value] of [['Formasi',fmt(summary.count)],['Kuota',quotaLabel(summary)],['Instansi',fmt(summary.agencies)],['Jabatan unik',fmt(summary.jobs)]]){const card=el('div');card.append(el('span',label),el('strong',value));metrics.append(card);}
  const pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.max(1,Math.min(page,pages));const start=(page-1)*pageSize,part=list.slice(start,start+pageSize);
  status.textContent=list.length?fmt(start+1)+'–'+fmt(start+part.length)+' dari '+fmt(list.length)+' '+(mode==='formasi'?'formasi':mode)+' · seluruh hasil tersedia melalui pencarian, halaman, dan ekspor.':'Tidak ada hasil pada daftar ini. Ubah kata kunci atau filter utama.';
  exportButton.disabled=!list.length;first.disabled=prev.disabled=page===1;next.disabled=last.disabled=page===pages;pageText.textContent='Halaman '+fmt(page)+' / '+fmt(pages);
  const table=el('table',null,'kpi-drill-table');table.append(el('caption',title.textContent,'sr-only'));const thead=el('thead'),tr=el('tr'),tbody=el('tbody');
  const columns=mode==='formasi'?['Jabatan','Instansi','Kuota','Kategori','Unit / penempatan','Kualifikasi pendidikan','Penghasilan dari sumber','Rincian']:['Nama '+(mode==='instansi'?'instansi':'jabatan'),'Formasi','Kuota',mode==='instansi'?'Jabatan unik':'Instansi','Lokasi unik','Daftar formasi'];
  for(const column of columns){const th=el('th',column);th.scope='col';tr.append(th);}thead.append(tr);table.append(thead,tbody);
  for(const item of part){const row=el('tr');if(mode==='formasi'){
    const details=button('Rincian',()=>adapter.detail(item));details.dataset.kpiDetail=item.id;details.setAttribute('aria-label','Rincian '+item.jabatan+' — '+item.instansi+' — '+item.unit);
    const qualifications=el('details'),qSummary=el('summary','Lihat kualifikasi');qualifications.append(qSummary,el('p',item.jurusan||item.qualifications?.map(q=>q.raw).join('; ')||'Tidak tercantum'));
    const income=item.gaji_min==null&&item.gaji_max==null?'Tidak tercantum':money(item.gaji_min)+' – '+money(item.gaji_max);
    appendCells(row,[item.jabatan,item.instansi,known(item.kuota)?fmt(item.kuota):'Tidak tercantum',item.kategori,item.unit,qualifications,income,details]);
   }else{const b=button('Lihat '+fmt(item.count)+' formasi',()=>drill(item));b.dataset.kpiGroup=item.key;b.setAttribute('aria-label','Lihat formasi '+item.name);appendCells(row,[item.name,fmt(item.count),quotaLabel(item),fmt(mode==='instansi'?item.jobs:item.agencies),fmt(item.locations),b]);}
   tbody.append(row);
  }
  if(!part.length){const row=el('tr'),cell=el('td','Tidak ada hasil.');cell.colSpan=columns.length;row.append(cell);tbody.append(row);}tableBox.replaceChildren(table);
 }
 function appendCells(row,values){values.forEach((v,i)=>{const cell=el(i===0?'th':'td');if(i===0)cell.scope='row';if(v instanceof Node)cell.append(v);else cell.textContent=v==null||v===''?'Tidak tercantum':String(v);row.append(cell);});}
 function download(){
  const list=selected();if(!list.length)return;
  const fields=mode==='formasi'?['id','instansi','jabatan','kuota','kategori','unit','jurusan','usia_min','usia_max','gaji_min','gaji_max','str','source']:['name','count','quota','unknown','agencies','jobs','locations'];
  const header=mode==='formasi'?fields:['nama','jumlah_formasi','kuota_diketahui','baris_kuota_tidak_tercantum','instansi_unik','jabatan_unik','lokasi_unik'];
  const content='\ufeff'+[header.map(csvCell).join(','),...list.map(r=>fields.map(k=>csvCell(r[k])).join(','))].join('\r\n');
  const url=URL.createObjectURL(new Blob([content],{type:'text/csv;charset=utf-8'})),a=el('a');a.href=url;a.download='rincian-'+mode+'-'+context.source+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 const cards=[];
 for(const [id,key] of [['kQuota','formasi'],['kRows','formasi'],['kAgencies','instansi'],['kJobs','jabatan']]){
  const value=document.getElementById(id),old=value?.closest('.kpi');if(!old)continue;
  const card=el('button',null,old.className+' kpi-link');card.type='button';while(old.firstChild)card.append(old.firstChild);card.setAttribute('aria-label','Lihat rincian '+(id==='kQuota'?'kuota hasil pencarian':captions[key].toLocaleLowerCase('id')));card.setAttribute('aria-haspopup','dialog');card.setAttribute('aria-controls',dialog.id);card.setAttribute('aria-expanded','false');card.dataset.kpiOpen=key;card.dataset.kpiId=id;
  card.append(el('span','Lihat daftar lengkap →','kpi-drill-hint'));old.replaceWith(card);cards.push(card);
  card.onclick=()=>{const nextContext=adapter.context();if(!nextContext||dialog.open)return;context={...nextContext,rows:nextContext.rows.slice()};trigger=card;mode=key;scopeRows=context.rows;search='';input.value='';groupName='';history=[];page=1;order='quota';sort.value=order;
   let stamp='Arsip PDF terpisah';if(context.source==='api')stamp=context.stamp?'Snapshot API BKN '+new Date(context.stamp).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',dateStyle:'medium',timeStyle:'short'})+' WIB':'Snapshot API BKN';
   intro.textContent=stamp+' · '+(context.view==='saved'?'Hanya formasi tersimpan yang lolos filter. ':'')+'Mengikuti filter saat kartu dibuka; tidak mengubah pencarian utama.';
   const labels={agency:'Instansi',level:'Jenjang',major:'Jurusan',category:'Kategori',procurement:'Pengadaan',job:'Jabatan',unit:'Unit',age:'Usia',salary:'Penghasilan maks. minimal',min:'Kuota minimal',q:'Kata kunci'};
   filters.textContent=Object.entries(labels).filter(([k])=>context.filters?.[k]).map(([k,label])=>label+': '+context.filters[k]).join(' · ')||'Semua hasil pada sumber aktif';
   if(context.filters?.major&&context.filters?.includeAll)filters.textContent+=' · Termasuk semua jurusan';if(context.filters?.majorMode==='exact')filters.textContent+=' · Pencocokan kualifikasi persis';
   draw();card.setAttribute('aria-expanded','true');dialog.showModal();close.focus();
  };
 }
 const updateDisabled=()=>{const busy=document.body.dataset.ready!=='true'||document.getElementById('main')?.getAttribute('aria-busy')==='true';cards.forEach(c=>c.disabled=busy);};
 const observer=new MutationObserver(updateDisabled);observer.observe(document.body,{attributes:true,attributeFilter:['data-ready']});const main=document.getElementById('main');if(main)observer.observe(main,{attributes:true,attributeFilter:['aria-busy']});updateDisabled();
 return {dialog};
}
root.FormasiKPIDetails={...API,mount};
})(typeof globalThis!=='undefined'?globalThis:this);
