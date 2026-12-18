import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const ctx=vm.createContext({location:{search:''},URLSearchParams});
const course=readFileSync(new URL('../challenge/course.js',import.meta.url),'utf8');
const app=readFileSync(new URL('../challenge/app.js',import.meta.url),'utf8').replace(/\ninit\(\);\s*$/,'');
vm.runInContext(course+'\n'+app+'\nthis.review=p=>SECTIONS.flatMap(s=>s.steps.map(t=>({n:t.n,task:localize(t.task,p,t.n,"task"),concept:localize(t.concept,p,t.n,"concept")})));',ctx);
const make=(city,country,other={})=>({city,country,currency:'EUR',hotel:'Demo & Hotel',legal:'Demo GmbH (training)',address:'Fictional demo street',multiplier:1,...other});
const scenarios=[['Berlin','Germany',7,19,7,19,'7.5%'],['Mulhouse','France',10,10,10,20,'1.40'],['Lyon','France',10,10,10,20,'1.87'],['Paris','France',10,10,10,20,'5.53'],['Granada','Spain',10,10,10,10,'No city-tax charge'],['Malaga','Spain',10,10,10,10,'No city-tax charge'],['Zagreb','Croatia',13,25,13,25,'1.86']];
for(const [city,country,room,coffee,food,wine,cityTax] of scenarios){test(`${city}: preserves tasks and localizes the tax and hotel exercises`,()=>{
 const t=ctx.review(make(city,country));
 assert.equal(t.length,38);assert.equal(Array.from(t,x=>x.n).join(','),Array.from({length:38},(_,k)=>k+1).join(','));
 assert.match(t[5].task,new RegExp(`Accommodation</strong> — Revenue, ${room}% VAT`));
 assert.ok(t[9].task.includes(cityTax));assert.match(t[9].task,/2026 references/);assert.match(t[9].task,/https:\/\//);
 assert.match(t[29].task,new RegExp(`Espresso</strong> — EUR 2.5, ${coffee}% VAT`));
 assert.match(t[29].task,new RegExp(`Homemade Pie \\(slice\\)</strong> — EUR 4.5, ${food}% VAT`));
 assert.match(t[29].task,new RegExp(`House Wine \\(glass\\)</strong> — EUR 5, ${wine}% VAT`));
 assert.doesNotMatch(t[18].task,/Segment equals Leisure → Action: Add City Tax/);
 assert.doesNotMatch(t.map(x=>x.task+x.concept).join('\n'),/Šibenik|alotabeds\.hr|OIB: 12345678901|Dalmatian|Damrak|Jadranka/);
 assert.match(t[2].task,/Demo GmbH \(training\)/);assert.match(t[2].task,/Fictional demo street/);
 assert.match(t[3].task,/hotel logo/i);assert.match(t[16].task,/Standard EUR 120\/night/);
 if(country==='Spain')assert.match(t[18].task,/no automatic city-tax charge/);
});}
test('original and unconfigured profiles keep the neutral fallback',()=>{
 for(const p of [make('Šibenik','Croatia',{legacy:true}),make('Berlin','Germany',{legacy:true}),make('Berlin','France'),make('Prague','Czechia')]){
  const t=ctx.review(p);assert.match(t[5].task,/demo accommodation tax rate/);assert.doesNotMatch(t[9].task,/2026 references/);
 }
});
