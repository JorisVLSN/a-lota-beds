import {createHash,randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
const adminToken='adm.'+randomBytes(32).toString('base64url');
process.env.CHALLENGE_ADMIN_HASH=createHash('sha256').update(adminToken).digest('hex');
process.env.CHALLENGE_SESSION_SECRET=randomBytes(48).toString('base64url');
const {handle}=await import('../lib/challenge.mjs');
async function req(action,body={},cookie){
 const r={headers:{},statusCode:null,data:null,setHeader(k,v){this.headers[k]=v},status(v){this.statusCode=v;return this;},json(v){this.data=v;return this;}};
 await handle({method:'POST',headers:{'content-type':'application/json',...(cookie?{cookie}:{})},body:{action,...body}},r);
 return r;
}
function cookie(r){assert.equal(r.statusCode,200);return r.headers['Set-Cookie'].split(';')[0];}
function ok(r,status=200){assert.equal(r.statusCode,status,JSON.stringify(r.data));return r.data;}
try{
 const ac=cookie(await req('login',{code:adminToken}));
 assert.equal(ok(await req('adminList',{},ac)).participants.length,0,'test branch must be empty');
 const base={hotel:'Validation Hotel One',participant:'Synthetic User One',city:'Prague',country:'Czechia',currency:'CZK',multiplier:25,logo:'',legacy:true};
 const p1=ok(await req('create',{profile:base},ac),201);
 const p2=ok(await req('create',{profile:{...base,hotel:'Validation Hotel Two',participant:'Synthetic User Two',country:'Belgium',currency:'EUR',multiplier:1,legacy:false}},ac),201);
 let a=cookie(await req('login',{code:p1.invite})),b=cookie(await req('login',{code:p2.invite}));
 assert.equal((await req('adminList',{},a)).statusCode,403);
 assert.equal((await req('board')).statusCode,401);
 let changed=ok(await req('setTask',{n:1,done:true},a));assert.deepEqual(changed.profile.completed,[1]);
 const duplicates=await Promise.all([req('setTask',{n:2,done:true},a),req('setTask',{n:3,done:true},a),req('setTask',{n:2,done:true},a)]);
 duplicates.forEach(r=>ok(r));
 assert.deepEqual(ok(await req('me',{},a)).profile.completed,[1,2,3]);
 assert.deepEqual(ok(await req('me',{},b)).profile.completed,[]);
 assert.equal(ok(await req('board',{},b)).participants.find(x=>x.id===p1.profile.id).completed.length,3);
 assert.equal((await req('setTask',{n:39,done:true},a)).statusCode,400);
 assert.equal((await req('importLegacy',{tasks:[1]},b)).statusCode,409);
 assert.deepEqual(ok(await req('importLegacy',{tasks:[1,5,6]},a)).profile.completed,[1,2,3,5,6]);
 assert.equal((await req('importLegacy',{tasks:[7]},a)).statusCode,409);
 assert.deepEqual(ok(await req('setTask',{n:2,done:false},a)).profile.completed,[1,3,5,6]);
 const replacement=ok(await req('rotate',{id:p1.profile.id},ac)).invite;
 assert.equal((await req('me',{},a)).statusCode,401);
 assert.equal((await req('login',{code:p1.invite})).statusCode,401);
 a=cookie(await req('login',{code:replacement}));
 assert.deepEqual(ok(await req('me',{},a)).profile.completed,[1,3,5,6]);
 ok(await req('setActive',{id:p2.profile.id,active:false},ac));
 assert.equal((await req('me',{},b)).statusCode,401);
 assert.equal(ok(await req('board',{},a)).participants.length,1);
 assert.equal(ok(await req('adminList',{},ac)).participants.length,2);
 console.log('PASS: database initialization, admin and participant invitations, authorization, shared ranking data, cross-device persistence, atomic task updates, legacy import, invitation rotation and pausing. Synthetic test branch only.');
 process.exit(0);
}catch(e){console.error(e.message);process.exit(1);}
