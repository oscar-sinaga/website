'use strict';
const assert=require('node:assert/strict'),D=require('../kpi-drilldown-v1.js');
const rows=[{id:'1',instansi:'Instansi A',jabatan:'Analis',unit:'Jakarta',jurusan:'S-1 Fisika; S-1 Matematika',kuota:2},{id:'2',instansi:'Instansi A',jabatan:'Auditor',unit:'Medan',jurusan:'S-1 Fisika',kuota:3},{id:'3',instansi:'Instansi B',jabatan:'Analis',unit:'Jakarta',jurusan:'S-1 Akuntansi',kuota:1}];
assert.deepEqual(D.summarize(rows),{count:3,quota:6,unknown:0,agencies:2,jobs:2,locations:2});
assert.deepEqual(D.summarize([]),{count:0,quota:0,unknown:0,agencies:0,jobs:0,locations:0});
assert.equal(D.aggregate(rows,'instansi').find(x=>x.key==='Instansi A').quota,5);
assert.equal(D.aggregate(rows,'jabatan').find(x=>x.key==='Analis').quota,3);
for(const key of ['instansi','jabatan']){const groups=D.aggregate(rows,key);assert.equal(groups.reduce((n,x)=>n+x.count,0),3);assert.equal(groups.reduce((n,x)=>n+x.quota,0),6);}
assert.deepEqual(D.queryRows(rows,'fisika instansi a').map(r=>r.id),['1','2']);assert.equal(D.queryRows(rows,'tidak-ada').length,0);
assert.equal(D.summarize([{kuota:null}]).quota,null);assert.equal(D.summarize([{kuota:0}]).quota,0);
assert.deepEqual(D.summarize([{kuota:4},{kuota:null},{kuota:undefined}]),{count:3,quota:4,unknown:2,agencies:0,jobs:0,locations:0});
assert.equal(D.aggregate([{instansi:'__proto__',kuota:1}],'instansi')[0].quota,1);assert.throws(()=>D.aggregate(rows,'jurusan'));
assert.equal(D.csvCell('=1+1'),'"\'=1+1"');assert.equal(D.csvCell('a"b'),'"a""b"');assert.equal(D.csvCell(null),'""');
console.log('KPI drilldown unit checks passed: grouping, quotas, nulls, filtering, empty states and CSV safety.');
