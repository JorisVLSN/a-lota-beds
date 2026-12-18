import {createHash, createHmac, randomBytes, randomUUID, timingSafeEqual} from 'node:crypto';
import pg from 'pg';
import {attachDatabasePool} from '@vercel/functions';
import {schema} from './schema.mjs';
export const taskIds=Array.from({length:38},(_,k)=>k+1);
const PROFILE_COLUMNS="id, profile - 'logoPng' AS profile, invite_hash, session_version, active, completed, legacy_imported, created_at, updated_at";
const COOKIE='mews_challenge_session',MAX_AGE=60*60*24*7,ID_RE=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
class HttpError extends Error{constructor(status,message){super(message);this.status=status;}}
const err=(status,message)=>{throw new HttpError(status,message);};
export function sha(value){return createHash('sha256').update(value).digest('hex');}
function safeEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
let pool,setup;
async function db(){
 const url=process.env.DATABASE_URL||process.env.POSTGRES_URL;
 if(!url)err(503,'The shared database is not connected yet. You can explore the sample preview in the meantime.');
 if(!pool){pool=new pg.Pool({connectionString:url,max:3,idleTimeoutMillis:10000,connectionTimeoutMillis:8000});attachDatabasePool(pool);}
 // The versioned, idempotent initial schema is confined to this app's own table on its dedicated database.
 if(!setup)setup=pool.query(schema).catch(x=>{setup=null;throw x;});
 await setup;return pool;
}
function secret(){let value=process.env.CHALLENGE_SESSION_SECRET;if(!value||value.length<32)err(503,'Challenge access is not configured yet.');return value;}
function sign(value){return createHmac('sha256',secret()).update(value).digest('base64url');}
function sessionCookie(role,id,version){
 const payload=Buffer.from(JSON.stringify({role,id,version,exp:Math.floor(Date.now()/1000)+MAX_AGE})).toString('base64url');
 return COOKIE+'='+payload+'.'+sign(payload)+'; Path=/api/challenge; HttpOnly; Secure; SameSite=Strict; Max-Age='+MAX_AGE;
}
function expiredCookie(){return COOKIE+'=; Path=/api/challenge; HttpOnly; Secure; SameSite=Strict; Max-Age=0';}
function readSession(req){
 const cookies=(req.headers.cookie||'').split(';').map(s=>s.trim());
 const raw=cookies.find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
 if(!raw)err(401,'Sign in with your invitation.');
 const [payload,signature,...extra]=raw.split('.');
 if(extra.length||!payload||!signature||!safeEqual(sign(payload),signature))err(401,'Sign in with your invitation.');
 let s;try{s=JSON.parse(Buffer.from(payload,'base64url').toString('utf8'));}catch{err(401,'Sign in with your invitation.');}
 if(!s||s.exp<Math.floor(Date.now()/1000)||!['admin','participant'].includes(s.role))err(401,'Sign in with your invitation.');
 if(s.role==='participant'&&!ID_RE.test(s.id))err(401,'Sign in with your invitation.');
 return s;
}
function textField(profile,key,max,required=false){let s=profile[key];if(typeof s!=='string')s='';s=s.trim();if(s.length>max||required&&!s)err(400,'Please enter a valid '+key+' (up to '+max+' characters).');return s;}
function validLogo(value,legacy,maxLength=250000){
 if(value==='')return '';
 if(value==='/logo.png'&&legacy)return value;
 if(typeof value!=='string'||value.length>maxLength)err(400,'Please upload a smaller logo.');
 const m=/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(value);
 if(!m)err(400,'Logo must be PNG, JPEG or WebP.');
 let bytes=Buffer.from(m[2],'base64'),type=m[1];
 const valid=type==='png'?bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')):type==='jpeg'?bytes[0]===255&&bytes[1]===216:bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP';
 if(!valid)err(400,'The uploaded logo is not a valid image.');
 return value;
}
export function normalizeProfile(p){
 if(!p||typeof p!=='object'||Array.isArray(p))err(400,'A hotel profile is required.');
 const currency=textField(p,'currency',3,true).toUpperCase(),multiplier=Number(p.multiplier);
 if(!/^[A-Z]{3}$/.test(currency))err(400,'Currency must be a three-letter code.');
 if(!Number.isFinite(multiplier)||multiplier<.01||multiplier>10000)err(400,'Choose an illustrative price multiplier between 0.01 and 10000.');
 const legacy=p.legacy===true;
 const logo=validLogo(p.logo||'',legacy);
 const logoPng=p.logoPng===undefined?undefined:validLogo(p.logoPng,false,1800000);
 if(logoPng!==undefined&&(!logo||!logoPng.startsWith('data:image/png;base64,')))err(400,'Use a genuine PNG for the hotel download.');
 return {participant:textField(p,'participant',100,true),hotel:textField(p,'hotel',100,true),slogan:textField(p,'slogan',160),city:textField(p,'city',80),country:textField(p,'country',80),address:textField(p,'address',200),legal:textField(p,'legal',100),currency,multiplier,legacy,logo,...(logoPng?{logoPng}:{})};
}
function profile(row,limited=false){
 const {logoPng:_download,...metadata}=row.profile;
 const r={...metadata,id:row.id,completed:[...new Set(row.completed)].sort((a,b)=>a-b),active:row.active,createdAt:row.created_at,updatedAt:row.updated_at,imported:row.legacy_imported};
 if(limited)return {id:r.id,hotel:r.hotel,participant:r.participant,slogan:r.slogan||'',country:r.country,city:r.city,logo:r.logo,completed:r.completed,active:r.active};
 return r;
}
function validateId(id){if(typeof id!=='string'||!ID_RE.test(id))err(400,'Invalid hotel.');return id;}
function invite(){return randomBytes(32).toString('base64url');}
async function loadParticipant(s,conn){
 const {rows}=await conn.query(`SELECT ${PROFILE_COLUMNS} FROM challenge_hotels WHERE id=$1 AND active AND session_version=$2`,[s.id,s.version]);
 if(!rows[0])err(401,'This invitation is no longer active. Ask your administrator for a new one.');
 return rows[0];
}
function admin(s){if(s.role!=='admin')err(403,'Administrator access required.');}
function participant(s){if(s.role!=='participant')err(403,'Participant access required.');}
export function logoAttachment(hotel,logo,logoPng){
 const value=logoPng||logo||'';
 const stem=String(hotel||'hotel').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80)||'hotel';
 if(!value)err(404,'No logo is available for this hotel.');
 const valid=validLogo(value,false,1800000);
 const m=/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(valid);
 if(!m)err(404,'No logo is available for this hotel.');
 return {bytes:Buffer.from(m[2],'base64'),type:'image/'+m[1],filename:stem+'-logo.'+(m[1]==='jpeg'?'jpg':m[1])};
}
async function downloadLogo(req,res){
 if(req.headers['sec-fetch-site']==='cross-site')err(403,'Request not allowed.');
 const s=readSession(req);participant(s);const conn=await db();
 const {rows}=await conn.query("SELECT profile->>'hotel' AS hotel, profile->>'logo' AS logo, profile->>'logoPng' AS png FROM challenge_hotels WHERE id=$1 AND active AND session_version=$2",[s.id,s.version]);
 if(!rows[0])err(401,'This invitation is no longer active. Ask your administrator for a new one.');
 const row=rows[0];
 if(row.logo==='/logo.png'){res.setHeader('Location','/logo.png');return res.status(302).end();}
 const asset=logoAttachment(row.hotel,row.logo,row.png);
 res.setHeader('Content-Type',asset.type);res.setHeader('Content-Disposition',`attachment; filename="${asset.filename}"`);res.setHeader('Content-Length',String(asset.bytes.length));
 return res.status(200).send(asset.bytes);
}
export async function handle(req,res){
 res.setHeader('Cache-Control','private, no-store, max-age=0');res.setHeader('X-Content-Type-Options','nosniff');
 function reply(status,result){res.status(status).json(result);}
 try{
 if(req.method==='GET'&&new URL(req.url||'/', 'http://localhost').searchParams.get('download')==='logo')return await downloadLogo(req,res);
 if(req.method!=='POST'){res.setHeader('Allow','GET, POST');err(405,'Use POST or the logo download link.');}
 if(!String(req.headers['content-type']||'').toLowerCase().startsWith('application/json'))err(415,'JSON required.');
 if(req.headers['sec-fetch-site']==='cross-site')err(403,'Request not allowed.');
 if(req.headers.origin){let host=new URL(req.headers.origin).host;if(host!==req.headers.host&&host!==req.headers['x-forwarded-host'])err(403,'Request not allowed.');}
 let body=req.body;if(typeof body==='string')try{body=JSON.parse(body);}catch{err(400,'Invalid JSON.');}
 if(!body||typeof body!=='object'||Array.isArray(body))err(400,'Invalid request.');
 const action=body.action;
 if(action==='logout'){res.setHeader('Set-Cookie',expiredCookie());return reply(200,{ok:true});}
 if(action==='login'){
  const code=body.code;
  if(typeof code!=='string'||code.length>160)err(401,'Invalid access code.');
  if(code.startsWith('adm.')&&safeEqual(sha(code),process.env.CHALLENGE_ADMIN_HASH||'')){
   await db();res.setHeader('Set-Cookie',sessionCookie('admin',null,1));return reply(200,{role:'admin'});
  }
  const [id,token,...extra]=code.split('.');
  if(extra.length||!ID_RE.test(id)||!token||!/^[-_A-Za-z0-9]{43}$/.test(token))err(401,'Invalid access code.');
  const conn=await db(),{rows}=await conn.query(`SELECT ${PROFILE_COLUMNS} FROM challenge_hotels WHERE id=$1 AND active`,[id]);
  if(!rows[0]||!safeEqual(sha(token),rows[0].invite_hash))err(401,'Invalid or expired invitation.');
  res.setHeader('Set-Cookie',sessionCookie('participant',id,rows[0].session_version));return reply(200,{role:'participant',profile:profile(rows[0])});
 }
 const s=readSession(req),conn=await db(),mine=s.role==='participant'?await loadParticipant(s,conn):null;
 if(action==='me')return reply(200,s.role==='admin'?{role:'admin'}:{role:'participant',profile:profile(mine)});
 if(action==='board'){const {rows}=await conn.query(`SELECT ${PROFILE_COLUMNS} FROM challenge_hotels WHERE active ORDER BY cardinality(completed) DESC, id`);return reply(200,{participants:rows.map(r=>profile(r,true))});}
 if(action==='setTask'){
  participant(s);const n=body.n,done=body.done;
  if(!taskIds.includes(n)||typeof done!=='boolean')err(400,'Invalid task update.');
  // The WHERE clause and atomic array update prevent cross-user and concurrent lost writes.
  const {rows}=await conn.query(`UPDATE challenge_hotels SET
    completed=CASE WHEN $3::boolean THEN CASE WHEN $4::integer=ANY(completed) THEN completed ELSE array_append(completed,$4::integer) END ELSE array_remove(completed,$4::integer) END,
    updated_at=CASE WHEN ($4::integer=ANY(completed)) IS DISTINCT FROM $3::boolean THEN now() ELSE updated_at END
    WHERE id=$1 AND session_version=$2 AND active RETURNING ${PROFILE_COLUMNS}`,[s.id,s.version,done,n]);
  if(!rows[0])err(401,'This invitation is no longer active.');return reply(200,{profile:profile(rows[0])});
 }
 if(action==='importLegacy'){
  participant(s);const tasks=body.tasks;
  if(!Array.isArray(tasks)||tasks.length>38||tasks.some(n=>!taskIds.includes(n)))err(400,'Invalid legacy tasks.');
  const {rows}=await conn.query(`UPDATE challenge_hotels SET completed=ARRAY(SELECT DISTINCT n FROM unnest(completed||$3::integer[]) AS n ORDER BY n),legacy_imported=true,updated_at=now()
    WHERE id=$1 AND session_version=$2 AND active AND NOT legacy_imported AND profile->>'legacy'='true' RETURNING ${PROFILE_COLUMNS}`,[s.id,s.version,tasks]);
  if(!rows[0])err(409,'This hotel is not eligible for a legacy import or has already imported progress.');
  return reply(200,{profile:profile(rows[0])});
 }
 admin(s);
 if(action==='adminList'){const {rows}=await conn.query(`SELECT ${PROFILE_COLUMNS} FROM challenge_hotels ORDER BY created_at`);return reply(200,{participants:rows.map(r=>profile(r))});}
 if(action==='create'){
  const p=normalizeProfile(body.profile),id=randomUUID(),token=invite();
  const {rows}=await conn.query(`INSERT INTO challenge_hotels(id,profile,invite_hash) VALUES($1,$2::jsonb,$3) RETURNING ${PROFILE_COLUMNS}`,[id,JSON.stringify(p),sha(token)]);
  return reply(201,{profile:profile(rows[0]),invite:id+'.'+token});
 }
 if(action==='edit'){
  const id=validateId(body.id),p=normalizeProfile(body.profile);
  const {rows}=await conn.query(`UPDATE challenge_hotels SET profile=$2::jsonb || CASE WHEN profile->>'logo'=($2::jsonb)->>'logo' AND profile ? 'logoPng' AND NOT ($2::jsonb ? 'logoPng') THEN jsonb_build_object('logoPng',profile->'logoPng') ELSE '{}'::jsonb END WHERE id=$1 RETURNING ${PROFILE_COLUMNS}`,[id,JSON.stringify(p)]);
  if(!rows[0])err(404,'Hotel not found.');return reply(200,{profile:profile(rows[0])});
 }
 if(action==='rotate'){
  const id=validateId(body.id),token=invite();
  const {rows}=await conn.query('UPDATE challenge_hotels SET invite_hash=$2,session_version=session_version+1 WHERE id=$1 RETURNING id',[id,sha(token)]);
  if(!rows[0])err(404,'Hotel not found.');return reply(200,{invite:id+'.'+token});
 }
 if(action==='setActive'){
  const id=validateId(body.id);if(typeof body.active!=='boolean')err(400,'Invalid status.');
  const {rows}=await conn.query('UPDATE challenge_hotels SET active=$2,session_version=session_version+1 WHERE id=$1 RETURNING id',[id,body.active]);
  if(!rows[0])err(404,'Hotel not found.');return reply(200,{ok:true});
 }
 err(400,'Unknown action.');
 }catch(error){
  if(error instanceof HttpError)return reply(error.status,{error:error.message});
  if(error.code==='23505')return reply(409,{error:'Only one hotel may be configured to import the original A Lota Beds progress.'});
  console.error('Challenge request failed:',error.code||error.name||'unknown');
  return reply(503,{error:'The shared challenge service is temporarily unavailable. Please try again later.'});
 }
}
