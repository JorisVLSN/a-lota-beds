import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {normalizeProfile,logoAttachment} from '../lib/challenge.mjs';
// A real 1×1 PNG fixture, and a WebP signature fixture for the legacy-format fallback.
const png='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0YQAAAAASUVORK5CYII=';
const webp='data:image/webp;base64,'+Buffer.from('RIFF0000WEBP').toString('base64');
const p={hotel:'Hôtel du Mont Helene',participant:'Demo Participant',city:'Lyon',country:'France',currency:'EUR',multiplier:1,logo:webp,logoPng:png};
test('actual PNG download uses PNG MIME type, bytes and a safe hotel-specific filename',()=>{
 const a=logoAttachment(p.hotel,p.logo,p.logoPng);
 assert.equal(a.type,'image/png');assert.equal(a.filename,'hotel-du-mont-helene-logo.png');assert.equal(a.bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
 assert.equal(a.bytes.toString('base64'),png.split(',')[1]);
 assert.equal(logoAttachment('Lucile\'s LaFont Plaza',webp,png).filename,'lucile-s-lafont-plaza-logo.png');
});
test('no PNG override means native format is named correctly, not mislabeled',()=>{
 const a=logoAttachment('Demo',webp);assert.equal(a.type,'image/webp');assert.equal(a.filename,'demo-logo.webp');
});
test('profile accepts only real PNG data as the download variant',()=>{
 assert.equal(normalizeProfile(p).logoPng,png);assert.throws(()=>normalizeProfile({...p,logoPng:webp}));assert.throws(()=>normalizeProfile({...p,logoPng:'data:image/png;base64,abc'}));assert.throws(()=>normalizeProfile({...p,logo:'',logoPng:png}));
});
const ctx=vm.createContext({location:{search:''},URLSearchParams});
const app=readFileSync(new URL('../challenge/app.js',import.meta.url),'utf8').replace(/\ninit\(\);\s*$/,'');
const course=readFileSync(new URL('../challenge/course.js',import.meta.url),'utf8');
vm.runInContext(course+'\n'+app+'\nthis.markup=p=>localize(SECTIONS[0].steps[3].task,p,4,"task");',ctx);
test('guide uses ordinary authenticated HTTPS path for logo download and preserves legacy path',()=>{
 let html=ctx.markup(p);assert.match(html,/href="\/api\/challenge\?download=logo" download/);assert.doesNotMatch(html,/href="data:image/);assert.match(html,/logo \(PNG\)/);html=ctx.markup({...p,logo:'/logo.png',legacy:true});assert.match(html,/href="\/logo.png" download/);
});
