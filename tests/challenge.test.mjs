import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeProfile,sha,taskIds,handle} from '../lib/challenge.mjs';
const valid={hotel:'Hotel Test',participant:'Test Participant',slogan:'A memorable stay.',city:'Prague',country:'Czechia',currency:'czk',multiplier:25,logo:'',legacy:false};
test('all 38 task IDs are stable',()=>assert.deepEqual(taskIds,Array.from({length:38},(_,k)=>k+1)));
test('validates and normalizes hotel metadata',()=>{let p=normalizeProfile(valid);assert.equal(p.currency,'CZK');assert.equal(p.multiplier,25);assert.equal(p.hotel,'Hotel Test');assert.equal(p.slogan,'A memorable stay.');assert.equal(normalizeProfile({...valid,slogan:undefined}).slogan,'');assert.throws(()=>normalizeProfile({...valid,slogan:'x'.repeat(161)}));});
test('rejects invalid hotel metadata and unsafe logos',()=>{for(const changed of [{hotel:' '},{currency:'EUXX'},{multiplier:0},{logo:'https://remote.example/logo.png'},{logo:'data:image/svg+xml;base64,abc'},{logo:'/logo.png'},{logo:'data:image/png;base64,abc'}])assert.throws(()=>normalizeProfile({...valid,...changed}));});
test('allows original logo only for legacy transfer',()=>assert.equal(normalizeProfile({...valid,legacy:true,logo:'/logo.png'}).logo,'/logo.png'));
test('hashes invitation secrets',()=>{assert.equal(sha('abc'),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');});
async function request(req){let r={headers:{},statusCode:null,data:null,setHeader(k,v){this.headers[k]=v},status(v){this.statusCode=v;return this;},json(v){this.data=v;return this;}};await handle(req,r);return r;}
test('anonymous users cannot read shared standings or write tasks',async()=>{for(let action of ['board','setTask','adminList','create']){let r=await request({method:'POST',headers:{'content-type':'application/json'},body:{action}});assert.equal(r.statusCode,401);assert.equal(r.headers['Cache-Control'],'private, no-store, max-age=0');}});
test('cross-site mutations and non-JSON mutations are rejected',async()=>{const r=await request({method:'POST',headers:{'content-type':'application/json','sec-fetch-site':'cross-site'},body:{action:'logout'}});assert.equal(r.statusCode,403);const r2=await request({method:'POST',headers:{'content-type':'text/plain'},body:{action:'logout'}});assert.equal(r2.statusCode,415);});

test('logo download routes are private and same-site',async()=>{
 const download=await request({method:'GET',url:'/api/challenge?download=logo',headers:{}});
 assert.equal(download.statusCode,401);assert.equal(download.headers['Cache-Control'],'private, no-store, max-age=0');
 const cross=await request({method:'GET',url:'/api/challenge?download=logo',headers:{'sec-fetch-site':'cross-site'}});assert.equal(cross.statusCode,403);
 const other=await request({method:'GET',url:'/api/challenge',headers:{}});assert.equal(other.statusCode,405);
});
