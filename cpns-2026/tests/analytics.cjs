'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),C=require('../core-v4.js'),A=require('../analytics-v2.js');
const root=path.resolve(__dirname,'..'),m=JSON.parse(fs.readFileSync(path.join(root,'api/manifest.json'),'utf8')),rows=C.decode(JSON.parse(fs.readFileSync(path.join(root,'api/catalog.json'),'utf8')));
assert.equal(rows.length,m.rows);assert.equal(A.total(rows),m.quota);assert.equal(A.rank(rows,r=>r.instansi).reduce((n,g)=>n+g.quota,0),m.quota);
const groups=A.rank(rows,r=>r.instansi),con=A.concentration(groups);assert(con.hhi>0&&con.hhi<=1);assert(con.top5>=con.top1&&con.top5<=1+1e-12);
const f={major:'',level:'S1',majorMode:'base',includeAll:false},majors=['S-1 FISIKA','S-1 ILMU KESEHATAN MASYARAKAT','S-1 STATISTIKA','S-1 AKUNTANSI'],comp=A.compare(rows,f,majors,false);
for(let i=0;i<majors.length;i++){const expected=rows.filter(r=>C.matches(r,{...f,major:majors[i]}));assert.equal(A.total(comp.cohorts[i].rows),A.total(expected));assert.equal(comp.cohorts[i].rows.length,expected.length);for(let j=0;j<majors.length;j++){assert.equal(comp.overlap[i][j].quota,comp.overlap[j][i].quota);assert.equal(comp.overlap[i][j].rows,comp.overlap[j][i].rows);if(comp.overlap[i][j].jaccardQuota!=null)assert(comp.overlap[i][j].jaccardQuota>=0&&comp.overlap[i][j].jaccardQuota<=1);}}
assert.equal(new Set(comp.union.map(r=>r.id)).size,comp.union.length);assert(A.total(comp.union)<=comp.cohorts.reduce((s,c)=>s+A.total(c.rows),0));assert.equal(A.measure([],'quota'),0);assert.equal(A.measure([{kuota:null}],'quota'),null);
for(const metric of ['quota','rows']){const s=A.salaryStats(rows,metric),bins=A.histogram(rows,metric);assert.equal(bins.reduce((n,b)=>n+b.value,0),metric==='quota'?s.quota:s.rows);for(let i=0;i<s.lo.length;i++){if(s.lo[i]!=null)assert(s.lo[i]<=s.hi[i]);if(i>0&&s.lo[i]!=null)assert(s.lo[i]>=s.lo[i-1]);}}
assert.equal(A.quantile([{v:1,kuota:3},{v:9,kuota:1}],r=>r.v,.5,'quota'),1);assert.equal(A.quantile([{v:1,kuota:1},{v:9,kuota:3}],r=>r.v,.5,'quota'),9);
assert.equal(A.strState({str:null}),'STR belum diketahui');assert.equal(A.strState({str:'0'}),'STR tidak wajib (field API)');assert.equal(A.strState({str:'1'}),'STR tercantum wajib');
for(const profile of [[null,'unknown',null],[30,'no',8000000],[40,'yes',10000000]]){const r=A.readiness(rows,...profile);assert.equal(r.pass.length+r.review.length+r.exclude.length,rows.length);assert.equal(A.total(r.pass)+A.total(r.review)+A.total(r.exclude),m.quota);}
assert(A.skillTags('Melakukan analisis data, audit keuangan, dan pengelolaan sistem informasi').includes('Data & statistika'));assert.deepEqual(A.skillTags(''),[]);
const salary=A.salaryStats(rows,'quota');console.log(JSON.stringify({passed:true,rows:rows.length,quota:m.quota,concentration:con,comparison:comp.cohorts.map(x=>({major:x.major,rows:x.rows.length,quota:A.total(x.rows)})),union:{rows:comp.union.length,quota:A.total(comp.union)},salary:{valid:salary.rows,quota:salary.quota,lo:salary.lo,hi:salary.hi,coverage:salary.coverage}},null,2));

// Midpoint percentiles use each row's midpoint, never the average of two separate percentiles.
const midpointFixture=[{gaji_min:1,gaji_max:100,kuota:1},{gaji_min:2,gaji_max:3,kuota:1},{gaji_min:4,gaji_max:5,kuota:1}];
for(const metric of ['quota','rows']){
 const sample=A.salaryStats(midpointFixture,metric);assert.equal(sample.lo[2],2);assert.equal(sample.hi[2],5);assert.equal(sample.mid,4.5);assert.deepEqual(sample.midQ,[2.5,2.5,4.5,50.5,50.5]);assert.notEqual(sample.mid,(sample.lo[2]+sample.hi[2])/2);
 const z=A.salaryStats(rows,metric);assert.equal(z.midQ[2],z.mid);for(let i=0;i<5;i++){if(z.midQ[i]!=null)assert(z.lo[i]<=z.midQ[i]&&z.midQ[i]<=z.hi[i]);if(i&&z.midQ[i]!=null)assert(z.midQ[i-1]<=z.midQ[i]);}
}
assert.equal(A.salaryStats([{gaji_min:1,gaji_max:5,kuota:0}],'quota').mid,null);

// Pooled endpoints use the existing weighted nearest-rank convention, with each
// formation contributing its two announced bounds, not two actual salaries.
for(const metric of ['quota','rows']){
 const z=A.salaryStats(midpointFixture,metric);assert.deepEqual(z.combinedQ,[1,2,3,5,100]);assert.notEqual(z.combinedQ[2],z.mid);
 const weighted=[{gaji_min:3,gaji_max:7,kuota:1},{gaji_min:4,gaji_max:8,kuota:3},{gaji_min:5,gaji_max:9,kuota:1},{gaji_min:0,gaji_max:100,kuota:90},{gaji_min:10,gaji_max:20,kuota:0}];
 const valid=weighted.filter(A.validSalary),pool=valid.flatMap(r=>[{v:r.gaji_min,kuota:r.kuota},{v:r.gaji_max,kuota:r.kuota}]);
 const s=A.salaryStats(weighted,metric);assert.deepEqual(s.combinedQ,[.1,.25,.5,.75,.9].map(p=>A.quantile(pool,r=>r.v,p,metric)));
 assert.equal(s.rows,4);assert.equal(s.quota,5);assert.equal(s.coverage,metric==='quota'?5/95:4/5);
 const all=A.salaryStats(rows,metric);for(let i=0;i<5;i++){if(all.combinedQ[i]!=null)assert(all.lo[i]<=all.combinedQ[i]&&all.combinedQ[i]<=all.hi[i]);if(i&&all.combinedQ[i]!=null)assert(all.combinedQ[i-1]<=all.combinedQ[i]);}
}
assert.deepEqual(A.salaryStats([{gaji_min:2,gaji_max:5,kuota:0}],'quota').combinedQ,[null,null,null,null,null]);

// Both percentile tails are shown; only points beyond Tukey fences are outliers.
const tailsFixture=[...Array.from({length:16},()=>({gaji_min:5,gaji_max:6,kuota:1})),{gaji_min:1,gaji_max:6,kuota:1},{gaji_min:4,gaji_max:6,kuota:1},{gaji_min:5,gaji_max:7,kuota:1},{gaji_min:5,gaji_max:20,kuota:1}];
for(const metric of ['quota','rows']){
 const z=A.salaryStats(tailsFixture,metric),d=z.distributions.combined;
 assert.deepEqual(d.q,[5,5,5,6,6]);assert.equal(d.min,1);assert.equal(d.max,20);assert.equal(z.span,19);assert.equal(d.iqr,1);assert.equal(d.lowerFence,3.5);assert.equal(d.upperFence,7.5);
 assert.deepEqual([d.tailLow,d.tailHigh,d.outLow,d.outHigh],[2,2,1,1]);
 assert.deepEqual(d.marks.map(m=>[m.v,m.tail,m.out]),[[1,'low','low'],[4,'low',''],[7,'high',''],[20,'high','high']]);
 assert.deepEqual(z.envelope,[z.lo[0],z.lo[1],z.mid,z.hi[3],z.hi[4]]);
 const actual=A.salaryStats(rows,metric);for(const d of Object.values(actual.distributions)){if(d.weight){assert(d.min<=d.q[0]&&d.max>=d.q[4]);assert(d.outLow+d.outHigh<=d.weight);assert(d.tailLow+d.tailHigh<=d.weight);}}
}
const zero=A.salaryStats([{gaji_min:1,gaji_max:20,kuota:0}],'quota').distributions.combined;assert.equal(zero.min,null);assert.equal(zero.max,null);assert.deepEqual(zero.marks,[]);

// Selection references: partial summaries are not required to sum to 100%.
const Sel=require('../selection-v1.js');
assert.equal(Sel.agencies.length,23);
assert.equal(new Set(Sel.agencies.map(a=>a.code)).size,23);
assert.equal(Sel.skd.reduce((n,r)=>n+r[2],0),110);
assert.equal(Sel.skd.reduce((n,r)=>n+r[3],0),550);
for(const a of Sel.agencies){if(!a.detail)continue;assert(a.detail.source.startsWith('https://'));for(const g of a.detail.groups){const ws=g.tests.map(t=>t[1]);assert(ws.every(w=>w==null||(Number.isFinite(w)&&w>=0&&w<=100)));const sum=ws.reduce((n,w)=>n+(w??0),0);assert(sum<=100);if(!a.detail.partial&&ws.every(w=>w!=null))assert.equal(sum,100);}}

// The national schedule does not determine individual agency SKB methods.
const byCode=code=>Sel.agencies.find(a=>a.code===code);
assert.equal(Sel.agencyType(byCode('BIN')),'noncat');
assert.equal(Sel.agencyType(byCode('BPS')),'cat');
assert.equal(Sel.agencyType(byCode('BSSN')),'mixed');
assert.equal(Sel.agencyType(byCode('KEMENKES')),'varies');
assert.equal(Sel.groupType(byCode('KEMENKES').detail.groups[1]),'cat');
assert.equal(Sel.agencyType(byCode('KEMENTAN')),'unknown');
assert.equal(Sel.agencies.filter(a=>a.detail).length,22);
assert.equal(Sel.eligibleAgencies([{instansi:byCode('BIN').name}]).map(a=>a.code).join(','),'BIN');
assert.equal(Sel.eligibleAgencies([],'all','cat').length,5);
