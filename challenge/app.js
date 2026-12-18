'use strict';
const $=s=>document.querySelector(s), TOTAL=SECTIONS.reduce((n,s)=>n+s.steps.length,0), ROOMS=28;
const ids=SECTIONS.flatMap(s=>s.steps.map(x=>x.n));
const params=new URLSearchParams(location.search), demo=params.has('demo'), demoAdmin=params.get('demo')==='admin';
let session=null, page='guide', section=0, opened=new Set(), board=[], working=false, toastTimer;
const sectionIcons=['◈','€','▦','↗','⇄','✦','⚑'];
const milestoneNames=['Foundation built','Finance ready','Rooms configured','Rates ready','Distribution connected','Guest journey ready','Go-live prepared'];
function e(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function pc(n){return Math.round(n/TOTAL*100);}
function initials(s){return (s||'Hotel').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();}
function logo(p,cls='avatar'){return `<span class="${cls}">${p.logo?`<img src="${e(p.logo)}" alt="${e(p.hotel)} logo">`:e(initials(p.hotel))}</span>`;}
function milestones(p){return SECTIONS.map((s,i)=>s.steps.every(t=>p.completed.includes(t.n))?i:-1).filter(i=>i>=0);}
function progress(n){return `<div class="bar" role="progressbar" aria-valuenow="${pc(n)}" aria-valuemin="0" aria-valuemax="100" aria-label="Task completion"><span style="width:${pc(n)}%"></span></div>`;}
function notify(message){const el=$('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3800);}
function sorted(list){return [...list].sort((a,b)=>b.completed.length-a.completed.length||a.hotel.localeCompare(b.hotel));}
function rankOf(p){return 1+board.filter(x=>x.completed.length>p.completed.length).length;}
function dateText(value){if(!value)return 'Not started';return new Intl.DateTimeFormat('en',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(value));}
function fake(id,hotel,participant,city,country,currency,count){return {id,hotel,participant,slogan:hotel==='The Marlow House'?'A memorable stay, every time.':'',city,country,currency,multiplier:1,address:'Fictional demo property',legal:hotel+' (demo)',website:'https://example.invalid',logo:'',completed:ids.slice(0,count),createdAt:new Date().toISOString(),updatedAt:count?new Date().toISOString():null,legacy:false,imported:false,active:true};}
const demos=[fake('demo-01','The Marlow House','Sample participant','Edinburgh','United Kingdom','GBP',18),fake('demo-02','Villa Juniper','Sample participant','Lisbon','Portugal','EUR',28),fake('demo-03','Hôtel Solstice','Sample participant','Lyon','France','EUR',11),fake('demo-04','The Elm Hotel','Sample participant','Prague','Czechia','CZK',5)];
async function api(action,data={}){
  if(demo)return demoApi(action,data);
  const response=await fetch('/api/challenge',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({action,...data}),cache:'no-store'});
  let result;try{result=await response.json();}catch{throw Error('The challenge service is not available yet. Please try again later.');}
  if(!response.ok)throw Error(result.error||'Unable to complete this request.');
  return result;
}
async function demoApi(action,data){
  if(action==='me')return demoAdmin?{role:'admin'}:{role:'participant',profile:demos[0]};
  if(action==='board')return {participants:demos.filter(p=>p.active)};
  if(action==='adminList')return {participants:demos};
  if(action==='setTask'){let p=demos[0];p.completed=data.done?[...new Set([...p.completed,data.n])]:p.completed.filter(n=>n!==data.n);p.updatedAt=new Date().toISOString();return {profile:p};}
  if(action==='create'){const p={...data.profile,id:'demo-'+Math.random().toString(36).slice(2,8),completed:[],active:true,createdAt:new Date().toISOString()};demos.push(p);return {profile:p,invite:'preview-only'};}
  if(action==='edit'){const p=demos.find(x=>x.id===data.id);Object.assign(p,data.profile);return {profile:p};}
  if(action==='rotate')return {invite:'preview-only'};
  if(action==='setActive'){demos.find(p=>p.id===data.id).active=data.active;return {};}
  return {};
}
async function loadBoard(){const result=await api(session.role==='admin'?'adminList':'board');board=result.participants;}
function account(){const nav=$('#nav'),account=$('#account');if(!session){nav.innerHTML='';account.innerHTML='';return;}
  const navItems=session.role==='admin'?[['admin','Manage hotels'],['leaderboard','Leaderboard']]:[['guide','My guide'],['leaderboard','Leaderboard']];
  nav.innerHTML=navItems.map(([id,label])=>`<button class="tab ${page===id?'active':''}" data-page="${id}">${label}</button>`).join('');
  nav.querySelectorAll('button').forEach(b=>b.onclick=()=>navigate(b.dataset.page));
  account.innerHTML=session.role==='admin'?`<span class="avatar">A</span><span class="account-name">Administrator</span>`:`${logo(session.profile)}<span class="account-name">${e(session.profile.participant)}</span>`;
  if(!demo){const logout=document.createElement('button');logout.className='btn small quiet';logout.textContent='Sign out';logout.onclick=async()=>{try{await api('logout');session=null;renderLogin();}catch(err){notify(err.message);}};account.append(logout);}
}
function renderLogin(error='',pending=false){
  session=null;account();
  $('#app').innerHTML=`<div class="login-wrap"><section class="panel login"><div class="eyebrow">Mews training</div><h1>Your hotel.<br>Your challenge.</h1><p>Use your personal invitation to access your branded training hotel and track your progress alongside the group.</p><form id="login-form"><label class="field">Invitation or administrator code<input name="code" type="password" placeholder="Enter your private access code" required autocomplete="off"></label>${error?`<div class="error" role="alert">${e(error)}</div>`:''}<button type="submit" class="btn primary" ${pending?'disabled':''}>${pending?'Signing in…':'Enter challenge →'}</button></form><small><a href="/challenge/?demo=1">Explore a sample hotel</a> · <a href="/">Original A Lota Beds guide</a></small></section></div>`;
  $('#login-form').onsubmit=async ev=>{ev.preventDefault();await signIn(ev.target.elements.code.value.trim());};
}
async function signIn(code){renderLogin('',true);try{const result=await api('login',{code});await activate(result);}catch(err){renderLogin(err.message);}}
async function activate(result){session=result;page=session.role==='admin'?'admin':'guide';await loadBoard();render();}
async function navigate(to){page=to;try{await loadBoard();}catch(err){notify(err.message);}render();window.scrollTo({top:0,behavior:'instant'});}
function render(){account();let html=demo?`<div class="demo-banner">Sample preview · changes here are not saved to the shared challenge. <a style="color:#20283c;text-decoration:underline" href="/challenge/?demo=${demoAdmin?'1':'admin'}">View ${demoAdmin?'participant':'admin'} preview</a></div>`:'';$('#app').innerHTML=html+'<div class="wrap" id="view"></div>';if(page==='leaderboard')renderLeaderboard();else if(page==='admin')renderAdmin();else renderGuide();}
function score(p){return p.completed.length*100;}
// Locale examples use December 2026 reference rates, not live fiscal advice. The hotel/staff are fictional.
const VAT_EXAMPLES={
 Germany:{room:7,food:7,coffee:19,water:19,wine:19,taxId:'USt-IdNr.',staff:['Mia Weber','Jonas Klein','Lea Fischer'],sources:[['German VAT Act, §12','https://www.gesetze-im-internet.de/ustg_1980/__12.html']]},
 France:{room:10,food:10,coffee:10,water:10,wine:20,taxId:'TVA intracommunautaire',staff:['Camille Moreau','Lucas Petit','Manon Dubois'],sources:[['Hotel VAT – French public service','https://entreprendre.service-public.gouv.fr/vosdroits/F37288'],['Food and drink VAT – French public service','https://entreprendre.service-public.gouv.fr/vosdroits/F22399']]},
 Spain:{room:10,food:10,coffee:10,water:10,wine:10,taxId:'NIF / IVA',staff:['Clara Martín','Pablo Ruiz','Elena García'],sources:[['Spanish Tax Agency – reduced VAT','https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-iva-2026/capitulo-04-sujetos-pasivos-repercusion-impositivo/tipo-impositivo/tipo-impositivo-reducido-10-ciento.html']]},
 Croatia:{room:13,food:13,coffee:25,water:25,wine:25,taxId:'OIB / PDV',staff:['Ivana Marić','Luka Kovač','Marta Babić'],sources:[['Croatian government tax overview','https://investcroatia.gov.hr/en/tax-system/']]}
};
const CITY_EXAMPLES={
 Berlin:{country:'Germany',landmarks:'the Brandenburg Gate and Museum Island',arrival:'Berlin Hauptbahnhof; plan onward travel by S-Bahn, U-Bahn or taxi',tax:'7.5% of the net accommodation charge, excluding extras; test both leisure and business stays',mode:'percentage',source:['Berlin overnight tax','https://service.berlin.de/dienstleistung/326105/']},
 Mulhouse:{country:'France',landmarks:'Place de la Réunion and the Musée de l’Automobile',arrival:'Mulhouse-Ville station; plan onward travel by local tram, bus or taxi',tax:'EUR 1.40 per taxable person per night, assuming a 3-star hotel for this 2026 exercise',mode:'nightly',source:['Mulhouse Alsace Agglomération tourist tax','https://www.m2a.fr/culture-tourisme/hebergements/declaration-taxe-de-sejour/'],tariffSource:['Published 2026 tariff resolution','https://politique.pappers.fr/commune/document/eaff1e7cd70a66786066a4e209b871f0']},
 Lyon:{country:'France',landmarks:'Vieux Lyon and the Basilica of Fourvière',arrival:'Lyon Part-Dieu station; plan onward travel by métro, tram or taxi',tax:'EUR 1.87 per taxable person per night, assuming a 3-star hotel for this 2026 exercise',mode:'nightly',source:['Métropole de Lyon 2026 tariff resolution','https://agora.grandlyon.com/portail/jsp/openfile.jsp?pdf=A9iCZwGvgK5FubNtu322bcS53GS0sK4fqUNzpPiImFcNNkx%2BTqSn6NcCoEvAfojpQXos53usMrm22QTPUoUGF5m0EYz1Q3%2FJsEWXbXXRMwtEmbNJeCGvBFTXHuKZSrIc2LbI2tDTY5zI6VurSCON0unlPZg%2FlCIU#page=62']},
 Paris:{country:'France',landmarks:'the Seine and the Eiffel Tower',arrival:'your arrival railway station; plan onward travel by métro, RER or taxi',tax:'EUR 5.53 per taxable adult per night, assuming a 3-star hotel for this 2026 exercise',mode:'nightly',source:['Paris 2026 tourist tax tariff','https://taxedesejour.paris.fr/includes/download/rv3R1V-Les-tarifs-en-vigueur-a-partir-du-1er-janvier-2026.pdf#page=1']},
 Granada:{country:'Spain',landmarks:'the Alhambra and the Albaicín',arrival:'Granada railway station; plan onward travel by local bus or taxi',tax:'No city-tax charge in this Andalusian demo; leave automatic city tax disabled and verify a zero-charge bill',mode:'disabled',source:['Andalusia regional tax list','https://www.juntadeandalucia.es/temas/administracion/impuestos/sistema-tributario.html']},
 Malaga:{country:'Spain',landmarks:'the Alcazaba and the historic centre',arrival:'Málaga María Zambrano station; plan onward travel by local bus, metro or taxi',tax:'No city-tax charge in this Andalusian demo; leave automatic city tax disabled and verify a zero-charge bill',mode:'disabled',source:['Andalusia regional tax list','https://www.juntadeandalucia.es/temas/administracion/impuestos/sistema-tributario.html']},
 Zagreb:{country:'Croatia',landmarks:'the Upper Town and Ban Jelačić Square',arrival:'Zagreb Glavni kolodvor; plan onward travel by tram or taxi',tax:'EUR 1.86 per taxable person per night for this 2026 exercise; check any exemptions',mode:'nightly',source:['City of Zagreb 2026 decision (official regulations list)','https://www.zagreb.hr/gradski-ured-za-gospodarstvo-ekolosku-odrzivost-i-strategijsko-planiranje/177494'],tariffSource:['2026 tariff proposal, Article 2','https://web.zagreb.hr/Sjednice/2021/sjednice_skupstine_2021.nsf/0/C12586DF003A998FC1258C040029D2BB/%24FILE/02%2BPrijedlog%2Bodluke.pdf#page=1']}
};
function refs(items){return items.filter(Boolean).map(([label,url])=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} ↗</a>`).join(' · ');}
function specializeTraining(x,p,n,kind){
 // Only the seven new locations: keep the original A Lota Beds guide and other profiles unchanged.
 if(p.legacy||!Object.hasOwn(CITY_EXAMPLES,p.city))return x;
 const c=CITY_EXAMPLES[p.city],v=VAT_EXAMPLES[c.country];
 if(c.country!==p.country||p.currency!=='EUR')return x;
 const city=e(p.city),hotel=e(p.hotel),taxSources=refs([c.source,c.tariffSource]),vatSources=refs(v.sources);
 const caution='Figures are for this simulated exercise, based on 2026 references. Recheck the rates, classification, exceptions and Mews configuration for your actual stay date with your trainer; do not use demo values in a live hotel.';
 const cafeNote=`For this dine-in café exercise, use ${v.food}% on prepared food, ${v.coffee}% on coffee, ${v.water}% on still water, and ${v.wine}% on wine. Treat any takeaway or bundled items separately. `;
 const taxLine=e(c.tax);
 const ruleCheck=c.mode==='disabled'?'Test a sample booking and confirm no automatic city-tax charge is added.':'Test taxable and exempt bookings and verify the correct tax appears exactly once, using the city-tax setting rather than a blanket Leisure rule.';
 if(n===3&&kind==='task')x=x.replace('VAT number:</strong> DEMO-TAX-ID',`VAT number (${e(v.taxId)}):</strong> DEMO-TAX-ID`).replace('share it with them directly, don\'t rely on this field alone.','use only a trainer-approved test value; do not enter or share actual taxpayer information.');
 if(n===5){x=x.replace('local landmarks or city streets',e(c.landmarks)).replace(`"${city} ${e(p.country)}"`,`"${city}" or "${e(c.landmarks)}"`);}
 if(n===6&&kind==='task'){
   x=x.replace('demo accommodation tax rate (confirm local treatment)',`${v.room}% VAT (room accommodation exercise)`)
   .replace('applicable local demo city-tax treatment',c.mode==='disabled'?'inactive placeholder for this scenario':'local tax category — verify the tax treatment with your trainer')
   .replace(/(Late Checkout|Early Check-in)<\/strong> — Revenue, demo standard tax rate/g,'$1</strong> — Revenue, select the trainer-approved rate for this separately charged extra')
   .replace('Revenue, demo zero-rated treatment (validate locally)','separate demo category; verify whether the refundable deposit is a taxable supply')
   .replace('demo food and non-alcoholic drink tax',`${v.food}% VAT for prepared food; ${v.coffee}% VAT for coffee and ${v.water}% for still water (use distinct categories if rates differ)`)
   .replace('demo alcohol tax rate (confirm local treatment)',`${v.wine}% VAT for wine served on site`);
   x+=`<p><strong>${city} reference:</strong> ${e(caution)} ${vatSources}.</p>`;
 }
 if(n===10&&kind==='task')x=x.replace('Configure a sample per-person, per-night city tax as instructed by your trainer; validate local rules before live use',`${taxLine}. ${e(caution)} ${taxSources}`);
 if(n===11&&kind==='concept')x=x.replace('City tax is per person per night.',c.mode==='percentage'?'Berlin city tax is calculated on the net accommodation charge.':c.mode==='disabled'?'This scenario does not add city tax.':'The local tourist tax exercise is per eligible person per night.');
 if(n===12){x=x.replace('holiday visitors, sailing guests, cultural tourists', 'holiday visitors, city-break guests, cultural tourists').replace(`${city} attracts visitors to local landmarks`,`${city} attracts visitors to ${e(c.landmarks)}`).replace('local tourist taxes may depend on the guest type and jurisdiction. If you have city tax configured, Mews uses the segment classification to decide whether to apply it automatically.',`city-tax eligibility depends on the applicable local rule, not just the leisure/business segment. ${taxLine}.`);}
 if(n===13&&kind==='task')x=x.replace('demo alcohol tax rate',`${v.wine}% VAT for wine served on site`).replace('The Café additional service is the fallback',`${e(cafeNote)} The Café additional service is the fallback`);
 if(n===14&&kind==='task')x=x.replace('views over the old town rooftops','views over the city rooftops').replace('steps from the local attractions. Upload','close to local attractions. Upload').replace('close to local attractions. Upload',`close to ${e(c.landmarks)}.&#34; Upload`);
 if(n===19){
   x=x.replace(/<li><strong>City tax<\/strong> —[^<]*<\/li>/,`<li><strong>City tax</strong> — ${taxLine}. Avoid double charging by using the trainer-confirmed local configuration.</li>`);
   x=x.replace(/<li><strong>Rule 1 — City Tax:<\/strong>[^<]*<\/li>/,`<li><strong>Rule 1 — City Tax validation:</strong> ${e(ruleCheck)} ${taxSources}.</li>`);
   x=x.replace('Now create three product rules.','Now validate the city-tax setup and create two product rules.').replace('Test all three: make a demo Leisure reservation and confirm City Tax appears;',`Test all three: ${e(ruleCheck)} Then`);
 }
 if(n===20||n===22)x=x.replaceAll('Demo Corporate Travel',`${city} Demo Corporate Travel`);
 if(n===25&&kind==='task')x=x.replace(`local transport directions appropriate to ${city}`,`${e(c.arrival)}. Do not send guests a map link to the fictional training address`);
 if(n===30){
   x=x.replace('Use the trainer-approved demo tax categories; local rules may differ.',`${e(cafeNote)} ${e(caution)} ${vatSources}.`);
   x=x.replace(/(<strong>(Espresso|Cappuccino|Americano|Homemade Pie \(slice\)|Still Water \(500ml\))<\/strong>[^<\n]*?)demo standard tax rate/g,(_,before,product)=>before+`${product.startsWith('Homemade')?v.food:product.startsWith('Still Water')?v.water:v.coffee}% VAT`);
   x=x.replace('demo alcohol tax rate',`${v.wine}% VAT (wine served on site)`);
 }
 if(n===31&&kind==='task')x=x.replaceAll('Alex Morgan',e(v.staff[0])).replaceAll('Sam Taylor',e(v.staff[1])).replaceAll('Jordan Lee',e(v.staff[2]));
 return x;
}

function localize(s,p,n,kind){
 if(!s)return '';
 const city=e(p.city||'your city'),country=e(p.country||'your country'),hotel=e(p.hotel),legal=e(p.legal||p.hotel+' (demo)'),address=e(p.address||[p.city,p.country].filter(Boolean).join(', ')||'Your demo property address'),currency=e(p.currency||'EUR');
 let x=s;
 // Local law and tax claims from the original were scenario-specific. Keep the exercise but make the required checks explicit.
 const replacements=[
 [/At A Lota Beds, you won't have a restaurant, but you still need at minimum/g,'In this boutique hotel scenario, you have a café rather than a full restaurant, but you still need at minimum'],
 [/legal company name, address, and OIB \(tax ID\)/g,'legal company name, address, and local tax ID'],
 [/HR12345678901/g,'DEMO-TAX-ID (use a test value agreed with your trainer)'],
 [/finance@alotabeds\.hr/g,'a trainer-approved test billing email'],
 [/A great photo of Šibenik — canals, the Damrak, city streets at night/g,'A great photo of '+city+' — local landmarks or city streets'],
 [/"Šibenik Croatia" or "Dalmatia"/g,'"'+city+' '+country+'"'],
 [/all images are free to use/g,'check the image license before using'],
 [/13% VAT \(Croatian standard for accommodation\)/g,'demo accommodation tax rate (confirm local treatment)'],
 [/0% VAT \(Šibenik tourist tax is net of VAT\)/g,'applicable local demo city-tax treatment'],
 [/25% VAT \(Croatia taxes alcohol at 25%\)/g,'demo alcohol tax rate (confirm local treatment)'],
 [/For each revenue category, set the correct VAT rate\. In Croatia[^<]*<\/p>/g,'For each revenue category, choose a training tax rate agreed with your trainer. Accommodation, food, drinks and tourist tax may have different treatment in '+country+'. Check the current local rules before applying a rate to a live property.</p>'],
 [/The bill header contains your hotel\x27s legal company details[^<]*<\/p>/g,'The bill header contains your hotel’s legal company details. Review the invoice requirements in '+country+' with the trainer before configuring a live system.</p>'],
 [/A Lota Beds d\.o\.o\. · Obala Jerka Šižgorića 1, 22000 Šibenik&lt;br&gt;OIB: 12345678901 · IBAN: HR1210010051863000160/g,legal+' · '+address+'&lt;br&gt;Demo tax ID · Demo payment details'],
 [/book direct at alotabeds\.hr for the best rate/g,'book direct for the best rate'],
 [/the Šibenik tourist tax \(boravišna pristojba \(tourist tax\)\), which must be set up here/g,'any applicable local tourist tax, configured only after confirming the scenario with your trainer'],
 [/Enable for Šibenik — set the rate per person per night \(currently €3 or 7% of the room rate, whichever is higher — check the current Šibenik rate\)/g,'Configure a sample per-person, per-night city tax as instructed by your trainer; validate local rules before live use'],
 [/in Šibenik, the tourist tax applies to leisure travellers but not to certain business visits/g,'local tourist taxes may depend on the guest type and jurisdiction'],
 [/Šibenik has a UNESCO old town and is close to Krka National Park/g,city+' attracts visitors to local landmarks'],
 [/common at a boutique Šibenik hotel/g,'common at a boutique hotel'],
 [/steps from the UNESCO cathedral\.pload/g,'close to local attractions. Upload'],
 [/panoramic views of the Adriatic sea or the old town/g,'views of the surrounding area'],
 [/exploring the Dalmatian coast together/g,'exploring '+city+' together'],
 [/Damrak\/city street/g,'the local city street'],
 [/Šibenik has consistent weekend demand/g,'assume consistent weekend demand in this demo'],
 [/Šibenik's tourist tax applies to every leisure guest and must appear on their bill/g,'the training scenario uses a sample city tax for leisure guests; confirm actual applicability locally'],
 [/the Šibenik tourist tax/g,'the configured sample city tax'],
 [/Herengracht 597, 1017 CE Šibenik, Croatia/g,'use the verified company address in your demo environment'],
 [/Kralja Zvonimira 12, 22000 Šibenik/g,'fictional test address in '+city],
 [/Jadranka d\.o\.o\./g,'Demo Corporate Travel'],
 [/In the Croatia \(and most of Europe\), this is a legal requirement — without it, your cancellation policy and house rules are difficult to enforce in a dispute\./g,'Confirm the consent and disclosure requirements in '+country+' before using terms in a live booking flow.'],
 [/public transport from Šibenik Šibenik bus station \(bus or taxi 10 min, or water taxi from the harbour\)/g,'local transport directions appropriate to '+city],
 [/it's a legal requirement in the Croatia\. By law, hotels must collect: full name, nationality, date of birth, passport\/ID number, and home address for foreign nationals\./g,'required guest fields depend on the property jurisdiction. Use only fictional guest data in the demo; check local requirements for live operations.'],
 [/Croatia \(HR\)/g,country],
 [/Croatia-based properties/g,'properties in '+country],
 [/In Croatia, food and non-alcoholic beverages are taxed at 13% VAT; alcoholic drinks at 25% VAT\./g,'Use the trainer-approved demo tax categories; local rules may differ.'],
 [/13% VAT \(food and non-alcoholic drinks\)/g,'demo food and non-alcoholic drink tax'],
 [/25% VAT \(alcohol\)/g,'demo alcohol tax rate'],
 [/13% VAT/g,'demo standard tax rate'],
 [/25% VAT/g,'demo alcohol tax rate'],
 [/0% VAT/g,'demo zero-rated treatment (validate locally)'],
 [/Petra Novaković[^<]*<\/strong> — petra@alotabeds\.hr, Department: Reception, Role: Manager/g,'Jordan Lee</strong> — trainer-approved test email, Department: Reception, Role: Manager'],
 [/Petra Novaković/g,'Alex Morgan'],[/Marko Bašić/g,'Sam Taylor'],
 [/petra@alotabeds\.hr|marko@alotabeds\.hr/g,'trainer-approved test email'],
 [/A Lota Beds d\.o\.o\./g,legal],
 [/Obala Jerka Šižgorića 1, 22000 Šibenik, Croatia/g,address],
 [/Obala Jerka Šižgorića 1, Šibenik, Croatia/g,address],
 [/A Lota Beds navy/g,'demo navy'],
 [/A Lota Beds/g,hotel],
 [/Šibenik(?:, Croatia)?/g,city],
 [/Croatia/g,country],
 [/Croatian/g,'local'],
 [/boravišna pristojba \(tourist tax\)/g,'local tourist tax']
 ];
 for(const [from,to] of replacements)x=x.replace(from,()=>to);
 // Demo amounts scale by an instructor-selected multiplier, not a quoted exchange rate.
 const m=Number(p.multiplier)||1;
 x=x.replace(/\bEUR\s+(\d+(?:\.\d+)?)/g,(_,n)=>currency+' '+String(Math.round(Number(n)*m*100)/100));
 x=x.replace(/\bEUR\b/g,currency);
 // Always use the assigned hotel logo for the existing logo upload task.
 x=x.replace(/<a id="logo-dl-btn"[^>]*>[^<]*<\/a>/g,p.logo?`<a class="btn" href="${p.logo==='/logo.png'?'/logo.png':'/api/challenge?download=logo'}" download>⬇ Download ${hotel} logo (PNG)</a>`:'<strong>Ask your challenge administrator for your hotel logo.</strong>');
 x=x.replace('PNG with transparent background — this file is ready to go','PNG with the logo’s supplied background — the download is ready to use');
 return specializeTraining(x,p,n,kind);
}
function legacyTasks(p){
 if(!p.legacy||p.imported||demo)return [];
 try{let s=JSON.parse(localStorage.getItem('alb_guide_v2')||'[]');return Array.isArray(s)?s.filter(n=>ids.includes(n)):[];}catch{return [];}
}
function renderGuide(){
 const p=session.profile,n=p.completed.length,sec=SECTIONS[section],ach=milestones(p),rooms=Math.floor(n/TOTAL*ROOMS),next=SECTIONS.flatMap(s=>s.steps).find(t=>!p.completed.includes(t.n));
 $('#view').innerHTML=`<section class="hero"><div><div class="eyebrow">Your training hotel</div><div class="intro">${logo(p,'hotel-logo')}<div><h1>${e(p.hotel)}</h1>${p.slogan?`<p class="hotel-slogan">${e(p.slogan)}</p>`:''}<p>${e([p.city,p.country].filter(Boolean).join(', ')||'Training property')} · 28-room boutique hotel</p></div></div><p>Welcome, ${e(p.participant)}. ${n===TOTAL?'Your hotel is ready to go live!':e(next?'Next up: '+next.title:'Continue your setup guide')}</p></div><div class="hero-right"><div class="big">${pc(n)}% <span>· ${n} of ${TOTAL} tasks</span></div>${progress(n)}<div class="room-track" aria-hidden="true">${Array.from({length:ROOMS},(_,i)=>`<span class="room ${i<rooms?'done':i===rooms&&n<TOTAL?'partial':''}"></span>`).join('')}</div><div class="room-label">${rooms} / 28 virtual rooms unlocked</div></div></section>
 <div class="kpis"><div class="stat"><div class="stat-icon">★</div><div><strong>${score(p).toLocaleString('en')}</strong><small>Challenge points</small></div></div><div class="stat"><div class="stat-icon">◇</div><div><strong>${ach.length} / ${SECTIONS.length}</strong><small>Section milestones</small></div></div><div class="stat"><div class="stat-icon">↗</div><div><strong>#${rankOf(p)}</strong><small>Group rank</small></div></div></div>
 ${legacyTasks(p).length?`<div class="notice"><strong>Existing A Lota Beds progress found.</strong> Import ${legacyTasks(p).length} previously completed tasks from this browser into your challenge profile. <button class="btn small" id="import">Import my progress</button></div>`:''}
 <div class="guide-grid"><aside class="sidebar"><h3>Training sections</h3>${SECTIONS.map((s,i)=>{const count=s.steps.filter(t=>p.completed.includes(t.n)).length;return `<button class="chapter ${section===i?'active':''} ${count===s.steps.length?'complete':''}" data-section="${i}"><span class="check">${count===s.steps.length?'✓':sectionIcons[i]}</span><span>${e(s.label)}</span><span class="counter">${count}/${s.steps.length}</span></button>`;}).join('')}</aside><section class="section-body">
 <div class="section-head"><div class="eyebrow">Section ${section+1} of ${SECTIONS.length}</div><h2>${e(sec.label)}</h2><p>${localize(sec.desc,p)}</p></div>
 ${section===0?`<div class="property-card"><h3>Property brief</h3>${[['Name',p.hotel],...(p.slogan?[['Slogan',p.slogan]]:[]),['Location',p.address||[p.city,p.country].filter(Boolean).join(', ')||'Trainer-selected location'],['Property type','Boutique hotel'],['Rooms','28 · 14 Standard, 10 Superior, 4 Family'],['Currency',p.currency+' · Demo pricing'],['Check-in / checkout','15:00 / 11:00'],['Channels','Booking.com, direct booking'],['Legal entity',p.legal||'Fictional demo entity'],['F&B','The Café · espresso bar & pie']].map(([a,b])=>`<div class="fact"><span>${e(a)}</span>${e(b)}</div>`).join('')}</div><div class="notice"><strong>Training environment only.</strong> Local tax, legal and payment values are illustrative; confirm any live configuration with your trainer. Use fictional guest and staff data.</div>`:''}
 <div class="checklist">${sec.steps.map(t=>{const done=p.completed.includes(t.n),isOpen=opened.has(t.n);return `<article class="step ${done?'complete':''}"><div class="step-head"><button class="step-toggle" data-task="${t.n}" aria-label="${done?'Undo':'Complete'} task ${t.n}" aria-pressed="${done}">${done?'✓':''}</button><button class="step-open" data-open="${t.n}" aria-expanded="${isOpen}"><span class="number">${String(t.n).padStart(2,'0')}</span><span class="label">${e(t.title)}</span>${t.critical?'<span class="tag critical">Critical</span>':t.optional?'<span class="tag optional">Optional</span>':sec.badge==='golive'?'<span class="tag">Go-live</span>':''}<span class="chevron">${isOpen?'▴':'▾'}</span></button></div>${isOpen?`<div class="step-body"><div class="zones"><div class="zone"><h4>What is this?</h4>${localize(t.concept,p,t.n,'concept')}</div><div class="zone task"><h4>What to do in your demo</h4>${localize(t.task,p,t.n,'task')}</div></div><div class="step-footer">${t.link?`<a href="${e(t.link)}" target="_blank" rel="noopener noreferrer">Mews help · ${e(t.linkLabel||'Read article')} ↗</a>`:'<span class="mini">Practice in your demo environment</span>'}<button class="btn ${done?'':'primary'} small" data-task="${t.n}">${done?'✓ Done — Undo':'✓ Mark as done'}</button></div></div>`:''}</article>`;}).join('')}</div><div class="controls">${section>0?`<button class="btn" data-section="${section-1}">← ${e(SECTIONS[section-1].label)}</button>`:'<span></span>'}${section<SECTIONS.length-1?`<button class="btn primary" data-section="${section+1}">Next: ${e(SECTIONS[section+1].label)} →</button>`:`<button class="btn primary" id="view-rank">View leaderboard →</button>`}</div></section></div>`;
 $('#view').querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>{section=Number(b.dataset.section);opened.clear();renderGuide();window.scrollTo({top:0,behavior:'instant'});});
 $('#view').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{let n=Number(b.dataset.open);opened.has(n)?opened.delete(n):opened.add(n);renderGuide();});
 $('#view').querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>toggleTask(Number(b.dataset.task)));
 if($('#view-rank'))$('#view-rank').onclick=()=>navigate('leaderboard');
 if($('#import'))$('#import').onclick=async()=>{let b=$('#import');b.disabled=true;try{const result=await api('importLegacy',{tasks:legacyTasks(p)});session.profile=result.profile;await loadBoard();renderGuide();notify('Your previous progress has been imported.');}catch(err){b.disabled=false;notify(err.message);}};
}
async function toggleTask(n){
 if(working)return;working=true;const p=session.profile,before=milestones(p).length,done=!p.completed.includes(n);
 document.querySelectorAll('[data-task]').forEach(b=>b.disabled=true);
 try{const r=await api('setTask',{n,done});session.profile=r.profile;try{await loadBoard();}catch{board=board.map(x=>x.id===r.profile.id?r.profile:x);}
 renderGuide();if(done){const after=milestones(r.profile).length;notify(after>before?'Milestone unlocked! +100 points':'Task complete · +100 points');}else notify('Task marked incomplete.');}
 catch(err){notify(err.message);renderGuide();}finally{working=false;}
}
function renderLeaderboard(){
 const list=sorted(board.filter(x=>x.active!==false)),me=session.profile,avg=list.length?Math.round(list.reduce((s,p)=>s+pc(p.completed.length),0)/list.length):0;
 $('#view').innerHTML=`<div class="toolbar"><div><div class="eyebrow">Shared challenge</div><h1>Hotel leaderboard</h1><p>One scenario, one scorecard. Every completed task earns 100 points; hotels with equal completion share the same rank.</p></div><button id="refresh" class="btn">↻ Refresh</button></div>
 <div class="kpis"><div class="stat"><div class="stat-icon">▦</div><div><strong>${list.length}</strong><small>Hotels competing</small></div></div><div class="stat"><div class="stat-icon">↗</div><div><strong>${avg}%</strong><small>Average completion</small></div></div><div class="stat"><div class="stat-icon">⚑</div><div><strong>${list.filter(p=>p.completed.length===TOTAL).length}</strong><small>Go-live ready</small></div></div></div>
 <div class="panel board"><h2>Standings</h2>${list.length?`<div class="scroll-x"><table class="table"><thead><tr><th>Rank</th><th>Hotel</th><th>Progress</th><th>Points</th><th>Milestones</th></tr></thead><tbody>${list.map((p,i)=>{const rank=1+list.filter(x=>x.completed.length>p.completed.length).length;return `<tr class="${me?.id===p.id?'me':''}"><td><span class="rank ${rank<=3?'top':''}">${String(rank).padStart(2,'0')}</span></td><td><div class="name-cell">${logo(p)}<div><strong>${e(p.hotel)} ${me?.id===p.id?'<span class="badge-pill">You</span>':''}</strong><small>${e([p.participant,p.city,p.country].filter(Boolean).join(' · '))}</small>${p.slogan?`<small class="board-slogan">${e(p.slogan)}</small>`:''}</div></div></td><td class="progress-cell"><div class="line"><strong>${pc(p.completed.length)}%</strong><span class="muted">${p.completed.length}/${TOTAL} tasks</span></div>${progress(p.completed.length)}</td><td><strong>${score(p).toLocaleString('en')}</strong></td><td><span class="badge-pill">${milestones(p).length}/${SECTIONS.length} unlocked</span>${p.completed.length===TOTAL?'<span class="badge-pill">Go-live ready</span>':''}</td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">No active hotels yet. Your administrator can invite the first participant.</div>'}</div>
 ${me?`<section class="milestones"><h2>Your achievements</h2><div class="milestone-grid">${milestoneNames.map((name,i)=>{const unlocked=milestones(me).includes(i);return `<div class="milestone ${unlocked?'done':''}"><span class="symbol">${unlocked?'✓':sectionIcons[i]}</span><h3>${name}</h3><span class="mini">${unlocked?'Unlocked':'Complete '+SECTIONS[i].label}</span></div>`;}).join('')}</div></section>`:''}`;
 $('#refresh').onclick=async()=>{try{await loadBoard();renderLeaderboard();notify('Standings refreshed.');}catch(err){notify(err.message);}};
}
function renderAdmin(){
 const active=board.filter(p=>p.active!==false),completed=active.filter(p=>p.completed.length===TOTAL).length;
 $('#view').innerHTML=`<div class="toolbar"><div><div class="eyebrow">Administration</div><h1>Manage training hotels</h1><p>Create a hotel for each participant, customize the branding and local demo details, and send their private invitation.</p></div><button class="btn primary" id="new-hotel">+ Add hotel</button></div>
 <div class="kpis"><div class="stat"><div class="stat-icon">▦</div><div><strong>${active.length}</strong><small>Active hotels</small></div></div><div class="stat"><div class="stat-icon">✓</div><div><strong>${completed}</strong><small>Completed challenges</small></div></div><div class="stat"><div class="stat-icon">★</div><div><strong>${active.reduce((a,p)=>a+p.completed.length,0)}</strong><small>Tasks completed</small></div></div></div>
 <div class="panel board"><div class="toolbar" style="padding:17px 18px 0;margin-bottom:8px"><h2 style="padding:0">Participants</h2><div class="split"><button id="refresh-admin" class="btn small">↻ Refresh</button><button id="export" class="btn small">Export CSV</button></div></div>${board.length?`<div class="scroll-x"><table class="table"><thead><tr><th>Hotel / participant</th><th>Progress</th><th>Last updated</th><th>Status</th><th>Actions</th></tr></thead><tbody>${sorted(board).map(p=>`<tr><td><div class="name-cell">${logo(p)}<div><strong>${e(p.hotel)}</strong><small>${e([p.participant,p.country].filter(Boolean).join(' · '))}</small>${p.slogan?`<small class="board-slogan">${e(p.slogan)}</small>`:''}</div></div></td><td class="progress-cell"><div class="line"><strong>${pc(p.completed.length)}%</strong><span class="muted">${p.completed.length}/${TOTAL}</span></div>${progress(p.completed.length)}</td><td class="mini">${e(dateText(p.updatedAt))}</td><td>${p.active!==false?'<span class="badge-pill">Active</span>':'<span class="mini">Paused</span>'}</td><td><div class="admin-actions"><button class="btn small" data-edit="${e(p.id)}">Edit</button><button class="btn small" data-invite="${e(p.id)}">New invite</button><button class="btn small ${p.active!==false?'danger':''}" data-active="${e(p.id)}">${p.active!==false?'Pause':'Resume'}</button></div></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty"><h3>No hotels yet</h3><p class="muted">Add your first hotel to begin the challenge.</p></div>'}</div>
 <div class="notice"><strong>Private invitations.</strong> Each new link replaces the previous one and signs that participant out of older sessions. Never publish invite links in the shared report.</div>`;
 $('#new-hotel').onclick=()=>hotelDialog();$('#refresh-admin').onclick=async()=>{try{await loadBoard();renderAdmin();}catch(err){notify(err.message);}};
 $('#view').querySelectorAll('[data-edit]').forEach(x=>x.onclick=()=>hotelDialog(board.find(p=>p.id===x.dataset.edit)));
 $('#view').querySelectorAll('[data-invite]').forEach(x=>x.onclick=()=>rotateDialog(x.dataset.invite));
 $('#view').querySelectorAll('[data-active]').forEach(x=>x.onclick=()=>activeDialog(x.dataset.active));
 $('#export').onclick=()=>exportCSV();
}
function exportCSV(){const escapeCSV=v=>'"'+String(v??'').replace(/^[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"';const lines=[['Hotel','Participant','Slogan','City','Country','Currency','Tasks completed','Total tasks','Completion %','Points','Milestones','Last updated','Active'],...sorted(board).map(p=>[p.hotel,p.participant,p.slogan,p.city,p.country,p.currency,p.completed.length,TOTAL,pc(p.completed.length),score(p),milestones(p).length,p.updatedAt,p.active!==false])];const blob=new Blob([lines.map(row=>row.map(escapeCSV).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='hotel-challenge-progress.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function closeDialog(){const dlg=$('#hotel-dialog');if(dlg.open)dlg.close();}
function showDialog(html){const dlg=$('#hotel-dialog');if(dlg.open)dlg.close();dlg.innerHTML=html;dlg.showModal();dlg.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeDialog);return dlg;}
function inviteDialog(p,code){const url=demo?'Preview only — invitations are available in the live challenge':location.origin+'/challenge/#'+code;
 const dlg=showDialog(`<div class="eyebrow">Private access</div><h2>Invitation for ${e(p.participant)}</h2><p class="muted">Send this link only to ${e(p.participant)}. It grants access to their training hotel and the shared leaderboard.</p><div class="invite" id="invite-value">${e(url)}</div><p class="mini">The old invitation is invalid after replacement. Copy this link now; the secret cannot be recovered later.</p><div class="dialog-actions"><button class="btn" data-close>Close</button><button class="btn primary" id="copy-invite">Copy invitation</button></div>`);dlg.querySelector('#copy-invite').onclick=async()=>{try{await navigator.clipboard.writeText(url);notify('Invitation copied.');}catch{notify('Select and copy the link above.');}};}
function rotateDialog(id){const p=board.find(x=>x.id===id);const dlg=showDialog(`<h2>Replace invitation?</h2><p class="muted">This signs ${e(p.participant)} out of old sessions and invalidates their current invite. Their progress stays saved.</p><div class="dialog-actions"><button class="btn" data-close>Cancel</button><button class="btn primary" id="confirm-rotate">Create new link</button></div>`);dlg.querySelector('#confirm-rotate').onclick=async ev=>{ev.target.disabled=true;try{const r=await api('rotate',{id});inviteDialog(p,r.invite);}catch(err){ev.target.disabled=false;notify(err.message);}};}
function activeDialog(id){const p=board.find(x=>x.id===id),active=p.active===false;const dlg=showDialog(`<h2>${active?'Resume':'Pause'} ${e(p.hotel)}?</h2><p class="muted">${active?'This restores access with the existing invite.':'This hides the hotel from participant standings and blocks access, without removing its saved progress.'}</p><div class="dialog-actions"><button class="btn" data-close>Cancel</button><button class="btn primary" id="confirm-active">${active?'Resume':'Pause'} hotel</button></div>`);dlg.querySelector('#confirm-active').onclick=async ev=>{ev.target.disabled=true;try{await api('setActive',{id,active});await loadBoard();closeDialog();renderAdmin();notify(active?'Hotel resumed.':'Hotel paused.');}catch(err){ev.target.disabled=false;notify(err.message);}};}
async function resizeLogo(file){
 if(!file)return {preview:'',png:''};if(!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Upload a PNG, JPEG or WebP logo.');
 if(file.size>5*1024*1024)throw Error('Choose a logo smaller than 5 MB.');
 const img=await createImageBitmap(file),size=Math.min(560,Math.max(img.width,img.height)),s=size/Math.max(img.width,img.height),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*s));canvas.height=Math.max(1,Math.round(img.height*s));const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();return {preview:canvas.toDataURL('image/webp',.86),png:canvas.toDataURL('image/png')};
}
function hotelDialog(p){let currentLogo=p?.logo||'',currentLogoPng='';const dlg=showDialog(`<h2>${p?'Edit training hotel':'Create training hotel'}</h2><form id="hotel-form"><div class="fields">
 <label class="field">Participant name *<input name="participant" required maxlength="100" value="${e(p?.participant)}" placeholder="e.g. Alex Morgan"></label><label class="field">Hotel name *<input name="hotel" required maxlength="100" value="${e(p?.hotel)}" placeholder="e.g. A Lota Beds"></label>
 <label class="field full">Hotel slogan<input name="slogan" maxlength="160" value="${e(p?.slogan)}" placeholder="Your hotel's tagline"></label>
 <label class="field">City<input name="city" maxlength="80" value="${e(p?.city)}" placeholder="e.g. Šibenik"></label><label class="field">Country<input name="country" maxlength="80" value="${e(p?.country)}" placeholder="e.g. Croatia"></label>
 <label class="field full">Demo property address<input name="address" maxlength="200" value="${e(p?.address)}" placeholder="Fictional example address"></label><label class="field full">Demo company / legal entity<input name="legal" maxlength="100" value="${e(p?.legal)}"></label>
 <label class="field">Currency (ISO code)<input name="currency" maxlength="3" pattern="[A-Za-z]{3}" required value="${e(p?.currency||'EUR')}"></label><label class="field">Illustrative price multiplier<input name="multiplier" type="number" min=".01" max="10000" step="any" value="${e(p?.multiplier||1)}"></label>
 <div class="field full"><span>Hotel logo (PNG, JPEG or WebP)</span><div class="logo-preview"><span id="logo-preview">${logo({hotel:p?.hotel||'Hotel',logo:currentLogo},'hotel-logo')}</span><input id="logo-file" type="file" accept="image/png,image/jpeg,image/webp"><button type="button" class="btn small" id="clear-logo">Clear</button></div></div>
 <label class="field inline full"><input name="legacy" type="checkbox" ${p?.legacy?'checked':''}> Allow transfer of original A Lota Beds browser progress (only for the original participant).</label><p class="mini full">All participants follow the same 28-room scenario and 38 tasks. The price multiplier is a fixed demo value, not a live exchange rate. The challenge shares hotel name, participant display name and progress with invited participants.</p>
 </div><div id="form-error" class="error" role="alert"></div><div class="dialog-actions"><button type="button" class="btn" data-close>Cancel</button><button type="submit" class="btn primary">${p?'Save changes':'Create hotel & invitation'}</button></div></form>`);
 const form=dlg.querySelector('form'),file=dlg.querySelector('#logo-file');
 file.onchange=async()=>{try{const converted=await resizeLogo(file.files[0]);currentLogo=converted.preview;currentLogoPng=converted.png;dlg.querySelector('#logo-preview').innerHTML=logo({hotel:form.elements.namedItem("hotel").value,logo:currentLogo},'hotel-logo');dlg.querySelector('#form-error').textContent='';}catch(err){dlg.querySelector('#form-error').textContent=err.message;}};
 dlg.querySelector('#clear-logo').onclick=()=>{currentLogo='';currentLogoPng='';file.value='';dlg.querySelector('#logo-preview').innerHTML=logo({hotel:form.elements.namedItem("hotel").value},'hotel-logo');};
 form.elements.namedItem("legacy").onchange=()=>{if(form.elements.namedItem("legacy").checked&&!currentLogo){currentLogo='/logo.png';dlg.querySelector('#logo-preview').innerHTML=logo({hotel:form.elements.namedItem("hotel").value,logo:currentLogo},'hotel-logo');}else if(!form.elements.namedItem("legacy").checked&&currentLogo==='/logo.png'){currentLogo='';dlg.querySelector('#logo-preview').innerHTML=logo({hotel:form.elements.namedItem("hotel").value},'hotel-logo');}};
 form.onsubmit=async ev=>{ev.preventDefault();const button=form.querySelector('button[type=submit]');button.disabled=true;const fields=new FormData(form);const profile={participant:fields.get('participant').trim(),hotel:fields.get('hotel').trim(),slogan:fields.get('slogan').trim(),city:fields.get('city').trim(),country:fields.get('country').trim(),address:fields.get('address').trim(),legal:fields.get('legal').trim(),currency:fields.get('currency').toUpperCase(),multiplier:Number(fields.get('multiplier')),logo:currentLogo,...(currentLogoPng?{logoPng:currentLogoPng}:{}),legacy:fields.get('legacy')==='on'};try{const r=await api(p?'edit':'create',{id:p?.id,profile});await loadBoard();renderAdmin();if(p){closeDialog();notify('Hotel updated.');}else inviteDialog(r.profile,r.invite);}catch(err){dlg.querySelector('#form-error').textContent=err.message;button.disabled=false;}};
}
async function init(){
 if(demo){await activate(await api('me'));return;}
 let code=location.hash.slice(1);if(code){history.replaceState(null,'',location.pathname+location.search);try{await signIn(decodeURIComponent(code));}catch{renderLogin('Invalid invitation.');}return;}
 try{await activate(await api('me'));}catch(err){renderLogin(err.message==='Sign in with your invitation.'?'':err.message);}
}
init();
