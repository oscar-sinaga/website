/* Local chart exploration; no network or third-party chart dependency. */
(function(root){
'use strict';
const UX=root.FormasiUX;if(!UX)return;
const NS='http://www.w3.org/2000/svg',nf=new Intl.NumberFormat('id-ID'),df=new Intl.NumberFormat('id-ID',{maximumFractionDigits:2}),coll=new Intl.Collator('id-ID',{numeric:true,sensitivity:'base'});
const lower='#087968',upper='#4779a3',norm=s=>String(s??'').normalize('NFKC').toLocaleLowerCase('id-ID').trim(),matches=(s,q)=>norm(q).split(/\s+/).filter(Boolean).every(t=>norm(s).includes(t));
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n;};
const svg=(tag,attrs={},text)=>{const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));if(text!=null)n.textContent=String(text);return n;};
function button(label,fn,aria){const b=el('button',label,'ux-chart-button');b.type='button';b.onclick=fn;if(aria)b.setAttribute('aria-label',aria);return b;}
function field(label,node){const l=el('label',null,'ux-chart-field');l.append(el('span',label),node);return l;}
function select(options,value){const s=el('select');for(const [v,label] of options){const o=el('option',label);o.value=String(v);s.append(o);}s.value=String(value);return s;}
function search(label){const q=el('input');q.type='search';q.placeholder=label;q.setAttribute('aria-label',label);return q;}
function notice(cls='ux-chart-status'){const e=el('p','',cls);e.setAttribute('aria-live','polite');return e;}
function countOptions(total,initial){const n=[...new Set([Math.min(initial,total),...([12,25,50,100].filter(v=>v<total)),...(total<=100?[total]:[])])].filter(x=>x>0).sort((a,b)=>a-b);return n.map(x=>[x,x===total?'Semua ('+nf.format(x)+')':nf.format(x)+' item']);}
function legend(entries){const box=el('div',null,'ux-legend');for(const [label,color] of entries){const item=el('span'),dot=el('i');dot.style.background=color;dot.setAttribute('aria-hidden','true');item.append(dot,el('span',label));box.append(item);}return box;}
const validQ=q=>Array.isArray(q)&&q.length===5&&q.every(Number.isFinite)&&q.every((v,i)=>i===0||v>=q[i-1]);
function domain(max,zoom,center){const span=max/zoom,lo=Math.max(0,Math.min(max-span,center-span/2));return [lo,lo+span];}
let sequence=0;
function ranges(items,{name='Rentang penghasilan',currency=true,paired=false,limit=12}={}){
 const valid=items.filter(x=>paired?validQ(x.lo)&&validQ(x.hi):validQ(x.q));
 if(!valid.length)return el('p','Tidak ada data terukur untuk grafik ini.','ai-hint');
 const value=x=>paired?Math.max(x.lo[4],x.hi[4]):x.q[4],max=Math.max(1,...valid.map(value)),baseMax=currency?Math.max(500000,Math.ceil(max/500000)*500000):max;
 const unit=x=>currency?df.format(x/1e6)+' jt':df.format(x),exact=x=>currency?'Rp '+nf.format(Math.round(x)):df.format(x);
 const shell=el('div',null,'ux-range-explorer'),toolbar=el('div',null,'ux-chart-toolbar'),nav=el('div',null,'ux-chart-buttons'),viewport=el('div',null,'ux-chart-viewport ux-range-viewport'),status=notice(),detail=notice('ux-chart-detail');
 viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',name+' — area grafik dapat digeser');
 const q=search(paired?'Cari nama instansi…':'Cari kategori…'),initial=Math.min(paired?limit:valid.length,valid.length),count=select(countOptions(valid.length,initial),initial),sort=select([['weight','Urutan bobot (awal)'],['lo-desc','Median bawah tertinggi'],['lo-asc','Median bawah terendah'],['hi-desc','Median atas tertinggi'],['hi-asc','Median atas terendah'],['name','Nama A–Z']],'weight'),series=select([['both','Kedua batas'],['lo','Batas bawah'],['hi','Batas atas']],'both');
 let zoom=1,center=baseMax/2;
 const zoomOut=button('−',()=>changeZoom(1/1.6),'Perkecil sumbu penghasilan'),zoomIn=button('+',()=>changeZoom(1.6),'Perbesar sumbu penghasilan'),left=button('←',()=>pan(-1),'Geser sumbu ke kiri'),right=button('→',()=>pan(1),'Geser sumbu ke kanan'),resetZoom=button('Reset zoom',()=>{zoom=1;center=baseMax/2;draw();}),reset=button('Reset grafik',()=>{q.value='';count.value=String(initial);sort.value='weight';series.value='both';zoom=1;center=baseMax/2;viewport.scrollTop=viewport.scrollLeft=0;draw();});
 nav.append(zoomOut,zoomIn,left,right,resetZoom,reset);
 toolbar.append(field(paired?'Cari instansi':'Filter kategori',q));
 if(paired){toolbar.append(field('Tampilkan',count),field('Urutkan',sort),field('Distribusi',series));}
 toolbar.append(nav);
 shell.append(toolbar);
 if(paired)shell.append(legend([['Batas bawah',lower],['Batas atas',upper]]));
 shell.append(status,viewport,detail);
 function changeZoom(factor){const [a,b]=domain(baseMax,zoom,center);center=(a+b)/2;zoom=Math.max(1,Math.min(16,zoom*factor));draw();}
 function pan(dir){const [a,b]=domain(baseMax,zoom,center);center=(a+b)/2+dir*(b-a)*.35;draw();}
 function textLabel(s,label,x,y){
  const words=String(label).split(/\s+/),lines=[''];for(const word of words){if((lines.at(-1)+' '+word).trim().length>35&&lines.at(-1)&&lines.length<2)lines.push(word);else lines[lines.length-1]=(lines.at(-1)+' '+word).trim();}
  const t=svg('text',{x,y:y-(lines.length-1)*7,'text-anchor':'end','font-size':11,fill:'#324e56'});lines.forEach((l,i)=>t.append(svg('tspan',{x,dy:i?14:0},l.length>38?l.slice(0,37)+'…':l)));t.append(svg('title',{},label));s.append(t);
 }
 function draw(){
  let shown=valid.filter(x=>matches(x.key,q.value));
  if(paired){const mode=sort.value;if(mode==='name')shown.sort((a,b)=>coll.compare(a.key,b.key));else if(mode!=='weight'){const [key,dir]=mode.split('-');shown.sort((a,b)=>(dir==='desc'?b[key][2]-a[key][2]:a[key][2]-b[key][2])||coll.compare(a.key,b.key));}}
  const total=shown.length;if(paired)shown=shown.slice(0,Number(count.value)||initial);
  const [min,max]=domain(baseMax,zoom,center);center=(min+max)/2;
  zoomOut.disabled=zoom<=1.00001;zoomIn.disabled=zoom>=15.999;left.disabled=min<=baseMax*1e-8;right.disabled=max>=baseMax*(1-1e-8);
  status.textContent=nf.format(shown.length)+' dari '+nf.format(total)+' '+(paired?'instansi':'kategori')+' cocok · '+nf.format(valid.length)+' memiliki data terukur'+(valid.length<items.length?' · '+nf.format(items.length-valid.length)+' tanpa distribusi terukur':'')+' · Sumbu '+unit(min)+' – '+unit(max);
  detail.textContent='Arahkan kursor, klik, atau fokus pada kotak untuk melihat P10, P25, P50, P75, dan P90. Kotak dapat terpotong saat sumbu diperbesar.';
  if(!shown.length){viewport.replaceChildren(el('p','Tidak ada hasil yang cocok dengan filter grafik.','ai-hint'));return;}
  const both=paired&&series.value==='both',w=900,L=280,R=870,T=43,rowH=both?64:46,B=T+rowH*shown.length,h=B+35;
  const s=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'group','aria-label':name,class:'ux-svg ux-range-svg'});s.append(svg('title',{},name));
  const clipId='ux-range-clip-'+(++sequence),defs=svg('defs'),clip=svg('clipPath',{id:clipId});clip.append(svg('rect',{x:L,y:T-9,width:R-L,height:B-T+18}));defs.append(clip);s.append(defs);
  const scale=x=>L+(R-L)*(x-min)/(max-min),plot=svg('g',{'clip-path':'url(#'+clipId+')'});
  for(let i=0;i<=5;i++){const v=min+(max-min)*i/5,x=scale(v);s.append(svg('line',{x1:x,x2:x,y1:T-9,y2:B,stroke:'#e0e9e6'}),svg('text',{x,y:22,'text-anchor':'middle','font-size':11,fill:'#526770'},unit(v)),svg('text',{x,y:B+20,'text-anchor':'middle','font-size':11,fill:'#526770'},unit(v)));}
  function mark(item,quantiles,y,c,label){
   const info=item.key+(label?' · '+label:'')+' — '+['P10','P25','P50 (median)','P75','P90'].map((p,i)=>p+': '+exact(quantiles[i])).join(' · ')+(Number.isFinite(item.coverage)?' · cakupan '+df.format(100*item.coverage)+'%':'');
   const x0=scale(quantiles[0]),x1=scale(quantiles[1]),x2=scale(quantiles[2]),x3=scale(quantiles[3]),x4=scale(quantiles[4]);
   const g=svg('g',{tabindex:0,role:'img','aria-label':info,class:'ux-range-mark'});
   g.append(svg('title',{},info),svg('rect',{x:x0-5,y:y-13,width:Math.max(10,x4-x0+10),height:26,fill:'transparent'}),svg('line',{x1:x0,x2:x4,y1:y,y2:y,stroke:c,'stroke-width':2}),svg('line',{x1:x0,x2:x0,y1:y-5,y2:y+5,stroke:c}),svg('line',{x1:x4,x2:x4,y1:y-5,y2:y+5,stroke:c}),svg('rect',{x:x1,y:y-8,width:Math.max(1,x3-x1),height:16,fill:c,'fill-opacity':.23,stroke:c,rx:2}),svg('line',{x1:x2,x2:x2,y1:y-11,y2:y+11,stroke:c,'stroke-width':3}));
   const inspect=()=>{detail.textContent=info;};g.addEventListener('pointerenter',inspect);g.addEventListener('focus',inspect);g.addEventListener('click',inspect);
   plot.append(g);
  }
  shown.forEach((x,i)=>{const y=T+(i+.5)*rowH;if(i%2===1)s.append(svg('rect',{x:1,y:T+i*rowH,width:w-2,height:rowH,fill:'#eef4f2','fill-opacity':.48}));textLabel(s,x.key,L-12,y+4);
   if(paired){if(series.value!=='hi')mark(x,x.lo,both?y-13:y,lower,'Batas bawah');if(series.value!=='lo')mark(x,x.hi,both?y+13:y,upper,'Batas atas');}
   else mark(x,x.q,y,x.color||lower,'');
  });
  s.append(plot);viewport.replaceChildren(s);
 }
 q.oninput=()=>{viewport.scrollTop=0;draw();};count.onchange=sort.onchange=series.onchange=()=>{viewport.scrollTop=0;draw();};draw();return shell;
}
UX.ranges=ranges;
const originalStacked=UX.stacked;
UX.stacked=function(items,keys,options={}){const limit=options.limit??items.length,out=originalStacked(items.slice(0,limit),keys,options);if(out.classList.contains('ux-stacked'))out._uxRows={items,limit,label:x=>x.key,render:subset=>originalStacked(subset,keys,options)};return out;};
function exploreChart(chart){
 if(chart.closest('.ux-chart-explorer,.ux-range-explorer'))return;
 const isSvg=chart.namespaceURI===NS,meta=chart._uxRows,rows=()=>[...chart.querySelectorAll(':scope > .ai-bar,:scope > .ux-stack-row')],marks=()=>[...chart.querySelectorAll('title')].filter(t=>t.parentNode!==chart&&t.parentNode.localName!=='text').map(t=>({node:t.parentNode,label:t.textContent}));
 if(!isSvg&&!rows().length&&!meta)return;
 const shell=el('div',null,'ux-chart-explorer'),toolbar=el('div',null,'ux-chart-toolbar'),nav=el('div',null,'ux-chart-buttons'),viewport=el('div',null,'ux-chart-viewport'),status=notice(),detail=notice('ux-chart-detail');
 const name=chart.getAttribute('aria-label')||chart.closest('.ai-panel')?.querySelector('.ai-title')?.textContent||'Grafik';
 const anchor=el('span');chart.before(anchor);anchor.replaceWith(shell);viewport.append(chart);viewport.tabIndex=0;viewport.setAttribute('role','region');viewport.setAttribute('aria-label',name+' — area grafik dapat digeser');
 let zoom=1,shownChart=chart,first=true;const originalBarClass=!!chart.querySelector('.ai-bar.bar');
 const q=search(isSvg?'Cari dan sorot data…':'Cari item grafik…'),initial=meta?Math.min(meta.limit,meta.items.length):0,count=meta?select(countOptions(meta.items.length,initial),initial):null;
 const minus=button('−',()=>setZoom(zoom/1.5),'Perkecil grafik'),plus=button('+',()=>setZoom(zoom*1.5),'Perbesar grafik'),resetZoom=button('Reset zoom',()=>setZoom(1)),reset=button('Reset grafik',()=>{q.value='';if(count)count.value=String(initial);filter();setZoom(1);});
 nav.append(minus,plus,resetZoom,reset);toolbar.append(field(isSvg?'Sorot data':'Filter grafik',q));if(count)toolbar.append(field('Tampilkan',count));toolbar.append(nav);shell.append(toolbar,status,viewport);if(isSvg)shell.append(detail);
 const defaultStyles={width:chart.style.width,maxWidth:chart.style.maxWidth,minWidth:chart.style.minWidth};
 function setZoom(v){const previous=zoom;zoom=Math.max(1,Math.min(4,v));const cx=viewport.scrollLeft+viewport.clientWidth/2,cy=viewport.scrollTop+viewport.clientHeight/2;shownChart.style.width=zoom===1?defaultStyles.width:(zoom*100)+'%';shownChart.style.maxWidth=zoom===1?defaultStyles.maxWidth:'none';shownChart.style.minWidth=zoom===1?defaultStyles.minWidth:Math.round(400*zoom)+'px';if(zoom===1){viewport.scrollLeft=0;viewport.scrollTop=0;}else if(previous!==zoom){viewport.scrollLeft=Math.max(0,cx*zoom/previous-viewport.clientWidth/2);viewport.scrollTop=Math.max(0,cy*zoom/previous-viewport.clientHeight/2);}minus.disabled=zoom<=1;plus.disabled=zoom>=4;viewport.classList.toggle('ux-chart-zoomed',zoom>1);resetZoom.textContent='Reset zoom ('+Math.round(zoom*100)+'%)';}
 function filter(){
  if(meta){const items=meta.items.filter(x=>matches(meta.label(x),q.value)),result=items.slice(0,Number(count.value)||initial);if(!first){const next=meta.render(result);if(shownChart.id)next.id=shownChart.id;if(originalBarClass)next.querySelectorAll('button.ai-bar').forEach(b=>b.classList.add('bar'));shownChart.replaceWith(next);shownChart=next;setZoom(zoom);}first=false;status.textContent=nf.format(result.length)+' dari '+nf.format(items.length)+' item cocok · '+nf.format(meta.items.length)+' item dalam cakupan filter utama.';}
  else if(isSvg){const all=marks();let n=0;for(const m of all){const match=matches(m.label,q.value);m.node.classList.toggle('ux-chart-dim',!match);if(match)n++;}status.textContent=nf.format(n)+' dari '+nf.format(all.length)+' penanda disorot. Sumbu, total dan garis agregat tetap mengikuti data awal.';}
  else {const all=rows();let n=0;for(const row of all){const match=matches(row.textContent,q.value);row.hidden=!match;if(match)n++;}status.textContent=nf.format(n)+' dari '+nf.format(all.length)+' item yang diplot · tabel dapat mencakup lebih banyak data.';}
 }
 if(isSvg){detail.textContent='Arahkan kursor, klik, atau fokus pada penanda untuk melihat nilai.';for(const m of marks()){m.node.setAttribute('tabindex','0');m.node.setAttribute('aria-label',m.label);const show=()=>{detail.textContent=m.label;};m.node.addEventListener('pointerenter',show);m.node.addEventListener('focus',show);m.node.addEventListener('click',show);}}
 q.oninput=()=>{viewport.scrollTop=0;filter();};if(count)count.onchange=()=>{viewport.scrollTop=0;filter();};filter();setZoom(1);
}
const originalEnhance=UX.enhanceView;
UX.enhanceView=function(view){
 originalEnhance(view);
 for(const p of view.querySelectorAll('.ai-panel')){
  if(p.querySelector(':scope > .ux-range-explorer')){
   for(const block of [...p.children].filter(n=>n.classList.contains('ux-table-block'))){const d=el('details',null,'ux-data-details');d.append(el('summary','Lihat tabel data · urutkan / filter'));p.insertBefore(d,block);d.append(block);}
  }
 }
 for(const chart of view.querySelectorAll('.ai-bars,.ux-stacked,.ux-svg,.comp-chart'))exploreChart(chart);
 return view;
};
})(typeof globalThis!=='undefined'?globalThis:this);
