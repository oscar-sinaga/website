'use strict';
// Compact, versioned index derived from every original detail row. No new data is inferred.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const C=require('../core-v4.js'),A=require('../analytics-v2.js');
const base=path.resolve(__dirname,'../api'),read=p=>JSON.parse(fs.readFileSync(path.join(base,p),'utf8'));
const manifest=read('manifest.json'),raw=fs.readFileSync(path.join(base,'catalog.json')),catalog=JSON.parse(raw);
const sha=crypto.createHash('sha256').update(raw).digest('hex');
if(sha!==manifest.catalog_sha256)throw Error('Catalog hash differs from manifest');
const rows=C.decode(catalog),req=read('requirements.json'),byId=new Map();
for(const name of fs.readdirSync(path.join(base,'details')).filter(s=>/^\d+\.json$/.test(s)).sort()){
 const n=Number(name.split('.')[0]);
 for(const x of read('details/'+name)){if(byId.has(x.id))throw Error('Duplicate detail ID: '+x.id);byId.set(x.id,{...x,chunk:n});}
}
if(rows.length!==manifest.rows||A.total(rows)!==manifest.quota||byId.size!==rows.length)throw Error('Detail count or quota differs from catalog');
const sets=[],setMap=new Map(),runs=[];let last=-1,hash=2166136261,refs=0,missing=0,blank=0;
for(const row of rows){const x=byId.get(row.id);if(!x||x.chunk!==row.detail||!Array.isArray(x.requirements))throw Error('Missing or wrong detail: '+row.id);
 const ids=[...new Set(x.requirements)].sort((a,b)=>a-b);
 if(ids.some(i=>!Number.isInteger(i)||i<0||i>=req.length))throw Error('Invalid requirement reference: '+row.id);
 const has=typeof x.jobdesc==='string'&&!!x.jobdesc.trim(),tags=A.skillTags(has?x.jobdesc:'');
 const set=[ids,has?1:0,tags,x.is_disabilitas==null?null:String(x.is_disabilitas)],k=JSON.stringify(set);
 if(!setMap.has(k)){setMap.set(k,sets.length);sets.push(set);}
 const v=setMap.get(k);if(v===last)runs.at(-1)[1]++;else{runs.push([v,1]);last=v;}
 for(const ch of row.id+'|')hash=Math.imul(hash^ch.charCodeAt(0),16777619)>>>0;
 refs+=ids.length;missing+=ids.length?0:1;blank+=has?0:1;
}
const out={schema:1,stamp:manifest.downloaded_at,catalog_sha256:sha,id_checksum:hash,rows:rows.length,requirement_count:req.length,sets,runs,qa:{references:refs,empty_requirements:missing,blank_jobdesc:blank}};
fs.writeFileSync(path.join(base,'analysis-index.json'),JSON.stringify(out)+'\n');
console.log(JSON.stringify({rows:out.rows,requirements:req.length,sets:sets.length,runs:runs.length,...out.qa,bytes:fs.statSync(path.join(base,'analysis-index.json')).size}));
