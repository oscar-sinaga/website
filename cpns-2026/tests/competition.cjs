'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),C=require('../core-v4.js'),A=require('../competition-v1.js');
const dir=path.resolve(__dirname,'..'),json=p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8')),s=A.check(json('competition-sources.json')),m=json('api/manifest.json'),rows=C.decode(json('api/catalog.json'));
const latest=A.records(s,s.series.length-1),audit=A.auditRows(s,rows);
assert.equal(latest.length,23);assert.equal(latest.reduce((n,x)=>n+x.applicants,0),886583);assert.equal(latest.reduce((n,x)=>n+x.submit,0),359451);
assert.equal(latest.reduce((n,x)=>n+x.quota,0),142954);assert.equal(latest.find(x=>x.code==='KEMDIKTI').growth,null);assert.equal(A.records(s,0).length,22);
const bssn=latest.find(x=>x.code==='BSSN');assert.equal(bssn.ratio,18192/200);assert.equal(bssn.submitRatio,2352/200);
assert.equal(A.records(s,2,new Set(['BSSN']))[0].quota,200);assert.equal(A.records(s,2,new Set()).length,0);
assert.equal(s.audit.length,23);assert.equal(s.audit.reduce((n,x)=>n+x.quota,0),142954);
const pinned=A.auditRows(s);assert(pinned.every(x=>x.delta===0));assert.equal(s.audit.filter(x=>x.categories).length,12);
if(m.downloaded_at===s.quotaStamp){assert(audit.every(x=>x.delta===0&&x.category!==false));assert.equal(audit.filter(x=>x.category===true).length,12);}
const changed=A.auditRows(s,[{instansi:bssn.name,kuota:201,kategori:'UMUM'},{instansi:'Instansi baru',kuota:7,kategori:'UMUM'}]);assert.equal(changed.find(x=>x.code==='BSSN').delta,1);assert.equal(changed.find(x=>x.name==='Instansi baru').status,'Belum diaudit');assert.equal(changed.find(x=>x.code==='BPS').delta,null);
console.log(JSON.stringify({pass:true,series:s.series.map(x=>({date:x.date,agencies:x.rows.length,applicants:x.publishedTotal,submit:x.publishedSubmit})),audit:audit.map(x=>({code:x.code,name:x.name,api:x.api,official:x.quota,delta:x.delta,category:x.category,status:x.status}))},null,2));
