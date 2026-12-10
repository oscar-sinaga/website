'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),C=require('../core-v4.js'),U=require('../analysis-ui-v6.js'),R=require('../requirements-v1.js');
const p=path.resolve(__dirname,'../api'),read=n=>JSON.parse(fs.readFileSync(path.join(p,n),'utf8')),m=read('manifest.json'),rows=C.decode(read('catalog.json')),idx=read('analysis-index.json'),req=read('requirements.json'),data=R.unpack(idx,rows,m,req),s=R.summarize(rows,data,'quota',false),mandatory=R.summarize(rows,data,'quota',true);
assert.equal(data.map.size,m.rows);assert.equal(s.available.length,m.rows);assert.equal(s.allRel,idx.qa.references);assert.equal(s.emptyReq.length,idx.qa.empty_requirements);assert.equal(m.rows-s.withDesc.length,idx.qa.blank_jobdesc);assert.equal(mandatory.rel,s.requiredRel);assert.equal(s.docCounts.reduce((n,x)=>n+x.quota,0),m.quota);assert.equal(s.special.reduce((n,x)=>n+x.quota,0),m.quota);assert.equal(s.disability.reduce((n,x)=>n+x.quota,0),m.quota);
assert.equal(U.numeric('Rp 8.734.850'),8734850);assert.equal(U.numeric('40,5%'),40.5);assert.equal(U.numeric('—'),null);assert.deepEqual(U.ordered([{values:['10.000']},{values:['—']},{values:['2.500']}],0,1).map(x=>x.values[0]),['2.500','10.000','—']);assert.deepEqual(U.ordered([{values:['10.000']},{values:['—']},{values:['2.500']}],0,-1).map(x=>x.values[0]),['10.000','2.500','—']);assert.throws(()=>R.unpack({...idx,id_checksum:idx.id_checksum+1},rows,m,req));
console.log(JSON.stringify({passed:true,rows:m.rows,quota:m.quota,requirements:req.length,...idx.qa,requiredRelations:s.requiredRel,topics:s.topics.length,themes:s.themes.length}));

// Chart axis zoom-out must expand beyond the original scale, not clamp to 100%.
require('../chart-explorer-v1.js');
const math=globalThis.FormasiUX.chartMath;
assert.deepEqual(math.domain(100,1,50),[0,100]);assert.deepEqual(math.domain(100,.5,50),[0,200]);assert.deepEqual(math.domain(100,2,75),[50,100]);let zoom=1;for(let i=0;i<100;i++){const prev=zoom;zoom=math.safeZoom(zoom,1/1.6,100);assert(zoom<prev);assert(Number.isFinite(math.domain(100,zoom,50)[1]));}

// Fit is uniform, bounded by both available dimensions.
assert.equal(math.fitScale(1000,2000,800,500),.25);
assert.equal(math.fitScale(2000,100,500,1000),.25);
assert.equal(math.fitScale(200,100,500,500),1);
assert.equal(math.fitScale(0,100,500,500),1);
