/* Local chart exploration; no network or third-party chart dependency. */
(function(root){
'use strict';
const UX=root.FormasiUX;if(!UX)return;
const NS='http://www.w3.org/2000/svg',nf=new Intl.NumberFormat('id-ID'),df=new Intl.NumberFormat('id-ID',{maximumFractionDigits:2}),coll=new Intl.Collator('id-ID',{numeric:true,sensitivity:'base'});
const lower='#087968',upper='#4779a3',middle='#ae772c',combinedColor='#7952a3',norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('id-ID').trim(),matches=(s,q)=>norm(q).split(/\s+/).filter(Boolean).every(t=>norm(s).includes(t));
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n;};
const svg=(tag,attrs={},text)=>{const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(text!=null)n.textContent=String(text);return n;};
function button(label,fn,aria){const b=el('button',label,'ux-chart-button');b.type='button';b.onclick=fn;if(aria){b.setAttribute('aria-label',aria);b.title=aria;}return b;}
function field(label,node){const l=el('label',null,'ux-chart-field');l.append(el('span',label),node);if(node.localName==='select')node.setAttribute('aria-label',label);return l;}
function select(options,value){const s=el('select');for(const [v,label] of options){const o=el('option',label);o.value=String(v);s.append(o);}s.value=String(value);return s;}
function search(label){const q=el('input');q.type='search';q.placeholder=label;q.setAttribute('aria-label',label);return q;}
function notice(cls='ux-chart-status'){const e=el('p','',cls);e.setAttribute('aria-live','polite');return e;}
function countOptions(total,initial){const n=[...new Set([Math.min(initial,total),...([12,25,50,100].filter(v=>v<total)),...(total<=100?[total]:[])])].filter(x=>x>0).sort((a,b)=>a-b);return n.map(x=>[x,x===total?'Semua ('+nf.format(x)+')':nf.format(x)+' item']);}
function legend(entries){const box=el('div',null,'ux-legend');for(const [label,color] of entries){const item=el('span'),dot=el('i');dot.style.background=color;dot.setAttribute('aria-hidden','true');item.append(dot,el('span',label));box.append(item);}return box;}
const validQ=q=>Array.isArray(q)&&q.length===5&&q.every(Number.isFinite)&&q.every((v,i)=>i===0||v>=q[i-1]);
function domain(max,zoom,center){const span=max/zoom,lo=Math.max(0,Math.min(Math.max(0,max-span),center-span/2));return [lo,lo+span];}
function safeZoom(current,factor,max=1){const next=current*factor;return next>0&&Number.isFinite(next)&&Number.isFinite(max/next)&&max/next>0?next:current;}
function fitScale(contentW,contentH,availableW,availableH){if(!(contentW>0&&contentH>0&&availableW>0&&availableH>0))return 1;return Math.min(1,availableW/contentW,availableH/contentH);}
UX.chartMath={domain,safeZoom,fitScale};
let sequence=0,activeFull=null;
function fullscreenControl(shell,name,nav){
 const heading=el('h3',name,'ux-chart-full-heading');shell.prepend(heading);
 const b=button('⛶ Layar penuh',toggle,'Buka layar penuh: '+name);
 const refresh=()=>shell.dispatchEvent(new Event('ux-chart-resize'));
 b.setAttribute('aria-pressed','false');nav.append(b);
 function setOpen(on){shell.classList.toggle('ux-chart-full',on);b.textContent=on?'× Keluar layar penuh':'⛶ Layar penuh';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Keluar layar penuh: ':'Buka layar penuh: ')+name);}
 function finish(){if(activeFull?.shell!==shell)return;const st=activeFull;activeFull=null;st.observer?.disconnect();setOpen(false);if(st.dialog){if(st.anchor.isConnected)st.anchor.replaceWith(shell);if(st.dialog.open)st.dialog.close();st.dialog.remove();}if(b.isConnected){refresh();b.focus({preventScroll:true});}}
 function close(){if(document.fullscreenElement===shell&&document.exitFullscreen){document.exitFullscreen().catch(finish);}else finish();}
 function fallback(st){if(activeFull!==st||!shell.isConnected){finish();return;}const d=el('dialog',null,'ux-chart-dialog'),anchor=el('span');d.setAttribute('aria-label',name);shell.before(anchor);st.anchor=anchor;st.dialog=d;document.body.append(d);d.append(shell);d.addEventListener('cancel',e=>{e.preventDefault();close();});d.addEventListener('close',finish);try{d.showModal();}catch{d.setAttribute('open','');}if(typeof MutationObserver!=='undefined'){st.observer=new MutationObserver(()=>{if(!anchor.isConnected)finish();});st.observer.observe(document.body,{childList:true,subtree:true});}refresh();b.focus({preventScroll:true});}
 function toggle(){if(activeFull?.shell===shell){close();return;}if(activeFull)return;const st={shell,finish,close};activeFull=st;setOpen(true);if(shell.requestFullscreen){try{Promise.resolve(shell.requestFullscreen()).then(()=>{if(activeFull===st&&b.isConnected){refresh();b.focus({preventScroll:true});}}).catch(()=>fallback(st));}catch{fallback(st);}}else fallback(st);}
}
if(typeof document!=='undefined'){document.addEventListener('fullscreenchange',()=>{if(activeFull&&!activeFull.dialog&&document.fullscreenElement!==activeFull.shell)activeFull.finish();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&activeFull?.dialog){e.preventDefault();activeFull.close();}});}
function zoomWheel(viewport,fn){viewport.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();fn(e.deltaY<0?1.35:1/1.35);},{passive:false});}

// Uniform, layout-aware zoom scales text, SVG marks, and HTML rows together.
 // Keep controls outside the scaled stage. Fit uses the actual plot viewport,
 // not the full browser window, so toolbar/legend space is accounted for.
function visualZoom(shell,viewport,stage,nav,{onFit=null,minWidth=0,extraWidth=0}={}){
 let zoom=1,autoFit=false,seen=false,lastW=-1,lastH=-1,scheduled=false;
 const percent=z=>z*100<.01?Number((z*100).toPrecision(3))+'%':df.format(z*100)+'%';
 const minus=button('−',()=>step(1/1.5),'Perkecil grafik'),plus=button('+',()=>step(1.5),'Perbesar grafik');
 const reset=button('Reset zoom (100%)',()=>set(1));
 const fit=button('Muat layar',()=>{autoFit=true;onFit?.();layout(true);viewport.scrollTop=viewport.scrollLeft=0;},'Muat layar (Fit to screen) — muat seluruh grafik');
 fit.setAttribute('aria-pressed','false');
 const panBy=(x,y)=>viewport.scrollBy({left:x*viewport.clientWidth*.55,top:y*viewport.clientHeight*.55,behavior:'auto'});
 nav.setAttribute('role','group');nav.setAttribute('aria-label','Ukuran dan tampilan grafik');minus.classList.add('ux-zoom-step');plus.classList.add('ux-zoom-step');fit.classList.add('ux-fit-button');reset.classList.add('ux-reset-zoom');const panDetails=el('details',null,'ux-pan-details'),panControls=el('div',null,'ux-pan-controls');panControls.append(button('←',()=>panBy(-1,0),'Geser grafik ke kiri'),button('→',()=>panBy(1,0),'Geser grafik ke kanan'),button('↑',()=>panBy(0,-1),'Geser grafik ke atas'),button('↓',()=>panBy(0,1),'Geser grafik ke bawah'));panDetails.append(el('summary','Geser'),panControls);nav.append(minus,plus,reset,fit,panDetails);
 function targetHeight(){
  if(shell.classList.contains('ux-chart-full')&&viewport.clientHeight>0)return viewport.clientHeight;
  const css=typeof getComputedStyle==='function'?parseFloat(getComputedStyle(viewport).maxHeight):NaN;
  return Number.isFinite(css)&&css>0?Math.min(css,typeof innerHeight==='number'?innerHeight:css):Math.max(1,viewport.clientHeight||560);
 }
 function layout(remeasure=false){
  const availableW=viewport.clientWidth;if(!availableW)return;
  const availableH=targetHeight();
  lastW=availableW;lastH=shell.classList.contains('ux-chart-full')?availableH:-1;
  const width=Math.max(availableW-extraWidth,minWidth,1);
  stage.style.width=width+'px';
  if(autoFit){
   stage.style.zoom='1';
   const rect=stage.getBoundingClientRect(),w=Math.max(width,rect.width,stage.scrollWidth),h=Math.max(1,rect.height,stage.scrollHeight);
   // A few pixels of safety for rounded layout / scrollbars.
   zoom=fitScale(w,h,Math.max(1,availableW-2),Math.max(1,availableH-4));
  }
  stage.style.zoom=String(zoom);
  stage.dataset.zoom=String(zoom);
  viewport.classList.toggle('ux-chart-zoomed',zoom!==1);
  viewport.classList.toggle('ux-chart-fit',autoFit);stage.style.marginInline=autoFit?'auto':'';
  minus.disabled=safeZoom(zoom,1/1.5)===zoom;plus.disabled=zoom>=4;
  reset.textContent='Reset zoom ('+percent(zoom)+')';
  fit.setAttribute('aria-pressed',String(autoFit));
 }
 function set(v){const previous=zoom;autoFit=false;zoom=Math.min(4,v>0&&Number.isFinite(v)?v:zoom);
  const cx=viewport.scrollLeft+viewport.clientWidth/2,cy=viewport.scrollTop+viewport.clientHeight/2;layout();
  if(zoom===1){viewport.scrollLeft=viewport.scrollTop=0;}
  else if(previous!==zoom){viewport.scrollLeft=Math.max(0,cx*zoom/previous-viewport.clientWidth/2);viewport.scrollTop=Math.max(0,cy*zoom/previous-viewport.clientHeight/2);}
 }
 function step(f){set(safeZoom(zoom,f));}
 function refresh(){layout(true);}
 function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;if(!shell.isConnected)return;const w=viewport.clientWidth,h=shell.classList.contains('ux-chart-full')?targetHeight():-1;if(w!==lastW||h!==lastH)refresh();});}
 shell.addEventListener('ux-chart-resize',refresh);zoomWheel(viewport,step);
 if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(()=>{if(!shell.isConnected){if(seen)observer.disconnect();return;}seen=true;schedule();});observer.observe(viewport);}
 return {refresh,set,fit:()=>fit.click(),get zoom(){return zoom;}};
}
function ranges(items,{name='Rentang penghasilan',currency=true,paired=false,limit=12,groupLabel='instansi',defaultSeries='both',includeCombined=false,fullRange=false,simpleControls=false}={}){
 const valid=items.filter(x=>paired?validQ(x.lo)&&validQ(x.hi)&&validQ(x.mid)&&(!includeCombined||validQ(x.combined)):validQ(x.q));
 if(!valid.length)return el('p','Tidak ada data terukur untuk grafik ini.','ai-hint');
 const value=x=>paired?Math.max(x.lo[4],x.hi[4],fullRange?(x.distributions?.combined?.max??0):0):Math.max(x.q[4],fullRange?(x.summary?.max??0):0),max=Math.max(1,...valid.map(value)),baseMax=currency?Math.max(500000,Math.ceil(max/500000)*500000):max;
 const unit=x=>currency?df.format(x/1e6)+' jt':df.format(x),exact=x=>currency?'Rp '+nf.format(Math.round(x)):df.format(x);
 const shell=el('div',null,'ux-range-explorer'),toolbar=el('div',null,'ux-chart-toolbar'),nav=el('div',null,'ux-chart-buttons'),axisNav=el('div',null,'ux-chart-buttons ux-axis-controls'),viewport=el('div',null,'ux-chart-viewport ux-range-viewport'),stage=el('div',null,'ux-chart-stage'),status=notice(),detail=notice('ux-chart-detail');viewport.append(stage);
 viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',name+' — area grafik dapat digeser');
 const initialSeries=simpleControls?defaultSeries:includeCombined&&typeof matchMedia==='function'&&matchMedia('(max-width:600px)').matches?'combined':defaultSeries;
 const q=search(paired?'Cari nama '+groupLabel+'…':'Cari kategori…'),initial=Math.min(paired?limit:valid.length,valid.length),count=select(countOptions(valid.length,initial),initial),sort=select([['weight','Urutan bobot (awal)'],['lo-desc','Median bawah tertinggi'],['lo-asc','Median bawah terendah'],['hi-desc','Median atas tertinggi'],['hi-asc','Median atas terendah'],['mid-desc','Median tengah tertinggi'],['mid-asc','Median tengah terendah'],...(includeCombined?[['combined-desc','Median gabungan tertinggi'],['combined-asc','Median gabungan terendah']]:[]),['name','Nama A–Z']],'weight'),series=select(simpleControls?[['full','Range gabungan (Min–Max + persentil)'],['lo','Batas bawah (Min)'],['hi','Batas atas (Max)'],['median','Median (P50 titik tengah)']]:[['both','Kedua batas'],['lo','Batas bawah'],['hi','Batas atas'],['mid','Titik tengah (median & persentil)'],...(includeCombined?[['combined','Range gabungan']]:[]),['all','Ketiga distribusi'],...(includeCombined?[['all4','Semua distribusi (4)']]:[]),['medians','Median saja (P50)']],initialSeries);
 const advancedModes=[['combined','Distribusi gabungan (Pooled, P10–P90)'],['envelope','Range gabungan (Envelope)'],['mid','Titik tengah (box plot)'],['both','Kedua batas'],['all','Ketiga distribusi'],['all4','Semua distribusi (4)'],['medians','Semua median (P50)']];
 const advancedSeries=select([['','— Pilih distribusi lanjutan —'],...advancedModes],''),advancedSort=select([['','— Pilih urutan lanjutan —']],'');
 const advanced=el('details',null,'ux-chart-advanced'),advancedFields=el('div',null,'ux-chart-toolbar');
 advanced.append(el('summary','Filter & sort lanjutan'),advancedFields);
 let seriesMode=initialSeries;
 function applySeries(mode){
  seriesMode=mode;
  if(simpleControls){
   series.querySelector('option[data-advanced-active]')?.remove();
   const label=advancedModes.find(x=>x[0]===mode)?.[1];
   if(label){const o=el('option','Lanjutan: '+label);o.value=mode;o.dataset.advancedActive='1';series.append(o);advancedSeries.value=mode;}
   else advancedSeries.value='';
  }
  series.value=mode;
 }

 const seriesDefs=[{key:'lo',label:'Batas bawah',color:lower},{key:'mid',label:'Titik tengah',color:middle},{key:'hi',label:'Batas atas',color:upper},...(includeCombined?[{key:'combined',label:simpleControls?'Distribusi gabungan (Pooled)':'Range gabungan',color:combinedColor}]:[])];
 const selectedSeries=mode=>mode==='full'?[{key:'combined',label:'Range gabungan (Min–Max)',color:combinedColor}]:mode==='median'?[{key:'mid',label:'Median titik tengah',color:middle}]:mode==='envelope'?[{key:'envelope',label:'Range gabungan (Envelope)',color:combinedColor}]:seriesDefs.filter(d=>mode==='all4'||mode==='medians'||(mode==='all'&&d.key!=='combined')||(mode==='both'&&(d.key==='lo'||d.key==='hi'))||mode===d.key);
 const legendBox=el('div',null,'ux-range-legend');
 let zoom=1,center=baseMax/2,tableView=null,sharedTable=null;
 const zoomOut=button('Sumbu −',()=>changeZoom(1/1.6),'Perkecil sumbu penghasilan'),zoomIn=button('Sumbu +',()=>changeZoom(1.6),'Perbesar sumbu penghasilan'),left=button('←',()=>pan(-1),'Geser sumbu ke kiri'),right=button('→',()=>pan(1),'Geser sumbu ke kanan'),resetZoom=button('Reset sumbu',()=>{zoom=1;center=baseMax/2;draw();}),reset=button('Reset grafik',()=>{q.value='';count.value=String(initial);sort.value='weight';applySeries(initialSeries);if(simpleControls)advanced.open=false;zoom=1;center=baseMax/2;visual.set(1);viewport.scrollTop=viewport.scrollLeft=0;if(sharedTable)sharedTable._uxApplyTableView({query:'',column:'',sort:-1,dir:1});else draw();});
 const visual=visualZoom(shell,viewport,stage,nav,{onFit:()=>{zoom=1;center=baseMax/2;draw();}});
 nav.append(reset);fullscreenControl(shell,name,nav);
 axisNav.append(el('span','Skala sumbu X','ux-axis-label'),zoomOut,zoomIn,left,right,resetZoom);
 const searchField=field(paired?'Cari '+groupLabel:'Filter kategori',q),scope=select([['','Semua kolom']],'');toolbar.append(searchField);if(includeCombined){if(simpleControls)advancedFields.append(field('Kolom filter bersama',scope));else toolbar.append(field('Kolom filter bersama',scope));}
 if(paired){toolbar.append(field('Tampilkan',count),field('Urutkan',sort),field('Distribusi',series));}
 toolbar.append(nav);
 shell.append(toolbar);if(simpleControls){advancedFields.append(field('Distribusi lanjutan',advancedSeries),field('Urutan lanjutan',advancedSort),axisNav);shell.append(advanced);}else{const axes=el('details',null,'ux-axis-details');axes.append(el('summary','Skala sumbu X (lanjutan)'),axisNav);shell.append(axes);}
 if(paired)shell.append(legendBox);const tailKey=el('div',null,'ux-chart-tail-key');if(fullRange){tailKey.append(el('span','┄ Min–Max (garis putus-putus)'),el('span','○ Di luar P10–P90 (belum tentu pencilan)'),el('span','● Pencilan IQR kiri / kanan','ux-iqr-key'));shell.append(tailKey);}
 if(includeCombined)shell.append(el('p','Pencarian dan urutan sinkron dengan tabel. “Tampilkan” hanya membatasi grafik; tidak mengubah data.','ux-chart-status'));
 shell.append(status,viewport,detail);
 function changeZoom(factor){const [a,b]=domain(baseMax,zoom,center);center=(a+b)/2;zoom=Math.min(16,safeZoom(zoom,factor,baseMax));draw();}
 function pan(dir){const [a,b]=domain(baseMax,zoom,center);center=(a+b)/2+dir*(b-a)*.35;draw();}
 function textLabel(s,label,x,y,compact=false,width=240){
  const chars=compact?Math.max(20,Math.floor(width/6.5)):35,words=String(label).split(/\s+/),lines=[''];for(const word of words){if((lines.at(-1)+' '+word).trim().length>chars&&lines.at(-1)&&lines.length<2)lines.push(word);else lines[lines.length-1]=(lines.at(-1)+' '+word).trim();}
  const t=svg('text',{x,y:compact?y:y-(lines.length-1)*7,'text-anchor':compact?'start':'end','font-size':compact?12:11,fill:'#324e56'});lines.forEach((l,i)=>t.append(svg('tspan',{x,dy:i?14:0},l.length>chars+3?l.slice(0,chars+2)+'…':l)));t.append(svg('title',{},label));s.append(t);
 }
 let lastWidth=0;
 function draw(){
  const actualWidth=viewport.clientWidth||0;lastWidth=actualWidth;const compact=actualWidth>0&&actualWidth<600;
  viewport.classList.toggle('ux-range-compact',compact);
  const mode=simpleControls?seriesMode:series.value,active=paired?selectedSeries(mode):[];tailKey.hidden=!fullRange||['combined','median','medians'].includes(mode);
  if(paired)legendBox.replaceChildren(legend(active.map(d=>[d.label,d.color])));
  const order=tableView?new Map(tableView.keys.map((key,i)=>[key,i])):null;
  let shown=valid.filter(x=>order?order.has(x.key):matches(x.key,q.value));
  if(paired){const mode=sort.value;if(order)shown.sort((a,b)=>order.get(a.key)-order.get(b.key));else if(mode==='name')shown.sort((a,b)=>coll.compare(a.key,b.key));else if(mode!=='weight'&&!mode.startsWith('col:')){const [key,dir]=mode.split('-');shown.sort((a,b)=>(dir==='desc'?b[key][2]-a[key][2]:a[key][2]-b[key][2])||coll.compare(a.key,b.key));}}
  const total=shown.length;if(paired)shown=shown.slice(0,Number(count.value)||initial);
  const [min,max]=domain(baseMax,zoom,center);center=(min+max)/2;
  zoomOut.disabled=safeZoom(zoom,1/1.6,baseMax)===zoom;zoomIn.disabled=zoom>=15.999;left.disabled=min<=baseMax*1e-8;right.disabled=max>=baseMax*(1-1e-8);resetZoom.textContent='Reset sumbu ('+df.format(zoom*100)+'%)';
  status.textContent=nf.format(shown.length)+' dari '+nf.format(total)+' '+(paired?groupLabel:'kategori')+' cocok · '+nf.format(valid.length)+' memiliki data terukur'+(valid.length<items.length?' · '+nf.format(items.length-valid.length)+' tanpa distribusi terukur':'')+' · Sumbu '+unit(min)+' – '+unit(max)+(tableView?' · Filter & urutan sama dengan tabel'+(tableView.sort>=0?' · '+tableView.sortLabel+' '+(tableView.dir===1?'↑':'↓'):'')+(tableView.column!==''?' · Kolom filter: '+tableView.columnLabel:''):'');
  detail.textContent=(fullRange&&!tailKey.hidden?'Min–Max mencakup kedua ekor. Titik kosong = di luar P10–P90; merah = pencilan menurut Q1−1,5×IQR atau Q3+1,5×IQR. ':'')+(mode==='envelope'?'Envelope: P10/P25 batas bawah, P50 titik tengah, P75/P90 batas atas; pencilan memakai IQR distribusi gabungan asli. ':mode==='combined'||mode==='full'||mode==='all4'||(includeCombined&&mode==='medians')?'Gabungan memuat kedua ujung rentang, bukan distribusi gaji aktual. ':'')+'Klik, sentuh, atau fokuskan penanda untuk melihat nilai. Zoom sumbu dapat menyembunyikan sebagian rentang.';
  if(!shown.length){stage.replaceChildren(el('p','Tidak ada hasil yang cocok dengan filter grafik.','ai-hint'));visual.refresh();return;}
  const n=paired?Math.max(1,active.length):1,step=25,labelH=compact?36:0,w=compact?Math.max(280,actualWidth):900,L=compact?18:280,R=w-(compact?18:30),T=43,rowH=Math.max(46,n*step+14)+labelH,B=T+rowH*shown.length,h=B+35;
  const s=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'group','aria-label':name,class:'ux-svg ux-range-svg'});s.append(svg('title',{},name));
  const clipId='ux-range-clip-'+(++sequence),defs=svg('defs'),clip=svg('clipPath',{id:clipId});clip.append(svg('rect',{x:L-5,y:T-9,width:R-L+10,height:B-T+18}));defs.append(clip);s.append(defs);
  const scale=x=>L+(R-L)*((x-min)/(max-min)),plot=svg('g',{'clip-path':'url(#'+clipId+')'});
  const ticks=compact?3:5;for(let i=0;i<=ticks;i++){const v=min+(max-min)*(i/ticks),x=scale(v);s.append(svg('line',{x1:x,x2:x,y1:T-9,y2:B,stroke:'#e0e9e6'}),svg('text',{x,y:22,'text-anchor':'middle','font-size':11,fill:'#526770'},unit(v)),svg('text',{x,y:B+20,'text-anchor':'middle','font-size':11,fill:'#526770'},unit(v)));}
  function mark(item,quantiles,y,c,label,medianOnly=false,summary=null,envelope=false){
   const showFull=fullRange&&summary&&Number.isFinite(summary.min)&&Number.isFinite(summary.max)&&!medianOnly&&mode!=='combined';
   const tailPoints=showFull?summary.marks.filter(m=>m.out||m.v<quantiles[0]||m.v>quantiles[4]):[];
   const tailLow=envelope?tailPoints.filter(m=>m.v<quantiles[0]).reduce((n,m)=>n+m.w,0):summary?.tailLow;
   const tailHigh=envelope?tailPoints.filter(m=>m.v>quantiles[4]).reduce((n,m)=>n+m.w,0):summary?.tailHigh;
   const pLabels=envelope?['P10 bawah','P25 bawah','P50 titik tengah','P75 atas','P90 atas']:['P10','P25','P50 (median)','P75','P90'];
   const info=item.key+(label?' · '+label:'')+' — '+pLabels.map((p,i)=>p+': '+exact(quantiles[i])).join(' · ')+(showFull?' · Min: '+exact(summary.min)+' · Max: '+exact(summary.max)+' · IQR'+(envelope?' pooled':'')+': '+exact(summary.iqr)+' · Ekor kiri / kanan (bobot): '+nf.format(tailLow)+' / '+nf.format(tailHigh)+' · Pencilan kiri / kanan (bobot): '+nf.format(summary.outLow)+' / '+nf.format(summary.outHigh):'')+(Number.isFinite(item.coverage)?' · cakupan '+df.format(100*item.coverage)+'%':'');
   const x0=scale(quantiles[0]),x1=scale(quantiles[1]),x2=scale(quantiles[2]),x3=scale(quantiles[3]),x4=scale(quantiles[4]);
   const g=svg('g',{tabindex:0,role:'img','aria-label':info,'data-group-key':item.key,class:'ux-range-mark'});g.append(svg('title',{},info));
   const mn=showFull?scale(summary.min):x0,mx=showFull?scale(summary.max):x4;
   if(medianOnly)g.append(svg('circle',{cx:x2,cy:y,r:10,fill:'transparent'}),svg('circle',{cx:x2,cy:y,r:5,fill:c,stroke:'#fff','stroke-width':1}));
   else {
    g.append(svg('rect',{x:mn-5,y:y-13,width:Math.max(10,mx-mn+10),height:26,fill:'transparent'}));
    if(showFull)g.append(svg('line',{x1:mn,x2:mx,y1:y,y2:y,stroke:c,'stroke-width':1.4,'stroke-dasharray':'4 3',class:'ux-minmax-line','data-min':summary.min,'data-max':summary.max}),svg('line',{x1:mn,x2:mn,y1:y-4,y2:y+4,stroke:c,'stroke-width':1.3}),svg('line',{x1:mx,x2:mx,y1:y-4,y2:y+4,stroke:c,'stroke-width':1.3}));
    g.append(svg('line',{x1:x0,x2:x4,y1:y,y2:y,stroke:c,'stroke-width':2}),svg('line',{x1:x0,x2:x0,y1:y-5,y2:y+5,stroke:c}),svg('line',{x1:x4,x2:x4,y1:y-5,y2:y+5,stroke:c}),svg('rect',{x:x1,y:y-8,width:Math.max(1,x3-x1),height:16,fill:c,'fill-opacity':.23,stroke:c,rx:2}),svg('line',{x1:x2,x2:x2,y1:y-11,y2:y+11,stroke:c,'stroke-width':3}));
    for(const m of tailPoints){
     const side=m.v<quantiles[0]?'low':m.v>quantiles[4]?'high':'',out=m.out;
     const description=exact(m.v)+' · bobot '+nf.format(m.w)+(side?' · di '+(side==='low'?'bawah P10':'atas P90'):'')+(out?' · pencilan IQR '+(out==='low'?'kiri':'kanan'):'');
     const dot=svg('circle',{cx:scale(m.v),cy:y,r:out?3.5:2.7,fill:out?'#b42318':'#fff',stroke:out?'#8f2118':c,'stroke-width':1.15,'data-tail':side,'data-outlier':out,'data-value':m.v,'data-weight':m.w,class:out?'ux-iqr-outlier':'ux-tail-point'});
     dot.append(svg('title',{},description));dot.addEventListener('pointerenter',e=>{e.stopPropagation();detail.textContent=item.key+' · '+description;});dot.addEventListener('click',e=>{e.stopPropagation();detail.textContent=item.key+' · '+description;});g.append(dot);
    }
   }
   const inspect=()=>{detail.textContent=info;};g.addEventListener('pointerenter',inspect);g.addEventListener('focus',inspect);g.addEventListener('click',inspect);
   plot.append(g);
  }
  shown.forEach((x,i)=>{const top=T+i*rowH,y=top+labelH+(rowH-labelH)/2;if(i%2===1)s.append(svg('rect',{x:1,y:top,width:w-2,height:rowH,fill:'#eef4f2','fill-opacity':.48}));
   if(compact){s.append(svg('rect',{x:0,y:top,width:w,height:labelH-3,fill:i%2===1?'#f3f7f5':'#fff'}));textLabel(s,x.key,L,top+14,true,R-L);}
   else textLabel(s,x.key,L-12,y+4);
   if(paired){active.forEach((d,j)=>{if(validQ(x[d.key]))mark(x,x[d.key],y+(j-(active.length-1)/2)*step,d.color,d.label,mode==='medians'||mode==='median',x.distributions?.[d.key==='envelope'?'combined':d.key],d.key==='envelope');});}
   else mark(x,x.q,y,x.color||lower,'',false,x.summary);
  });
  s.append(plot);stage.replaceChildren(s);visual.refresh();
 }
 if(paired&&includeCombined){
  shell._uxLinkTable=table=>{
   sharedTable=table;
   searchField.querySelector('span').textContent='Pencarian grafik & tabel';
   q.setAttribute('aria-label','Pencarian grafik & tabel');q.placeholder='Cari dalam grafik & tabel…';
   const primaryNames=['Minimum absolut','Maksimum absolut','Median tengah (P50)','Lebar Min–Max'],labels=table._uxTableView.labels;
   const choices=labels.flatMap((label,i)=>[['col:'+i+':-1',label+' ↓'],['col:'+i+':1',label+' ↑']]);
   const primary=[['weight','Urutan bobot (awal)'],...(simpleControls?primaryNames.flatMap(label=>choices.filter(([v,t])=>t===label+' ↓'||t===label+' ↑')):choices)];
   const other=choices.filter(([v])=>!primary.some(([k])=>k===v));
   const opts=xs=>xs.map(([value,label])=>{const o=el('option',label);o.value=value;return o;});
   sort.replaceChildren(...opts(primary));if(simpleControls)advancedSort.replaceChildren(...opts([['','— Pilih urutan lanjutan —'],...other]));
   function syncSort(value){
    if(simpleControls){sort.querySelector('option[data-advanced-active]')?.remove();const selected=other.find(([v])=>v===value);if(selected){const o=el('option','Lanjutan: '+selected[1]);o.value=value;o.dataset.advancedActive='1';sort.append(o);advancedSort.value=value;}else advancedSort.value='';}
    sort.value=value;
   }
   scope.replaceChildren(...[['','Semua kolom'],...table._uxTableView.labels.map((label,i)=>[String(i),label])].map(([value,label])=>{const o=el('option',label);o.value=value;return o;}));
   const sync=state=>{tableView=state;q.value=state.query;scope.value=state.column;syncSort(state.sort>=0?'col:'+state.sort+':'+state.dir:'weight');viewport.scrollTop=0;draw();};
   table.addEventListener('ux-table-view',e=>sync(e.detail));sync(table._uxTableView);
  };
 }
 q.oninput=()=>{viewport.scrollTop=0;if(sharedTable)sharedTable._uxApplyTableView({query:q.value});else draw();};
 scope.onchange=()=>{if(sharedTable)sharedTable._uxApplyTableView({column:scope.value});};
 sort.onchange=()=>{viewport.scrollTop=0;if(sharedTable){const [,i,dir]=sort.value.split(':');sharedTable._uxApplyTableView({sort:sort.value==='weight'?-1:Number(i),dir:Number(dir)});}else draw();};
 advancedSort.onchange=()=>{if(sharedTable&&advancedSort.value){const [,i,dir]=advancedSort.value.split(':');sharedTable._uxApplyTableView({sort:Number(i),dir:Number(dir)});}};
 advancedSeries.onchange=()=>{if(simpleControls){applySeries(advancedSeries.value||initialSeries);viewport.scrollTop=0;draw();}};
 series.onchange=()=>{applySeries(series.value);viewport.scrollTop=0;draw();};
 count.onchange=()=>{viewport.scrollTop=0;draw();};shell.addEventListener('ux-chart-resize',draw);draw();
 if(typeof ResizeObserver!=='undefined'){const observer=new ResizeObserver(()=>{if(!shell.isConnected){observer.disconnect();return;}if(Math.abs((viewport.clientWidth||0)-lastWidth)>2){viewport.scrollLeft=0;draw();}});observer.observe(viewport);}
 return shell;
}
UX.ranges=ranges;
const originalStacked=UX.stacked;
UX.stacked=function(items,keys,options={}){const limit=options.limit??items.length,out=originalStacked(items.slice(0,limit),keys,options);if(out.classList.contains('ux-stacked'))out._uxRows={items,limit,label:x=>x.key,render:subset=>originalStacked(subset,keys,options)};return out;};
function exploreChart(chart){
 if(chart.closest('.ux-chart-explorer,.ux-range-explorer'))return;
 const isSvg=chart.namespaceURI===NS,meta=chart._uxRows,rows=()=>[...chart.querySelectorAll(':scope > .ai-bar,:scope > .ux-stack-row')],marks=()=>[...chart.querySelectorAll('title')].filter(t=>t.parentNode!==chart&&t.parentNode.localName!=='text').map(t=>({node:t.parentNode,label:t.textContent}));
 if(!isSvg&&!rows().length&&!meta)return;
 const shell=el('div',null,'ux-chart-explorer'),toolbar=el('div',null,'ux-chart-toolbar'),nav=el('div',null,'ux-chart-buttons'),viewport=el('div',null,'ux-chart-viewport'),stage=el('div',null,'ux-chart-stage'),status=notice(),detail=notice('ux-chart-detail');viewport.append(stage);
 const name=chart.getAttribute('aria-label')||chart.closest('.ai-panel')?.querySelector('.ai-title')?.textContent||'Grafik';
 const anchor=el('span');chart.before(anchor);anchor.replaceWith(shell);stage.append(chart);viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',name+' — area grafik dapat digeser');
 let shownChart=chart,first=true;const originalBarClass=!!chart.querySelector('.ai-bar.bar');
 const q=search(isSvg?'Cari dan sorot data…':'Cari item grafik…'),initial=meta?Math.min(meta.limit,meta.items.length):0,count=meta?select(countOptions(meta.items.length,initial),initial):null;
 const visual=visualZoom(shell,viewport,stage,nav);
 const reset=button('Reset grafik',()=>{q.value='';if(count)count.value=String(initial);visual.set(1);filter();});
 nav.append(reset);fullscreenControl(shell,name,nav);toolbar.append(field(isSvg?'Sorot data':'Filter grafik',q));if(count)toolbar.append(field('Tampilkan',count));toolbar.append(nav);shell.append(toolbar,status);if(isSvg){const previous=shell.previousElementSibling;if(previous?.matches('.ux-legend,.comp-legend'))shell.append(previous);}shell.append(viewport,detail);
 function filter(){
  if(meta){const items=meta.items.filter(x=>matches(meta.label(x),q.value)),result=items.slice(0,Number(count.value)||initial);if(!first){const next=meta.render(result);if(shownChart.id)next.id=shownChart.id;if(originalBarClass)next.querySelectorAll('button.ai-bar').forEach(b=>b.classList.add('bar'));shownChart.replaceWith(next);shownChart=next;visual.refresh();}first=false;status.textContent=nf.format(result.length)+' dari '+nf.format(items.length)+' item cocok · '+nf.format(meta.items.length)+' item dalam cakupan filter utama.';}
  else if(isSvg){const all=marks();let n=0;for(const m of all){const match=matches(m.label,q.value);m.node.classList.toggle('ux-chart-dim',!match);if(match)n++;}status.textContent=nf.format(n)+' dari '+nf.format(all.length)+' penanda disorot. Sumbu, total dan garis agregat tetap mengikuti data awal.';}
  else {const all=rows();let n=0;for(const row of all){const match=matches(row.textContent,q.value);row.hidden=!match;if(match)n++;}status.textContent=nf.format(n)+' dari '+nf.format(all.length)+' item yang diplot · tabel dapat mencakup lebih banyak data.';}
 }
 detail.textContent='Klik, sentuh, atau fokuskan penanda untuk melihat nilai.';viewport.addEventListener('pointerover',inspectRow);viewport.addEventListener('focusin',inspectRow);function inspectRow(e){if(isSvg)return;const row=e.target.closest?.('.ai-bar,.ux-stack-row');if(row&&viewport.contains(row)){const segment=e.target.closest?.('.ux-stack-track>span');detail.textContent=(row.querySelector('.ai-bar-label')?.textContent||row.textContent)+(segment?.title?' · '+segment.title:'');}}if(isSvg){chart.setAttribute('role','group');for(const m of marks()){m.node.setAttribute('role','img');m.node.setAttribute('tabindex','0');m.node.setAttribute('aria-label',m.label);const show=()=>{detail.textContent=m.label;};m.node.addEventListener('pointerenter',show);m.node.addEventListener('focus',show);m.node.addEventListener('click',show);}}
 q.oninput=()=>{viewport.scrollTop=0;filter();visual.refresh();};if(count)count.onchange=()=>{viewport.scrollTop=0;filter();visual.refresh();};filter();visual.refresh();
}
function exploreHeatmap(block){
 if(block.closest('.ux-chart-explorer'))return;
 const name=block.closest('.ai-panel')?.querySelector('.ai-title')?.textContent||'Heatmap',shell=el('div',null,'ux-chart-explorer'),nav=el('div',null,'ux-chart-buttons'),viewport=el('div',null,'ux-chart-viewport ux-heatmap-viewport'),stage=el('div',null,'ux-chart-stage'),status=notice();
 block.before(shell);viewport.append(stage);stage.append(block);viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',name+' — area grafik dapat digeser');
 const visual=visualZoom(shell,viewport,stage,nav,{minWidth:550});fullscreenControl(shell,name,nav);shell.append(nav,status,viewport);
 status.textContent='Gunakan filter dan urutan pada tabel. Fit to screen memuat seluruh halaman heatmap yang sedang ditampilkan.';
 visual.refresh();
 block.addEventListener('ux-table-view',()=>visual.refresh());
}
const originalEnhance=UX.enhanceView;
UX.enhanceView=function(view){
 originalEnhance(view);
 for(const p of view.querySelectorAll('.ai-panel')){
  const range=p.querySelector(':scope > .ux-range-explorer');
  if(range){
   const table=[...p.querySelectorAll('.ux-table-block')].find(b=>b.querySelector('.ux-table-tools')?.dataset.table==='Penghasilan instansi');
   if(range._uxLinkTable&&table?._uxTableView&&table._uxApplyTableView&&!table._uxRangeLinked){table._uxRangeLinked=true;range._uxLinkTable(table);}
   for(const block of [...p.children].filter(n=>n.classList.contains('ux-table-block'))){const d=el('details',null,'ux-data-details');d.append(el('summary','Lihat tabel data · urutkan / filter'));p.insertBefore(d,block);d.append(block);}
  }
 }
 for(const chart of view.querySelectorAll('.ai-bars,.ux-stacked,.ux-svg,.comp-chart'))exploreChart(chart);
 for(const block of view.querySelectorAll('.ux-table-block'))if(block.querySelector('.ai-heat,.ai-overlap'))exploreHeatmap(block);
 return view;
};
})(typeof globalThis!=='undefined'?globalThis:this);
