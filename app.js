// KPC platform - application script
// Text shown to users passes through t(); translations live in i18n.js.
{
// ---------- language ----------
const LANGS={en:{name:'English',dir:'ltr'},ar:{name:'العربية',dir:'rtl'},fr:{name:'Français',dir:'ltr'}};
let LANG='en';
try{const l=localStorage.getItem('kpc-lang');if(LANGS[l])LANG=l}catch(e){}
const I18N=window.KPC_I18N||{};
function t(k,v){let s=(LANG!=='en'&&I18N[LANG]&&I18N[LANG][k])||k;if(v)s=s.replace(/\{(\w+)\}/g,(m,n)=>v[n]!==undefined?v[n]:m);return s}
const loc=()=>LANG==='ar'?'ar':LANG==='fr'?'fr-FR':'en-GB';
const nf=(v,d=0)=>Number(v).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d});

// ---------- framework ----------
const DIMS=['Policy and regulation','Infrastructure and services','Data, monitoring and IoT','Markets and economic incentives','Institutional capacity and governance','Environmental pressure management'];
const PH={1:'Phase 1 - Policy and regulation',2:'Phase 2 - Infrastructure and services',3:'Phase 3 - Data, monitoring and IoT',4:'Phase 4 - Markets and incentives',A:'Track A - Institutional capacity',B:'Track B - Environmental safeguards'};
const PHS={1:'Policy and regulation',2:'Infrastructure and services',3:'Data, monitoring and IoT',4:'Markets and incentives'};
const CR=[
['1.1','National solid waste management (SWM) law in force',0,'Law enacted, with implementing regulations and a designated enforcement authority','Law enacted without implementing regulations, or SWM covered only by general environmental law','No national legal provision for SWM','Official gazette; regulations','1','Amend law; strengthen enforcement clauses','Draft and enact national SWM legislation'],
['1.2','CE principles embedded in national policy',0,'Adopted national CE strategy or roadmap with targets','CE referenced in development, environmental or climate policy without targets','No reference to CE','Strategy or policy document','1','Develop CE roadmap or action plan','Integrate CE into development and climate plans'],
['1.3','EPR legally mandated',0,'Mandated in national law for at least one priority stream, with an operating compliance scheme','Adopted in law without an operating scheme, or limited to sub-national or voluntary schemes','No EPR, or pilot projects only','EPR law; scheme reports','1','Extend EPR to an operating national scheme','Draft EPR regulations and producer obligations'],
['1.4','Industrial and hazardous waste formally regulated',0,'Licensing, manifest tracking and inspection in operation','Regulated in law, but tracking or inspection not operational','Not regulated','Permits; manifests; audits','1','Strengthen licensing, manifests and audits','Regulate industrial and hazardous waste'],
['2.1','Urban waste collection coverage',0,'At least 90% of urban population served by regular collection','60-89% of urban population served','Less than 60% served','Municipal service data (SDG 11.6.1)','2','Expand service zones; PPP collection contracts','Emergency collection reform; basic services'],
['2.2','Controlled disposal facilities in operation',1,'At least 90% of collected waste disposed of in sanitary landfills or controlled treatment','50-89%, or controlled facilities in major cities only','Less than 50%; open dumps predominate','Facility inventory; tonnage records','2','Upgrade dumpsites to controlled facilities','Close open dumps; build sanitary landfills'],
['2.3','Recycling and composting facilities operational',0,'Material recovery and organics treatment capacity serving major urban centres','Facilities at pilot scale or in limited locations','None operational','Facility list; throughput data','2','Pilot MRFs, composting and AD units','Invest in basic recovery infrastructure'],
['2.4','Construction and demolition (C&D) waste recovery',0,'C&D recovery required by regulation and recycling facilities operating','Either regulation or facilities in place, but not both','Neither in place','Regulations; facility data','2','Mandate C&D sorting; pilot recycling','Introduce C&D waste regulations'],
['3.1','National waste data system',0,'National database with at least annual reporting by municipalities','Database in place, but coverage or reporting irregular','No national database','Database; latest annual report','3','Standardise reporting formats','Establish central waste database'],
['3.2','Waste characterisation studies',0,'National composition study within the past five years using a standard method','Study older than five years, or city-level only','No study','Study reports','3','Institutionalise periodic surveys','Conduct baseline waste audits'],
['3.3','Digital tracking of waste',0,'Digital tracking in use nationally or in major cities for collection or hazardous waste','Pilot projects only','Not in use','Project or system documentation','3','Pilot smart bins and GPS tracking','Introduce basic digital monitoring'],
['4.1','Domestic recycling market',0,'Stable domestic demand for the main recyclable fractions','Demand for some fractions only, or dependent on exports or informal trade','No functioning market','Market and price data','4','Market stimulation policies','Government-backed offtake guarantees'],
['4.2','Financial incentives for CE',0,'Economic instruments in force, such as landfill taxes, deposit-refund schemes or tax incentives','Instruments adopted but limited in scope or not enforced','No instruments','Fiscal legislation; budget documents','4','Introduce tax reliefs and PPP incentives','Establish CE financing mechanisms'],
['4.3','Green public procurement',0,'Mandatory procurement rules with circular or recycled-content criteria','Voluntary guidelines or pilots','None','Procurement regulations','4','Pilot CE procurement','Mandate recycled content in public projects'],
['5.1','Clear institutional roles across government levels',0,'Mandates defined in law at national and local levels, with a coordination mechanism','Mandates defined but overlapping, or no coordination mechanism','Mandates undefined','Legal mandates; coordination terms of reference','A','Clarify mandates; coordination units','Institutional reform'],
['5.2','Enforcement capacity',0,'Regular inspections, with penalties applied','Irregular inspections, or penalties rarely applied','No effective enforcement','Inspection and penalty records','A','Train inspectors; digital inspections','Build enforcement units'],
['5.3','Informal sector integration',0,'Informal workers registered and integrated through contracts or cooperatives','Recognised in policy, or integration at pilot scale','Not recognised','Registration data; contracts','A','Register cooperatives','Social inclusion programmes'],
['6.1','Open dumping and burning controlled',1,'Prohibited and effectively controlled, with active monitoring','Prohibited, but persists in parts of the country','Widespread and not controlled','Monitoring and enforcement records','B','Targeted enforcement','Emergency environmental controls'],
['6.2','Landfill methane and pollution mitigation',0,'Gas capture, liners and leachate treatment at all major landfills','In place at some facilities','None','Facility permits; monitoring data','B','Expand gas capture and leachate treatment','Retrofit landfills'],
['6.3','Waste sector aligned with climate and SDG targets',0,'Waste measures in the NDC, and reporting on SDG indicators 11.6.1 and 12.5.1','Either NDC measures or SDG reporting','Neither','NDC; SDG progress reports','B','Add waste measures to NDC and SDG reporting','Integrate waste into climate and SDG planning']
].map(r=>({id:r[0],dim:+r[0][0]-1,name:r[1],crit:!!r[2],r2:r[3],r1:r[4],r0:r[5],evreq:r[6],ph:r[7],pa:r[8],na:r[9]}));
const PROVIDERS=['Ministry of Environment; legal affairs','Local government; operators','Environment agency; statistics office','Finance and industry ministries','Environment agency; local government','Environment agency; climate unit'];

// ---------- training case: Member State X (hypothetical) ----------
const VAL={
'1.1':[2,'Integrated Solid Waste Management Law (2019) and implementing regulations (2021); Environment Agency designated as enforcement authority','A'],
'1.2':[1,'CE referenced in the National Development Plan 2023-2030; no CE strategy or targets','A'],
'1.3':[1,'EPR for packaging adopted in law (2022); compliance scheme not yet operating','A'],
'1.4':[2,'Hazardous waste licensing and manifest system in operation; 2024 inspection report','B'],
'2.1':[2,'Local government service data 2024: 91% of urban population served by regular collection','B'],
'2.2':[1,'Facility inventory 2025: 62% of collected waste to sanitary landfills; controlled facilities in the capital and two cities only','B'],
'2.3':[2,'Material recovery and composting plants serving the five largest cities; throughput records 2024','B'],
'2.4':[1,'C&D recycling facility in the capital; no regulatory requirement for recovery','B'],
'3.1':[2,'National waste database with annual municipal reporting since 2020','A'],
'3.2':[1,'National composition study 2017, older than five years','A'],
'3.3':[1,'GPS tracking pilot for collection trucks in the capital','C'],
'4.1':[2,'Stable domestic demand for paper, PET and metals; price data from the recyclers association','B'],
'4.2':[2,'Landfill levy (2021) and tax relief for recycling investment in force','A'],
'4.3':[1,'Voluntary green procurement guidelines (2022)','A'],
'5.1':[2,'Mandates defined in the 2019 law; National Waste Coordination Committee terms of reference','A'],
'5.2':[1,'Inspections irregular outside the capital; few penalties applied (2024 enforcement report)','B'],
'5.3':[2,'Waste picker cooperatives registered and contracted in three cities','C'],
'6.1':[0,'Open burning reported at most rural dumpsites; no monitoring programme','B'],
'6.2':[1,'Gas capture and leachate treatment at the two newest landfills only','B'],
'6.3':[1,'Waste measures included in the updated NDC (2025); no SDG 12.5.1 reporting','A']};
const REASSESS={'6.1':[1,'Open burning ban enforced in 9 of 14 provinces; monitoring programme since 2027','B'],'3.2':[2,'National composition study 2027 using the standard method','A'],'5.2':[2,'Quarterly inspections in all provinces; penalty records 2027-2028','B']};
const DESK_ND=['1.4','2.3','2.4','3.3','4.2','5.2'];
const F=[['pop','Total population','people'],['served','Population served by regular collection','people'],['gen','MSW generated','tonnes per year'],['ctrl','MSW managed in controlled facilities','tonnes per year'],['rec','MSW recycled or composted, including measured informal recovery','tonnes per year'],['orgShare','Organic share of MSW','% of MSW'],['org','Organic waste composted or digested','tonnes per year']];
const IND=[
 {id:'O1',name:'Municipal solid waste generated per capita',unit:'kg/person/day',dir:-1,dec:2,link:'Annex A baseline',needs:['gen','pop'],f:r=>r.gen/r.pop/365*1000,formula:'MSW generated ÷ population ÷ 365 × 1000'},
 {id:'O2',name:'Population served by regular waste collection',unit:'%',dir:1,dec:0,link:'SDG 11.6.1',needs:['served','pop'],f:r=>100*r.served/r.pop,formula:'Population served ÷ total population'},
 {id:'O3',name:'MSW managed in controlled facilities',unit:'%',dir:1,dec:0,link:'SDG 11.6.1',needs:['ctrl','gen'],f:r=>100*r.ctrl/r.gen,formula:'Tonnes in controlled facilities ÷ tonnes generated'},
 {id:'O4',name:'Recycling and composting rate, including measured informal recovery',unit:'%',dir:1,dec:1,link:'SDG 12.5.1',needs:['rec','gen'],f:r=>100*r.rec/r.gen,formula:'Tonnes recycled or composted ÷ tonnes generated'},
 {id:'O5',name:'Organic waste recovered through composting or anaerobic digestion',unit:'%',dir:1,dec:1,link:'Criterion 2.3',needs:['org','gen','orgShare'],f:r=>100*r.org/(r.gen*r.orgShare/100),formula:'Organic tonnes treated ÷ (tonnes generated × organic share)'}];
const CAT={O1:['Municipalities; national statistics office','Annual','Weighbridge records where available; otherwise generation surveys'],O2:['Municipalities; service providers','Annual','UN-Habitat Waste Wise Cities Tool method, so SDG 11.6.1 returns can be reused'],O3:['Landfill and treatment operators','Quarterly','Waste Wise Cities Tool facility assessment defines controlled facilities'],O4:['Operators; recycler registers; informal sector surveys','Quarterly','Count informal recovery only where measured'],O5:['Composting and digestion operators; composition study','Annual','Organic share from the latest characterisation study (criterion 3.2)']};
function mk(pm,o1,o2,o3,o4,os,o5,conf,note){const pop=Math.round(pm*1e6),gen=Math.round(o1*pop*0.365/1000)*1000;
 return {pop,served:Math.round(o2/100*pop/1000)*1000,gen,ctrl:o3==null?null:Math.round(o3/100*gen),rec:o4==null?null:Math.round(o4/100*gen),orgShare:os,org:o5==null?null:Math.round(o5/100*gen*os/100),conf,note:t(note)}}
function monFor(k){
 const raw={};
 if(k==='desk')raw['2024']=mk(11.8,.92,78,null,null,null,null,'C','Published sources: national statistics yearbook; SDG 11.6.1 voluntary report');
 if(k==='validated'||k==='reassess'){
  raw['2024']=mk(11.8,.92,78,48,6,55,2,'B','Ministry of Local Government annual returns');
  raw['2025']=mk(12.0,.94,81,51,6.5,55,2.5,'B','Annual returns; operator reports');
  raw['2026']=mk(12.2,.95,83,54,7,55,k==='reassess'?3:null,'B',k==='reassess'?'Annual returns; operator reports':'Composting operators did not submit their 2026 return');}
 if(k==='reassess'){raw['2027']=mk(12.4,.95,85,58,8,55,3.5,'A','Central waste database');raw['2028']=mk(12.6,.94,87,62,9,54,4.5,'A','Central waste database; composition study 2027');}
 return {baseYear:'2024',targetYear:'2030',targets:k==='blank'?{}:{O1:0.90,O2:90,O3:75,O4:15,O5:10},raw};
}
const PROG={validated:{'6.1':['accepted','Environment Agency','delayed','Monitoring programme approved; enforcement budget not yet released'],'1.2':['accepted','Ministry of Environment','ontrack','Roadmap drafting committee formed'],'1.3':['accepted','Ministry of Industry','ontrack','Producer responsibility organisation being registered'],'5.2':['accepted','Environment Agency','ontrack','Inspector training underway'],'6.2':['accepted','Ministry of Local Government','notstarted',''],'6.3':['accepted','Ministry of Environment','completed','Waste measures submitted with NDC update'],'2.2':['accepted','Ministry of Local Government','ontrack','Feasibility studies for three dumpsites']}};
PROG.reassess=Object.fromEntries(Object.entries(PROG.validated).map(([k,v])=>[k,[v[0],v[1],k==='6.2'?'ontrack':'completed',v[3]]]));
const PEERS=[{name:'Member State Y',year:'2026',dims:[7,5,3,3,3,1],crit:{'2.2':1,'6.1':1},nd:2,ind:{O1:1.05,O2:85,O3:70,O4:9,O5:4},review:'reviewed'},
 {name:'Member State Z',year:'2025',dims:[8,7,5,5,4,4],crit:{'2.2':2,'6.1':2},nd:0,ind:{O1:1.30,O2:97,O3:92,O4:24,O5:18},review:'reviewed'},
 {name:'Member State W',year:'2026',dims:[3,3,1,2,2,1],crit:{'2.2':0,'6.1':0},nd:5,ind:{O1:0.60,O2:55,O3:30,O4:3,O5:null},review:'submitted'}];
const SETUP={country:'Member State X',scope:'national',sector:'',year:'2026',agency:'Ministry of Environment',focal:'National CE focal point'};
function scenario(k){
 const sc={};
 CR.forEach(c=>{const v=VAL[c.id];
  if(k==='blank')sc[c.id]={s:null,ev:'',conf:''};
  else if(k==='desk')sc[c.id]=DESK_ND.includes(c.id)?{s:'nd',ev:'',conf:''}:{s:v[0],ev:t('Secondary source: {ev}',{ev:t(v[1])}),conf:v[2]==='A'?'B':'C'};
  else{const w=k==='reassess'&&REASSESS[c.id]||v;sc[c.id]={s:w[0],ev:t(w[1]),conf:w[2]}}});
 const actions={};Object.entries(PROG[k]||{}).forEach(([id,p])=>actions[id]={status:p[0],owner:t(p[1]),progress:p[2],pnote:p[3]?t(p[3]):''});
 const o={v:3,scenario:k,setup:{...SETUP,agency:t(SETUP.agency),focal:t(SETUP.focal),country:k==='blank'?'':t(SETUP.country),year:k==='reassess'?'2028':k==='desk'?'2025':SETUP.year},scores:sc,actions,mon:monFor(k),bench:{vis:'named'},cycles:[]};
 if(k==='reassess')o.cycles=[{year:'2026',scores:Object.fromEntries(CR.map(c=>[c.id,VAL[c.id][0]])),total:28,max:40,level:'Moderate'}];
 return o;
}
function emptyWorkspace(country,year){const o=scenario('blank');o.scenario='live';o.setup.country=country||'';o.setup.year=year||String(new Date().getFullYear());o.mon.targets={};return o}

// ---------- state ----------
const KEY='kpc-platform-r3';
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
if(!S||S.v!==3)S=scenario('validated');
let MODE='training'; // 'training' (this browser) or 'live' (shared database)
const LIVE={ws:null,dirty:false,timer:null,saving:false,msg:''};
function save(){
 if(MODE==='training'){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){};return}
 LIVE.dirty=true;clearTimeout(LIVE.timer);LIVE.timer=setTimeout(()=>Cloud.saveWorkspace(),1200);
}
const esc=x=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const SCN={desk:'Desk baseline (2025)',validated:'Validated assessment (2026)',reassess:'Reassessment (2028)',blank:'Blank assessment'};
const LV=L=>t(L); // level names are dictionary keys: Low, Moderate, Advanced, Incomplete

// ---------- calculations ----------
function calc(){
 const d=DIMS.map(()=>({s:0,m:0,nd:0,na:0,un:0}));
 let s=0,m=0,nd=0,na=0,un=0,noev=0;const conf={A:0,B:0,C:0};
 CR.forEach(c=>{const x=S.scores[c.id],D=d[c.dim];
  if(x.s==='na'){na++;D.na++;return}
  m+=2;D.m+=2;
  if(x.s===null){un++;D.un++;return}
  if(x.s==='nd'){nd++;D.nd++;return}
  s+=x.s;D.s+=x.s;
  if(x.s>0&&!String(x.ev||'').trim())noev++;
  if(x.conf)conf[x.conf]++;});
 const pct=m?s/m:0,usePct=na>0||S.setup.scope!=='national';
 const band=usePct?(pct>=.7?'Advanced':pct>=.35?'Moderate':'Low'):(s>=28?'Advanced':s>=14?'Moderate':'Low');
 const crit=CR.filter(c=>c.crit&&S.scores[c.id].s!=='na').map(c=>({c,s:S.scores[c.id].s}));
 const critOK=crit.every(x=>x.s===2);
 let level=band,capped=false;
 if(band==='Advanced'&&!critOK){level='Moderate';capped=true}
 return {d,s,m,pct,nd,na,un,noev,conf,scored:conf.A+conf.B+conf.C,band,level,capped,crit,critOK,usePct,complete:un===0};
}
function gates(){
 const ok=id=>{const x=S.scores[id];if(x.s==='na'||x.s===2)return 'met';if(x.s===1&&S.actions[id]?.funded)return 'funded';return 'no'};
 const G=[1,2,3,4].map(p=>{
  const f=ph=>CR.filter(c=>c.ph===ph&&ok(c.id)==='no').map(c=>c.id);
  const pf=f(String(p)),af=f('A'),bf=f('B');
  const critFail=CR.filter(c=>c.crit&&S.scores[c.id].s!=='na'&&!(S.scores[c.id].s>=1)).map(c=>c.id);
  return {p,pf,af,bf,critFail,met:!pf.length&&!af.length&&!bf.length&&!critFail.length};});
 return {G,start:(G.find(g=>!g.met)||{p:5}).p};
}
function actions(){
 const {start}=gates(),out=[];
 CR.forEach(c=>{const x=S.scores[c.id];if(x.s===2||x.s==='na'||x.s===null)return;
  let text,why,hz,type;
  if(x.s==='nd'){text=t('Obtain evidence for criterion {id}: {ev}',{id:c.id,ev:t(c.evreq)});why='Not demonstrated: close the information gap before planning implementation';hz='short';type='Data'}
  else{text=t(x.s===1?c.pa:c.na);type=x.s===1?'Upgrade':'Foundational';
   if(c.ph==='A'||c.ph==='B'){hz='short';why='Tracks A and B are checked at every gate'}
   else if(c.crit&&x.s===0){hz='short';why='Critical criterion not in place'}
   else{const p=+c.ph;hz=p<=start?'short':p===start+1?'medium':'long';why=p<=start?'In the starting phase':p===start+1?'In the phase after the starting phase':'In a later phase'}}
  const u=S.actions[c.id]||{};
  out.push({id:c.id,c,type,sugg:text,text:u.text??text,why,hz:u.hz||hz,auto:hz,owner:u.owner||'',status:u.status||'proposed',funded:!!u.funded,partial:x.s===1,progress:u.progress||'notstarted',pnote:u.pnote||''});});
 return out;
}
const num=v=>v==null||v===''||isNaN(v)?null:+v;
const years=()=>Object.keys(S.mon.raw).sort();
function indVal(I,y){const r=S.mon.raw[y];if(!r||I.needs.some(k=>num(r[k])==null))return null;const v=I.f(Object.fromEntries(I.needs.map(k=>[k,+r[k]])));return isFinite(v)?v:null}
const fmt=(v,I)=>v==null?'-':nf(v,I.dec)+(I.unit==='%'?'%':'');
function status(I){
 const ys=years().filter(y=>indVal(I,y)!=null),T=num(S.mon.targets[I.id]),last=years().slice(-1)[0];
 if(!ys.length)return {k:'nodata',t:'No data',a:'·'};
 const by=ys.includes(S.mon.baseYear)?S.mon.baseYear:ys[0],ly=ys[ys.length-1],b=indVal(I,by),l=indVal(I,ly);
 const o={by,ly,b,l,T,missing:last&&ly!==last?last:null};
 if(T==null)return {...o,k:'notarget',t:'No target set',a:'·'};
 if(ly===by)return {...o,k:'base',t:'Baseline only',a:'·'};
 if((I.dir>0&&l>=T)||(I.dir<0&&l<=T))return {...o,k:'ok',t:'Target reached',a:'✓'};
 const req=(T-b)/(+S.mon.targetYear-+by),act=(l-b)/(+ly-+by),r=req?act/req:0;
 if(r>=1)return {...o,k:'ok',t:'On track',a:'↑'};
 if(r>=.5)return {...o,k:'mod',t:'Moderately improving',a:'↗'};
 if(r>=0)return {...o,k:'stag',t:'Stagnating',a:'→'};
 return {...o,k:'bad',t:'Worsening',a:'↓'};
}
const peerTotal=p=>p.dims.reduce((a,b)=>a+b,0);
const peerLevel=p=>{const tt=peerTotal(p);let L=tt>=28?'Advanced':tt>=14?'Moderate':'Low';if(L==='Advanced'&&!(p.crit['2.2']===2&&p.crit['6.1']===2))L='Moderate';return L};
const dimsOf=sc=>DIMS.map((_,i)=>CR.filter(c=>c.dim===i).reduce((a,c)=>a+(typeof sc[c.id]==='number'?sc[c.id]:0),0));
function snap(){const K=calc();return {year:S.setup.year,scores:Object.fromEntries(CR.map(c=>[c.id,S.scores[c.id].s])),total:K.s,max:K.m,level:K.complete?K.level:'Incomplete'}}
function summary(){const K=calc();return {total:K.s,max:K.m,level:K.complete?K.level:'Incomplete',dims:dimsOf(Object.fromEntries(CR.map(c=>[c.id,S.scores[c.id].s]))),c22:S.scores['2.2'].s,c61:S.scores['6.1'].s,nd:K.nd,o3:status(IND[2]).l??null,year:S.setup.year}}

// ---------- small views ----------
const lvl=L=>`<span class="lvl ${L}">${esc(LV(L))}</span>`;
const cellCls=s=>s===2?'c2':s===1?'c1':s===0?'c0':s==='nd'?'cnd':s==='na'?'cna':'cnull';
const cellTxt=s=>s===null||s===undefined?'-':s==='nd'?t('ND'):s==='na'?t('N/A'):s;
const scoreLine=K=>K.usePct?`${nf(100*K.pct)}%`:`${K.s} / ${K.m}`;
const stChip=s=>`<span class="st st-${s.k}">${s.a} ${esc(t(s.t))}</span>`;
function dimBars(K){return K.d.map((D,i)=>{const w=D.m?100*D.s/D.m:0,col=!D.m?'var(--nd)':w>=70?'var(--ad)':w>=35?'var(--mo)':'var(--lo)';
 return `<div class="hb"><span>${t(DIMS[i])}</span><span class="tr"><i style="width:${w}%;background:${col}"></i></span><span class="v">${D.s}/${D.m}</span></div>`}).join('')}
function grid(){return DIMS.map((n,i)=>`<div class="dimrow"><span>${t(n)}</span><div class="cells">${CR.filter(c=>c.dim===i).map(c=>`<a href="#assess/${i}" class="cell ${cellCls(S.scores[c.id].s)}" title="${esc(t(c.name))}">${c.id}${c.crit?'*':''}<small>${cellTxt(S.scores[c.id].s)}</small></a>`).join('')}</div></div>`).join('')+
 `<div class="legend"><span><i class="c2"></i>${t('2 In place')}</span><span><i class="c1"></i>${t('1 Partial')}</span><span><i class="c0"></i>${t('0 Not in place')}</span><span><i class="cnd"></i>${t('ND Not demonstrated')}</span><span><i class="cna"></i>${t('N/A Not applicable')}</span><span>${t('* Critical criterion')}</span></div>`}
const scopeName=()=>S.setup.scope==='national'?t('National'):esc(S.setup.sector||t(S.setup.scope==='city'?'City or region':'Sector or waste stream'));
const phName=p=>t(PH[p]);
const hzName=h=>t({short:'Short term',medium:'Medium term',long:'Long term'}[h]);
const PROGN={notstarted:'Not started',ontrack:'On track',delayed:'Delayed',completed:'Completed'};
const canEdit=()=>MODE==='training'||Cloud.canEdit();

// ---------- pages ----------
const R={};
// ---------- guidance: stages, next step, welcome ----------
const DHELP=['Does the country have the laws and policies a circular economy needs, such as a waste law, a circular economy strategy and producer responsibility?','Are there regular collection services, controlled disposal sites, and facilities for recycling and composting?','Does the country measure its waste, with sound statistics, composition studies and digital monitoring?','Do prices, taxes, markets and public purchasing reward recycling and reuse?','Are responsibilities clear, with trained staff, budgets and coordination between agencies?','Are the pollution and climate pressures from waste, such as open dumping, burning and methane, under control?'];
const ICO={setup:'<path d="M4 6h16M4 12h10M4 18h7"/>',assess:'<path d="M5 13l4 4L19 7"/>',plan:'<path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/>',monitor:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',report:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',done:'<path d="M5 13l4 4L19 7"/>'};
const ico=(k,sz=22)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
function stages(){const K=calc(),A=actions(),done=20-K.un,dec=A.filter(a=>a.status!=='proposed').length,acc=A.filter(a=>a.status==='accepted').length,ys=years(),l=ys[ys.length-1],li=l?IND.filter(I=>indVal(I,l)!=null).length:0,cy=(S.cycles||[]).length;
 const st=(d,p)=>d?'done':p?'doing':'todo';
 return [
 {n:0,k:'setup',href:'#setup',title:'Set up',what:'Enter the country, the scope of the assessment and the lead agency.',get:'A workspace for this assessment',state:st(!!S.setup.country,false),info:t(S.setup.country?'Complete':'To do')},
 {n:1,k:'assess',href:'#assess/0',title:'Assess readiness',what:'Score 20 criteria in six areas and record the evidence for each score.',get:'A readiness score and level',state:st(K.un===0,done>0),info:t('{n} of 20 criteria scored',{n:done})},
 {n:2,k:'plan',href:'#roadmap',title:'Plan actions',what:'Review the suggested actions, agree owners and timing, and accept or reject each one.',get:'A phased roadmap with gates',state:st(K.complete&&dec===A.length,dec>0),info:t('{a} of {b} actions accepted',{a:acc,b:A.length})},
 {n:3,k:'monitor',href:'#data',title:'Monitor progress',what:'Enter the five indicators each year and compare them with the targets.',get:'Progress against targets',state:st(li===5,li>0),info:l?t('{n} of 5 indicators for {y}',{n:li,y:l}):t('No returns yet')},
 {n:4,k:'report',href:'#bench',title:'Benchmark and report',what:'Record the assessment cycle, compare with peers and produce the national report.',get:'A national report',state:st(cy>0,false),info:t('{n} earlier cycles recorded',{n:cy})}]}
function nextStep(){const SG=stages(),K=calc(),A=actions(),cur=SG.find(x=>x.state!=='done');
 if(!cur)return {s:null,href:'#report',head:t('All five stages are complete'),body:t('Read the national report, then plan the next reassessment to measure change.'),btn:t('Open the national report')};
 if(cur.k==='setup')return {s:cur,href:'#setup',head:t('Start with the country details'),body:t('Enter the country, the scope and the lead agency. It takes a few minutes.'),btn:t('Open set up')};
 if(cur.k==='assess'){const di=Math.max(0,K.d.findIndex(D=>D.un>0));return {s:cur,href:'#assess/'+di,head:K.un===20?t('Score the readiness criteria'):t('Continue the assessment: {n} criteria left',{n:K.un}),body:t('Next area: {d}. Choose the description that best matches the country, and add the evidence.',{d:'<b>'+t(DIMS[di])+'</b>'}),btn:K.un===20?t('Start the assessment'):t('Continue scoring')}}
 if(cur.k==='plan'){const n=A.filter(a=>a.status==='proposed').length;return {s:cur,href:'#roadmap',head:t('Decide on the suggested actions'),body:t('{n} suggested actions are waiting for a decision. Accept or reject each one and name an owner.',{n}),btn:t('Open the roadmap')}}
 if(cur.k==='monitor')return {s:cur,href:'#data',head:t('Enter the monitoring data'),body:t('Add this year\'s figures for the five outcome indicators, so progress can be tracked against the targets.'),btn:t('Enter data')};
 return {s:cur,href:'#bench',head:t('Record the cycle and report'),body:t('Record this assessment as a cycle, compare it with peers, then produce the national report.'),btn:t('Open benchmarking')}}
function nextCard(N){return `<div class="nextc"><div class="nx-ic">${ico(N.s?N.s.k:'done',26)}</div><div><span class="eyebrow">${t('Your next step')}${N.s?' · '+t('Stage {n}',{n:N.s.n}):''}</span><h2>${N.head}</h2><p>${N.body}</p></div><a class="btn pri big" href="${N.href}">${N.btn} <span aria-hidden="true">${LANGS[LANG].dir==='rtl'?'←':'→'}</span></a></div>`}
function routeHTML(SG,full){return `<ol class="route${full?' full':''}">${SG.map(x=>`<li class="stn ${x.state}"><a href="${x.href}"><span class="dot">${x.state==='done'?ico('done',24):ico(x.k,24)}</span><span class="stx"><span class="snum">${t('Stage {n}',{n:x.n})} · <i>${t({done:'Done',doing:'In progress',todo:'Not started'}[x.state])}</i></span><b>${t(x.title)}</b>${full?`<span class="what">${t(x.what)}</span><span class="get">${t('You get')}: ${t(x.get)}</span>`:''}<span class="sinfo">${x.info}</span></span></a></li>`).join('')}</ol>`}

function roadmapFig(){const {G}=gates(),dot=id=>{const v=S.scores[id].s,c=v===2?'c2':v===1?'c1':v===0?'c0':v==='nd'?'cnd':v==='na'?'cna':'cnull',l=v===2?t('In place'):v===1?t('Partial'):v===0?t('Not in place'):v==='nd'?t('Not demonstrated'):v==='na'?t('Not applicable'):t('Not yet scored');return `<span class="rdot ${c}" title="${esc(t('Current score'))}: ${esc(l)}" role="img" aria-label="${esc(t('Current score'))}: ${esc(l)}"></span>`};
 const crit=c=>c.crit?`<span class="crit">${t('CRITICAL')}</span>`:'';
 const track=(k,cls,name)=>`<div class="rm-trk ${cls}"><div class="rm-th"><b>${t('Track {k}',{k})} · ${name}</b><small>${t('Runs alongside Phases 1–4; checked at every gate')}</small></div>${CR.filter(c=>c.ph===k).map(c=>`<div class="rm-ti"><div class="rm-q">${dot(c.id)}<b class="rm-id">${c.id}</b><span>${esc(t(c.name))}${crit(c)}</span></div><div class="rm-pn"><span class="rm-p">${t('Partial')}:</span> ${esc(t(c.pa))} · <span class="rm-n">${t('Not in place')}:</span> ${esc(t(c.na))}</div></div>`).join('')}</div>`;
 const ret={3:[['R1',2]],4:[['R2',2],['R3',1]]};
 const phase=p=>`<div class="rm-ph p${p}"><div class="rm-phh"><span><small>${t('Phase {n}',{n:p})}</small> ${t(PHS[p])}</span><span class="rm-it">↻ ${t('iterate until gate {n} is met',{n:p})}</span>${(ret[p]||[]).map(([r,to])=>`<span class="rm-ret">${r} → ${t('Phase {n}',{n:to})}</span>`).join('')}</div>
 <div class="rm-tb"><div class="rm-row rm-hd"><span>${t('Decision check')}</span><span><i class="pill c1">P</i> ${t('If partial')}</span><span><i class="pill c0">${t('No')}</i> ${t('If not in place')}</span></div>
 ${CR.filter(c=>c.ph===String(p)).map(c=>`<div class="rm-row"><span class="rm-q">${dot(c.id)}<b class="rm-id">${c.id}</b><span><b>${esc(t(c.name))}</b>${crit(c)}</span></span><span class="rm-a p">${esc(t(c.pa))}</span><span class="rm-a n">${esc(t(c.na))}</span></div>`).join('')}</div></div>
 <div class="rm-gate ${G[p-1].met?'met':'no'}"><span class="dia"><span>G${p}</span></span><span>${G[p-1].met?t('Gate {n} met',{n:p}):t('Gate {n} not yet met',{n:p})}</span></div>`;
 return `<figure class="rmap"><div class="rm-leg"><span><i class="pill c2">${t('Yes')}</i> ${t('criterion met')}</span><span><i class="pill c1">P</i> ${t('partial: targeted upgrade, re-check')}</span><span><i class="pill c0">${t('No')}</i> ${t('foundational action, re-check')}</span><span><i class="dia sm"></i> ${t('gate')}</span><span><i class="rdot cnull"></i> ${t('current score in this workspace')}</span></div>
 <div class="rm-kpc"><b>${t('KPC assessment')}</b><small>${t('Score the 20 criteria and classify readiness')}</small></div>
 <div class="rm-trks">${track('A','ta',t(DIMS[4]))}${track('B','tb',t('Environmental safeguards'))}</div>
 <div class="rm-main"><div class="rm-loop"><span>${t('Periodic KPC reassessment: re-enter at the weakest dimension')}</span></div><div class="rm-phs">${[1,2,3,4].map(phase).join('')}
 <p class="rm-rule">${t('Gate rule: every check in the phase and in Tracks A and B is Yes, or Partial with a funded upgrade plan. Gates guide sequencing; urgent disposal and environmental controls proceed in parallel.')}</p>
 <div class="rm-end"><b>${t('Enabling conditions strengthened')}</b><small>${t('Continue implementation and monitor outcome indicators O1–O5')}</small></div></div></div>
 <div class="rm-trg"><b>${t('Return triggers (examples)')}</b><span><i>R1</i> ${t('Phase 3 → 2: data reveal gaps in collection coverage or controlled disposal.')}</span><span><i>R2</i> ${t('Phase 4 → 2: recyclables are too contaminated or scarce to sustain markets.')}</span><span><i>R3</i> ${t('Phase 4 → 1: markets stall without a legal basis, such as EPR or recycled-content mandates.')}</span></div>
 <figcaption><b>${t('Figure 5.2 of the report')}:</b> ${t('Circular Economy (CE) Enabling-Guided Roadmap: phases, cross-cutting tracks and feedback paths')}. ${t('The coloured dots show the current scores of this workspace.')} <a href="figure-5-2.png" target="_blank" rel="noopener">${t('Open the figure as published in the report')}</a></figcaption></figure>`}
R.start=()=>{const SG=stages(),N=nextStep(),c22=CR.find(c=>c.id==='2.2'),c61=CR.find(c=>c.id==='6.1');
 return `<div class="hero"><span class="eyebrow">${t('KPC stands for Key Performance Criteria')}</span><h2>${t('A clear path from assessment to action')}</h2>
 <p class="lead">${t('The KPC platform helps a country see how ready its waste sector is for a circular economy, decide what to do first, and follow progress over the years.')}</p>
 <p>${t('You work through five stages in order. Each stage builds on the one before, and the platform always shows where you are and what to do next.')}</p></div>
 ${nextCard(N)}
 <div class="panel"><h2>${t('The five stages')}</h2>${routeHTML(SG,true)}<p class="loop">${t('After stage 4 the cycle starts again: reassess at the next cycle to see what has changed.')}</p></div>
 <h2 class="sec">${t('The KPC roadmap')}</h2><p class="mut" style="max-width:80ch">${t('This is the roadmap from the report. The assessment feeds four phases in order, with two tracks checked at every gate. A partial answer leads to a targeted upgrade and a negative answer to a foundational action.')}</p>${roadmapFig()}
 <h2 class="sec">${t('Four ideas to understand first')}</h2>
 <div class="ideas">
 <div class="idea"><h3>${t('How criteria are scored')}</h3><p>${t('Each criterion gets one of three scores. When there is no evidence, mark it not demonstrated; when it does not apply, mark it not applicable.')}</p><div class="chips"><span class="pill c2">2 · ${t('In place')}</span><span class="pill c1">1 · ${t('Partial')}</span><span class="pill c0">0 · ${t('Not in place')}</span></div></div>
 <div class="idea"><h3>${t('Readiness levels')}</h3><p>${t('For a national assessment the 20 scores add up to a total out of 40.')}</p><div class="chips"><span class="lv">${lvl('Low')}<span class="mut">0–13</span></span><span class="lv">${lvl('Moderate')}<span class="mut">14–27</span></span><span class="lv">${lvl('Advanced')}<span class="mut">28–40</span></span></div></div>
 <div class="idea"><h3>${t('Two critical criteria')}</h3><p>${t('{a} and {b} are critical. A country is rated advanced only when both score 2.',{a:'<b>2.2 '+esc(t(c22.name))+'</b>',b:'<b>6.1 '+esc(t(c61.name))+'</b>'})}</p></div>
 <div class="idea"><h3>${t('Phases and gates')}</h3><p>${t('The action plan runs in four phases. A gate opens the next phase once the criteria of the current phase are met, so effort goes where it is needed first.')}</p></div></div>
 ${MODE==='training'?`<div class="panel tip"><h3>${t('You are in training mode')}</h3><p>${t('The workspace is filled with a hypothetical country, Member State X, so you can try every stage safely. Entries stay in this browser. To start from scratch, choose Blank assessment in the training menu at the top of the page.')}</p></div>`:''}`};

R.overview=()=>{const K=calc(),A=actions(),{start}=gates(),acc=A.filter(a=>a.status==='accepted').length,done=20-K.un;
 const ys=years(),l=ys[ys.length-1],li=l?IND.filter(I=>indVal(I,l)!=null).length:0;
 const cnt=h=>A.filter(a=>a.hz===h&&a.status!=='rejected').length;
 return `${nextCard(nextStep())}<div class="panel">${routeHTML(stages(),false)}</div>
 <div class="g2"><div class="panel"><h2>${t('Readiness at a glance')}</h2>
  <p><span class="big">${scoreLine(K)}</span> &nbsp; ${K.complete?lvl(K.level):lvl('Incomplete')}</p>
  ${K.capped?`<p class="mut">${t('The total reaches the advanced band, but the critical-criteria rule caps the level at moderate.')}</p>`:''}
  ${dimBars(K)}<p style="margin-top:10px"><a class="btn" href="#readiness">${t('Open readiness dashboard')}</a></p></div>
 <div class="panel"><h2>${t('Where to start')}</h2>
  <p>${start<5?t('The first gate not yet met is {g}, so the roadmap starts in {p}, with Tracks A and B alongside.',{g:'<b>'+t('Gate {n}',{n:start})+'</b>',p:'<b>'+phName(start)+'</b>'}):t('All four gates are met. The country moves to monitoring and reassessment.')}</p>
  <p class="mut">${t('{s} short-term, {m} medium-term and {l} long-term actions are in the plan.',{s:cnt('short'),m:cnt('medium'),l:cnt('long')})}</p>
  <h3 style="margin-top:14px">${t('How to use this workspace')}</h3>
  <ol class="mut" style="padding-inline-start:20px;margin:0">${['Check the country details in Set up.','Score each criterion against the rubric and record the evidence.','Review the readiness dashboard and the critical criteria.','Review the suggested actions, assign owners and accept or reject them.','Enter monitoring data each year and follow progress against the targets.','Record each assessment cycle, compare with peers and generate the national report.'].map(x=>`<li>${t(x)}</li>`).join('')}</ol></div></div>`};

R.setup=()=>{const u=S.setup,ro=canEdit()?'':' disabled';return `<div class="panel" style="max-width:860px"><h2>${t('Assessment details')}</h2>
 <div class="form">
 <div><label for="f-country">${t('Country or area')}</label><input type="text" id="f-country" data-set="country" value="${esc(u.country)}"${ro}></div>
 <div><label for="f-year">${t('Assessment year')}</label><input type="text" id="f-year" data-set="year" value="${esc(u.year)}"${ro}></div>
 <div><label for="f-scope">${t('Scope')}</label><select id="f-scope" data-set="scope"${ro}>${[['national','National'],['city','City or region'],['sector','Sector or waste stream']].map(([k,n])=>`<option value="${k}"${u.scope===k?' selected':''}>${t(n)}</option>`).join('')}</select></div>
 <div><label for="f-sector">${t('Sector or area name (if not national)')}</label><input type="text" id="f-sector" data-set="sector" value="${esc(u.sector)}"${ro}></div>
 <div><label for="f-agency">${t('Lead agency')}</label><input type="text" id="f-agency" data-set="agency" value="${esc(u.agency)}"${ro}></div>
 <div><label for="f-focal">${t('National focal point')}</label><input type="text" id="f-focal" data-set="focal" value="${esc(u.focal)}"${ro}></div></div>
 <p class="note">${t('For city, regional and sectoral assessments, criteria that do not apply are marked not applicable, and the readiness level is read from the score as a percentage of the applicable maximum: 70% or more advanced, 35% to below 70% moderate, below 35% low. The critical criteria are kept wherever they apply.')}</p></div>`};

R.assess=arg=>{const di=Math.max(0,Math.min(5,+arg||0)),K=calc(),ro=canEdit()?'':' disabled';
 const tabs=DIMS.map((n,i)=>{const D=K.d[i],n2=CR.filter(c=>c.dim===i).length,sc=n2-D.un;return `<a class="tab dt d${i}${i===di?' on':''}${sc===n2?' full':''}" href="#assess/${i}"${i===di?' aria-current="page"':''}><span class="tn">${sc===n2?ico('done',13):i+1}</span>${t(n)}<small>${sc}/${n2}</small></a>`}).join('');
 const pillOf=v=>v===2?`<span class="pill c2">2 · ${t('In place')}</span>`:v===1?`<span class="pill c1">1 · ${t('Partial')}</span>`:v===0?`<span class="pill c0">0 · ${t('Not in place')}</span>`:v==='nd'?`<span class="pill cnd">${t('Not demonstrated')}</span>`:v==='na'?`<span class="pill cna">${t('Not applicable')}</span>`:`<span class="pill cnull">${t('Not yet scored')}</span>`;
 const cards=CR.filter(c=>c.dim===di).map(c=>{const x=S.scores[c.id];
  const o=(v,tt,d,cl)=>`<label class="opt ${cl}${x.s===v?' sel':''}"><input type="radio" name="s-${c.id}" data-score="${c.id}" value="${v}"${x.s===v?' checked':''}${ro}><span><b>${tt}</b>${d?esc(t(d)):''}</span></label>`;
  return `<div class="ccard d${di}${x.s===null?' todo':''}"><div class="hd"><b><span class="cid">${c.id}</span>${esc(t(c.name))}${c.crit?`<span class="crit" title="${esc(t('Critical: a country is rated advanced only when this criterion scores 2.'))}">${t('CRITICAL')}</span>`:''}</b>${pillOf(x.s)}</div>
  <p class="evq">${t('What counts as evidence')}: ${esc(t(c.evreq))}</p>
  <div class="opts">${o(2,t('In place (2)'),c.r2,'o2')}${o(1,t('Partial (1)'),c.r1,'o1')}${o(0,t('Not in place (0)'),c.r0,'o0')}</div>
  <div class="opts2">${o('nd',t('Not demonstrated'),'','ond')}${o('na',t('Not applicable'),'','ona')}${x.s!==null&&canEdit()?`<button class="btn" data-clear="${c.id}" style="font-size:13px;padding:3px 10px">${t('Clear')}</button>`:''}</div>
  <div class="evrow"><div><label for="ev-${c.id}">${t('Evidence and source')}</label><textarea id="ev-${c.id}" data-ev="${c.id}"${ro}>${esc(x.ev)}</textarea></div>
  <div><label for="cf-${c.id}">${t('Confidence')}</label><select id="cf-${c.id}" data-conf="${c.id}" style="width:100%"${ro}><option value="">${t('Not rated')}</option>${['A','B','C'].map(k=>`<option${x.conf===k?' selected':''}>${k}</option>`).join('')}</select>
  <div class="mut" style="font-size:12.5px;margin-top:4px">${t('A official and recent · B partly documented · C reported, not yet verified')}</div></div></div>
  ${(x.s===1||x.s===2)&&!String(x.ev||'').trim()?`<div class="warn">${t('A score of 1 or 2 needs supporting evidence. Add the source, or record the criterion as not demonstrated.')}</div>`:''}
  ${(x.s===1||x.s===2)&&!x.conf?`<div class="warn">${t('Rate the confidence of the evidence.')}</div>`:''}</div>`}).join('');
 const D=K.d[di],n2=CR.filter(c=>c.dim===di).length,sc=n2-D.un,nav=`<span class="dnav">${di>0?`<a class="btn" href="#assess/${di-1}">${t('Previous')}</a>`:''}${di<5?`<a class="btn pri" href="#assess/${di+1}">${t('Next area')}</a>`:`<a class="btn pri" href="#readiness">${t('See readiness')}</a>`}</span>`;
 return `<details class="howto"${K.un===20?' open':''}><summary>${t('How to score: a one-minute guide')}</summary><div class="howg">
 <div><span class="pill c2">2 · ${t('In place')}</span><p>${t('The requirement fully exists and works in practice, and you can show the document or data.')}</p></div>
 <div><span class="pill c1">1 · ${t('Partial')}</span><p>${t('Something exists, but it is incomplete, not yet in force, or covers only part of the country.')}</p></div>
 <div><span class="pill c0">0 · ${t('Not in place')}</span><p>${t('Nothing of this kind exists yet.')}</p></div>
 <div><span class="pill cnd">${t('Not demonstrated')}</span><p>${t('Use this when the situation may be fine but there is no evidence yet. It counts as zero until evidence is found.')}</p></div></div>
 <p class="mut">${t('For every score of 1 or 2, write the source of the evidence and rate its confidence: A official and recent, B partly documented, C reported but not yet verified.')} <span class="crit">${t('CRITICAL')}</span> ${t('marks the two criteria that decide whether a country can be rated advanced.')}</p></details>
 <div class="tabs">${tabs}</div>
 <div class="dimhead d${di}"><span class="dnum">${di+1}</span><div class="dtx"><span class="eyebrow">${t('Area {n} of 6',{n:di+1})}</span><h2>${t(DIMS[di])}</h2><p>${t(DHELP[di])}</p>
 <div class="dbar" role="img" aria-label="${esc(t('{a} of {b} criteria scored',{a:sc,b:n2}))}"><i style="width:${100*sc/n2}%"></i></div>
 <span class="dmeta"><b>${t('{a} of {b} criteria scored',{a:sc,b:n2})}</b> · ${t('Dimension score')} <b>${D.s} / ${D.m}</b>${D.nd||D.na?` · ${t('{a} not demonstrated · {b} not applicable · {c} not yet scored',{a:D.nd,b:D.na,c:D.un})}`:''}</span></div>${nav}</div>
 ${cards}<div class="dfoot">${nav}</div>`};

R.readiness=()=>{const K=calc();
 const gaps=CR.filter(c=>S.scores[c.id].s==='nd'),noev=CR.filter(c=>{const x=S.scores[c.id];return (x.s===1||x.s===2)&&!String(x.ev||'').trim()});
 const cp=k=>K.scored?Math.round(100*K.conf[k]/K.scored):0;
 return `<div class="kpis">
 <div class="kpi"><div class="l">${t('Total score')}</div><div class="v">${scoreLine(K)}</div><div class="s mut">${K.usePct?t('{s} of {m} applicable points',{s:K.s,m:K.m}):t('{p}% of maximum',{p:nf(100*K.pct)})}</div></div>
 <div class="kpi"><div class="l">${t('Readiness level')}</div><div class="v">${K.complete?lvl(K.level):lvl('Incomplete')}</div><div class="s mut">${!K.complete?t('{n} criteria not yet scored',{n:K.un}):K.capped?t('Capped: the total alone gives {b}',{b:esc(LV(K.band)).toLowerCase()}):t(K.usePct?'Band from percentage':'Band from total score')}</div></div>
 <div class="kpi"><div class="l">${t('Critical criteria')}</div><div class="v" style="color:${K.critOK?'var(--ad)':'var(--lo)'}">${t('{a} of {b}',{a:K.crit.filter(x=>x.s===2).length,b:K.crit.length})}</div><div class="s mut">${t('fully in place (score 2)')}</div></div>
 <div class="kpi"><div class="l">${t('Information gaps')}</div><div class="v">${K.nd}</div><div class="s mut">${t('criteria not demonstrated')}</div></div>
 <div class="kpi"><div class="l">${t('Evidence rated A')}</div><div class="v">${cp('A')}%</div><div class="s mut">B ${cp('B')}% · C ${cp('C')}%</div></div></div>
 <div class="g2"><div class="panel"><h2>${t('Dimension profile')}</h2>${dimBars(K)}<p class="note">${t('Countries with the same total can face different constraints, so the level is always read with this profile.')}</p></div>
 <div class="panel"><h2>${t('All 20 criteria')}</h2>${grid()}</div></div>
 <div class="g3"><div class="panel"><h2>${t('Critical-criteria rule')}</h2><ul style="padding-inline-start:18px;margin:0 0 8px">${K.crit.map(x=>`<li><b>${x.c.id}</b> ${esc(t(x.c.name))}: ${x.s===2?`<span class="chip ok">${t('2 - in place')}</span>`:`<span class="chip bad">${cellTxt(x.s)}</span>`}</li>`).join('')}</ul><p class="mut" style="font-size:14px">${t('A country is classified as advanced only if both critical criteria score 2.')} ${t(K.capped?'This assessment is capped at moderate.':K.critOK?'Both are in place.':'The cap applies whenever the total reaches the advanced band.')}</p></div>
 <div class="panel"><h2>${t('Information gaps')}</h2>${gaps.length?`<ul style="padding-inline-start:18px;margin:0">${gaps.map(c=>`<li><a href="#assess/${c.dim}">${c.id}</a> ${esc(t(c.name))}</li>`).join('')}</ul><p class="note">${t('Scored zero for the level, but reported apart from criteria that are not in place.')}</p>`:`<p class="mut">${t('None. Every applicable criterion has been scored on evidence.')}</p>`}</div>
 <div class="panel"><h2>${t('Scores to check')}</h2>${noev.length?`<ul style="padding-inline-start:18px;margin:0">${noev.map(c=>`<li><a href="#assess/${c.dim}">${c.id}</a> ${t('scored {s} without evidence',{s:S.scores[c.id].s})}</li>`).join('')}</ul>`:`<p class="mut">${t('Every score of 1 or 2 has evidence recorded.')}</p>`}</div></div>`};

R.roadmap=()=>{const {G,start}=gates(),A=actions(),ro=canEdit()?'':' disabled';
 const gs=G.map(g=>`<div class="gate ${g.met?'met':'no'}${g.p===start?' start':''}"><b>${t('Gate {n}',{n:g.p})} ${g.p===start?`<span class="chip here">${t('Start here')}</span>`:''}</b><span class="mut" style="font-size:13px">${t(PHS[g.p])}</span><div style="margin-top:6px">${g.met?`<span class="chip ok">${t('Met')}</span>`:`<span class="chip bad">${t('Not met')}</span>`}</div>
  <dl class="gl"><dt>${t('Critical criteria (at least 1 needed)')}</dt><dd>${CR.filter(c=>c.crit).map(c=>{const v=S.scores[c.id].s;return `${c.id} <span class="chip ${v==='na'||v>=1?'ok':'bad'}">${cellTxt(v)}</span>`}).join(' ')}</dd>
  <dt>${t('Open checks, Phase {n}',{n:g.p})}</dt><dd>${g.pf.length?g.pf.join(', '):`<span class="mut">${t('None')}</span>`}</dd>
  <dt>${t('Track A checks')}</dt><dd>${g.af.length?g.af.join(', '):`<span class="mut">${t('None open')}</span>`}</dd>
  <dt>${t('Track B checks')}</dt><dd>${g.bf.length?g.bf.join(', '):`<span class="mut">${t('None open')}</span>`}</dd></dl></div>`).join('');
 const row=a=>`<div class="act${a.status==='rejected'?' rej':''}">
  <span class="code">${a.id}${a.c.crit?'*':''}<small>${/\d/.test(a.c.ph)?t('Phase {n}',{n:a.c.ph}):t('Track {n}',{n:a.c.ph})} · ${t(a.type)}</small></span>
  <input type="text" aria-label="${esc(t('Action'))} ${a.id}" data-at="${a.id}" value="${esc(a.text)}"${ro}>
  <input type="text" aria-label="${esc(t('Owner'))} ${a.id}" placeholder="${esc(t('Owner'))}" data-ao="${a.id}" value="${esc(a.owner)}"${ro}>
  <select aria-label="${esc(t('Horizon'))} ${a.id}" data-ah="${a.id}"${ro}>${['short','medium','long'].map(k=>`<option value="${k}"${a.hz===k?' selected':''}>${hzName(k)}</option>`).join('')}</select>
  <select class="stat" aria-label="${esc(t('Status'))} ${a.id}" data-as="${a.id}"${ro}>${[['proposed','Proposed'],['accepted','Accepted'],['rejected','Rejected']].map(([k,n])=>`<option value="${k}"${a.status===k?' selected':''}>${t(n)}</option>`).join('')}</select>
  <span class="why">${esc(t(a.why))}${a.hz!==a.auto?' · '+t('horizon changed by the team'):''}${a.text!==a.sugg?' · '+t('action edited by the team'):''}${a.partial?` · <label><input type="checkbox" data-af="${a.id}"${a.funded?' checked':''}${ro}> ${t('upgrade plan funded')}</label>`:''}</span></div>`;
 const HZ=[['short','1-3 years'],['medium','4-7 years'],['long','8-15 years']];
 return `<p>${t('The plan is suggested from the assessment using the roadmap in Figure 5.2. Each criterion below 2 gives the action for a partial or a missing criterion; the team edits, assigns and accepts it. A gate is met when every check in its phase and in Tracks A and B scores 2, or 1 with a funded upgrade plan, and both critical criteria score at least 1.')}</p>
 <div class="gates">${gs}</div>
 ${A.length?HZ.map(([k,y])=>{const L=A.filter(a=>a.hz===k);return `<div class="panel"><div class="hzh"><h2>${hzName(k)}</h2><span class="mut">${t(y)} · ${t('{n} actions',{n:L.length})}</span></div>${L.length?L.map(row).join(''):`<p class="mut">${t('No actions in this horizon.')}</p>`}</div>`}).join(''):`<div class="panel"><p>${t('No actions are needed: every applicable criterion scores 2.')}</p></div>`}
 <p class="note">${t('Horizon rules')} <span class="prop">${t('PROPOSED')}</span> ${t('Short term: actions in the starting phase, all Track A and B actions, critical criteria scoring 0, and evidence for criteria not demonstrated. Medium term: the next phase. Long term: later phases. These rules extend the report and await agreement by the authors.')}</p>
 ${canEdit()?`<p><button class="btn" data-reset-actions="1">${t('Restore suggested actions')}</button></p>`:''}`};

function spark(I){const ys=years(),pts=ys.map(y=>[y,indVal(I,y)]).filter(p=>p[1]!=null),T=num(S.mon.targets[I.id]);
 if(!pts.length)return `<div class="spark mut" style="display:grid;place-items:center;font-size:13px">${t('No data yet')}</div>`;
 const vals=pts.map(p=>p[1]).concat(T!=null?[T]:[]),lo=Math.min(...vals),hi=Math.max(...vals),pad=(hi-lo)*.15||1;
 const x0=+ys[0],x1=Math.max(+(S.mon.targetYear||ys[ys.length-1]),+ys[ys.length-1]),W=300,H=90,X=y=>10+(W-60)*((+y-x0)/((x1-x0)||1)),Y=v=>H-12-(H-28)*((v-(lo-pad))/((hi+pad)-(lo-pad)));
 const d=pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),lp=pts[pts.length-1];
 return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${I.id}" style="direction:ltr">
 ${T!=null?`<line x1="10" x2="${W-50}" y1="${Y(T)}" y2="${Y(T)}" stroke="var(--mut)" stroke-dasharray="4 4" stroke-width="1"/><circle cx="${X(S.mon.targetYear)}" cy="${Y(T)}" r="4" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`:''}
 <path d="${d}" fill="none" stroke="var(--br)" stroke-width="2.5" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3" fill="var(--br)"/>`).join('')}
 <text x="${X(pts[0][0])}" y="${H-1}" font-size="10" fill="var(--mut)">${pts[0][0]}</text><text x="${X(lp[0])}" y="${H-1}" font-size="10" fill="var(--mut)" text-anchor="middle">${pts.length>1?lp[0]:''}</text><text x="${W-2}" y="${H-1}" font-size="10" fill="var(--mut)" text-anchor="end">${T!=null?esc(t('target {y}',{y:S.mon.targetYear})):''}</text></svg>`}

R.data=()=>{const ys=years(),last=ys[ys.length-1],ro=canEdit()?'':' disabled';
 const head=`<tr><th>${t('Raw data')}</th>${ys.map(y=>`<th class="n">${y}${y===S.mon.baseYear?` <span class="chip">${t('Baseline')}</span>`:''}</th>`).join('')}</tr>`;
 const rows=F.map(([k,n,u])=>`<tr><td>${t(n)}<div class="mut" style="font-size:12.5px">${t(u)}</div></td>${ys.map(y=>`<td><input type="text" inputmode="decimal" class="numin" aria-label="${esc(t(n))} ${y}" data-raw="${y}|${k}" value="${esc(S.mon.raw[y][k]??'')}"${ro}></td>`).join('')}</tr>`).join('');
 const meta=`<tr><td>${t('Confidence')}</td>${ys.map(y=>`<td><select aria-label="${esc(t('Confidence'))} ${y}" data-rconf="${y}"${ro}><option value="">-</option>${['A','B','C'].map(c=>`<option${S.mon.raw[y].conf===c?' selected':''}>${c}</option>`).join('')}</select></td>`).join('')}</tr>
 <tr><td>${t('Source and notes')}</td>${ys.map(y=>`<td><textarea aria-label="${esc(t('Source and notes'))} ${y}" data-rnote="${y}" style="min-height:46px;font-size:13px"${ro}>${esc(S.mon.raw[y].note||'')}</textarea></td>`).join('')}</tr>`;
 const calcRows=IND.map(I=>`<tr><td><b>${I.id}</b> ${t(I.name)}<div class="mut" style="font-size:12.5px">${t(I.unit)} · ${t(I.link)}</div></td>${ys.map(y=>`<td class="n calc" data-ind="${I.id}|${y}">${fmt(indVal(I,y),I)}</td>`).join('')}</tr>`).join('');
 return `<p>${t('Enter raw figures only. The platform calculates indicators O1-O5 with the same formulas for every country. Each reporting year carries a confidence rating and its sources.')}</p>
 <div class="panel"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">${t('Reporting years')}</h2>${canEdit()?`<span style="display:flex;gap:8px"><button class="btn pri" data-addyear="1">${t('Add {y} return',{y:last?+last+1:S.setup.year})}</button>${ys.length?`<button class="btn" data-delyear="${last}">${t('Remove {y}',{y:last})}</button>`:''}</span>`:''}</div>
 ${ys.length?`<div class="tbl"><table class="dtab"><thead>${head}</thead><tbody>${rows}${meta}<tr><td colspan="${ys.length+1}" style="background:var(--brs);font-weight:600">${t('Calculated indicators')}</td></tr>${calcRows}</tbody></table></div>`:`<p class="mut">${t('No returns yet. Add the first reporting year to set the baseline.')}</p>`}</div>
 <div class="panel"><h2>${t('Baseline and targets')}</h2><div class="form" style="grid-template-columns:repeat(auto-fit,minmax(11em,1fr))">
 <div><label for="t-by">${t('Baseline year')}</label><select id="t-by" data-mset="baseYear"${ro}>${ys.map(y=>`<option${y===S.mon.baseYear?' selected':''}>${y}</option>`).join('')||'<option>-</option>'}</select></div>
 <div><label for="t-ty">${t('Target year')}</label><input type="text" inputmode="numeric" id="t-ty" data-mset="targetYear" value="${esc(S.mon.targetYear)}"${ro}></div>
 ${IND.map(I=>`<div><label for="t-${I.id}">${t('{id} target ({u})',{id:I.id,u:t(I.unit)})}</label><input type="text" inputmode="decimal" id="t-${I.id}" data-tgt="${I.id}" value="${esc(S.mon.targets[I.id]??'')}"${ro}></div>`).join('')}</div>
 <p class="note">${t('O1 is a reduction target; the other indicators are increase targets. Progress is judged against the straight-line path from the baseline to the target.')}</p></div>`};

R.progress=()=>{const ys=years(),last=ys[ys.length-1],SS=IND.map(I=>[I,status(I)]);
 const cnt=k=>SS.filter(([,s])=>s.k===k).length,filled=last?F.filter(([k])=>num(S.mon.raw[last][k])!=null).length:0;
 const A=actions().filter(a=>a.status==='accepted'),pc=k=>A.filter(a=>a.progress===k).length;
 const st=id=>SS.find(x=>x[0].id===id)[1],weak=s=>['stag','bad'].includes(s.k);
 const sig=[[weak(st('O2'))||weak(st('O3')),'R1','Return to Phase 2','Data reveal gaps in collection coverage or controlled disposal.'],
  [weak(st('O4'))&&S.scores['4.1'].s!==2,'R2','Return to Phase 2','Recyclables may be too contaminated or scarce to sustain markets.'],
  [weak(st('O4'))&&S.scores['1.3'].s!==2,'R3','Return to Phase 1','Markets may stall without a legal basis, such as EPR or recycled-content mandates.']].filter(x=>x[0]);
 return `<div class="kpis">
 <div class="kpi"><div class="l">${t('Indicators on track')}</div><div class="v">${t('{a} of {b}',{a:cnt('ok'),b:5})}</div><div class="s mut">${t('{a} moderately improving · {b} stagnating or worsening',{a:cnt('mod'),b:cnt('stag')+cnt('bad')})}</div></div>
 <div class="kpi"><div class="l">${t('Latest return')}</div><div class="v">${last||'-'}</div><div class="s mut">${t('{a} of {b} raw figures received',{a:filled,b:F.length})}</div></div>
 <div class="kpi"><div class="l">${t('Accepted actions')}</div><div class="v">${A.length}</div><div class="s mut">${t('{a} on track · {b} delayed · {c} completed',{a:pc('ontrack'),b:pc('delayed'),c:pc('completed')})}</div></div>
 <div class="kpi"><div class="l">${t('Target year')}</div><div class="v">${esc(S.mon.targetYear)}</div><div class="s mut">${t('baseline {y}',{y:esc(S.mon.baseYear)})}</div></div></div>
 <div class="icards">${SS.map(([I,s])=>`<div class="panel icard"><div class="ih"><span><b>${I.id}</b> ${t(I.name)}</span>${stChip(s)}</div>
  <div class="iv"><span class="big2">${s.l!=null?fmt(s.l,I):'-'}</span><span class="mut">${I.unit==='%'?'':t(I.unit)} ${s.ly?t('in {y}',{y:s.ly}):''}</span></div>${spark(I)}
  <div class="mut" style="font-size:13px">${t('Baseline')} ${s.b!=null?fmt(s.b,I)+' ('+s.by+')':'-'} · ${t('Target')} ${num(S.mon.targets[I.id])!=null?fmt(+S.mon.targets[I.id],I)+' ('+esc(S.mon.targetYear)+')':t('not set')} · ${t(I.link)}</div>
  ${s.missing?`<div class="warn">${t('No {y} value: the return is incomplete.',{y:s.missing})}</div>`:''}</div>`).join('')}</div>
 <div class="g2"><div class="panel"><h2>${t('Signals for the roadmap')}</h2>${sig.length?sig.map(x=>`<p><span class="chip bad">${x[1]}</span> <b>${t(x[2])}.</b> ${t(x[3])}</p>`).join(''):`<p class="mut">${t('No return path is signalled by the latest data.')}</p>`}<p class="note">${t('Return paths R1-R3 follow Figure 5.2. A signal prompts the team to review the earlier phase; it does not change the plan by itself.')}</p></div>
 <div class="panel"><h2>${t('Status key')}</h2><p>${[['ok','↑','On track or target reached'],['mod','↗','Moderately improving: at least half the required pace'],['stag','→','Stagnating: below half the required pace'],['bad','↓','Worsening: moving away from the target']].map(([k,a,x])=>`<span class="st st-${k}">${a} ${t(x)}</span>`).join('<br>')}</p><p class="note">${t('The required pace is the straight line from the baseline to the target. Colours always carry a label, so the dashboard reads in print and for colour-blind readers.')}</p></div></div>`};

R.tracking=()=>{const A=actions(),acc=A.filter(a=>a.status==='accepted'),pro=A.filter(a=>a.status==='proposed'),ro=canEdit()?'':' disabled';
 return `<p>${t('Record the progress status and a short note on the latest update for each action.')}</p>
 <div class="panel">${acc.length?`<div class="tbl"><table class="stack"><thead><tr><th>${t('Criterion')}</th><th>${t('Action')}</th><th>${t('Owner')}</th><th>${t('Horizon')}</th><th>${t('Progress')}</th><th>${t('Latest update')}</th></tr></thead><tbody>${acc.map(a=>`<tr><td data-l="${esc(t('Criterion'))}" class="n"><b>${a.id}</b></td><td data-l="${esc(t('Action'))}">${esc(a.text)}</td><td data-l="${esc(t('Owner'))}">${esc(a.owner)||`<span class="mut">${t('To assign')}</span>`}</td><td data-l="${esc(t('Horizon'))}">${hzName(a.hz)}</td>
  <td data-l="${esc(t('Progress'))}"><select aria-label="${esc(t('Progress'))} ${a.id}" data-prog="${a.id}"${ro}>${Object.entries(PROGN).map(([k,n])=>`<option value="${k}"${a.progress===k?' selected':''}>${t(n)}</option>`).join('')}</select></td>
  <td data-l="${esc(t('Latest update'))}"><input type="text" aria-label="${esc(t('Latest update'))} ${a.id}" data-pnote="${a.id}" value="${esc(a.pnote)}" style="width:100%;font-size:14px"${ro}></td></tr>`).join('')}</tbody></table></div>`:`<p class="mut">${t('No actions accepted yet.')}</p>`}
 ${pro.length?`<p class="note">${t('{n} suggested actions are still proposed. Accept them in the action plan to track them here.',{n:pro.length})} <a href="#roadmap">${t('Open the action plan')}</a></p>`:''}</div>`};

R.catalogue=()=>`<p>${t('What the platform needs, who usually provides it and how often. A ministry can collect these items offline in the Excel template and import them in one step.')}</p>
 <div class="panel"><h2>${t('Outcome indicators')}</h2><div class="tbl"><table class="stack"><thead><tr><th>${t('Indicator')}</th><th>${t('Raw data')}</th><th>${t('Formula')}</th><th>${t('Typical source')}</th><th>${t('Frequency')}</th><th>${t('Method note')}</th></tr></thead><tbody>
 ${IND.map(I=>`<tr><td data-l="${esc(t('Indicator'))}"><b>${I.id}</b> ${t(I.name)}<div class="mut" style="font-size:12.5px">${t(I.unit)} · ${t(I.link)}</div></td><td data-l="${esc(t('Raw data'))}">${I.needs.map(k=>t(F.find(f=>f[0]===k)[1])).join('; ')}</td><td data-l="${esc(t('Formula'))}">${t(I.formula)}</td><td data-l="${esc(t('Typical source'))}">${t(CAT[I.id][0])}</td><td data-l="${esc(t('Frequency'))}">${t(CAT[I.id][1])}</td><td data-l="${esc(t('Method note'))}">${t(CAT[I.id][2])}</td></tr>`).join('')}
 </tbody></table></div></div>
 <details class="panel"><summary><b>${t('Evidence for the 20 criteria')}</b> <span class="mut">${t('(collected at each assessment cycle)')}</span></summary><div class="tbl" style="margin-top:10px"><table><thead><tr><th>${t('No.')}</th><th>${t('Criterion')}</th><th>${t('Evidence')}</th><th>${t('Typical provider')}</th></tr></thead><tbody>
 ${CR.map(c=>`<tr><td class="n"><b>${c.id}</b></td><td>${esc(t(c.name))}${c.crit?`<span class="crit">${t('CRITICAL')}</span>`:''}</td><td>${esc(t(c.evreq))}</td><td>${t(PROVIDERS[c.dim])}</td></tr>`).join('')}</tbody></table></div></details>`;

function peerRows(){ // peers for benchmarking: training data, or shared results in live mode
 if(MODE==='live')return Cloud.peers.map(p=>({name:p.name,year:p.year,dims:p.dims,crit:{'2.2':p.c22,'6.1':p.c61},nd:p.nd,ind:{O3:p.o3},review:p.status,level:p.level}));
 return PEERS.map(p=>({...p,name:t(p.name),level:peerLevel(p)}));
}
R.bench=()=>{const K=calc(),cur=snap(),cyc=(S.cycles||[]).filter(c=>c.year!==cur.year).concat([cur]),vis=S.bench.vis,P=peerRows();
 const pn=i=>vis==='named'?esc(P[i].name):t('Peer {n}',{n:i+1});
 const rows=[{n:esc(S.setup.country||t('This country')),t:K.s,L:K.complete?K.level:'Incomplete',me:1}].concat(vis==='average'?[]:P.map((p,i)=>({n:pn(i),t:peerTotal(p),L:p.level})));
 const all=[dimsOf(cur.scores)].concat(P.map(p=>p.dims)),avg=DIMS.map((_,i)=>all.reduce((a,d)=>a+d[i],0)/all.length),avgT=avg.reduce((a,b)=>a+b,0);
 const maxD=DIMS.map((_,i)=>CR.filter(c=>c.dim===i).length*2),prev=cyc.length>1?cyc[cyc.length-2]:null,pd=prev?dimsOf(prev.scores):null,cd=dimsOf(cur.scores);
 return `<div class="panel" style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center"><b>${t('Peer visibility')}</b>
 ${[['named','Named peers'],['anon','Anonymous peers'],['average','Regional average only']].map(([k,n])=>`<label class="opt${vis===k?' sel':''}" style="padding:5px 10px"><input type="radio" name="vis" data-vis="${k}"${vis===k?' checked':''}>${t(n)}</label>`).join('')}
 <span class="mut" style="font-size:13px">${t(MODE==='live'?'Peers are countries whose reviewed assessments are shared for benchmarking.':'One of the decisions for the client. Peers here are hypothetical training data.')}</span></div>
 <div class="g2"><div class="panel"><h2>${t('Change since the last cycle')}</h2>
 ${prev?`<div class="tbl"><table><thead><tr><th>${t('Dimension')}</th><th class="n">${esc(prev.year)}</th><th class="n">${esc(cur.year)}</th><th class="n">${t('Change')}</th></tr></thead><tbody>
 ${DIMS.map((n,i)=>`<tr><td>${t(n)}</td><td class="n">${pd[i]}/${maxD[i]}</td><td class="n">${cd[i]}/${maxD[i]}</td><td class="n" style="font-weight:600;color:${cd[i]>pd[i]?'var(--ad)':cd[i]<pd[i]?'var(--lo)':'var(--mut)'}">${cd[i]>pd[i]?'+':''}${cd[i]-pd[i]}</td></tr>`).join('')}
 <tr><td><b>${t('Total')}</b></td><td class="n"><b>${prev.total}/40</b> ${lvl(prev.level)}</td><td class="n"><b>${K.s}/${K.m}</b> ${lvl(K.complete?K.level:'Incomplete')}</td><td class="n"><b>${K.s-prev.total>0?'+':''}${K.s-prev.total}</b></td></tr></tbody></table></div>`:`<p class="mut">${t('Only one assessment cycle is recorded. Record this assessment as a cycle, then reassess at the next cycle to compare.')}</p>`}
 ${canEdit()?`<p style="margin-top:10px"><button class="btn" data-record="1">${t('Record current assessment as cycle {y}',{y:esc(cur.year)})}</button></p>`:''}
 <p class="mut" style="font-size:13px">${t('Recorded cycles')}: ${(S.cycles||[]).map(c=>`${esc(c.year)} (${c.total}/40, ${esc(LV(c.level))})`).join(', ')||t('none')}</p></div>
 <div class="panel"><h2>${t('Readiness compared with peers')}</h2>
 ${rows.map(r=>`<div class="hb"><span>${r.me?'<b>'+r.n+'</b>':r.n}</span><span class="tr" style="position:relative"><i style="width:${100*r.t/40}%;background:${r.me?'var(--br)':'var(--nd)'}"></i><b class="avgm" style="inset-inline-start:${100*avgT/40}%"></b></span><span class="v">${r.t}/40</span></div><div style="margin:-4px 0 6px;font-size:12.5px">${lvl(r.L)}</div>`).join('')}
 <div class="hb"><span>${t('Regional average')}</span><span class="tr" style="position:relative"><b class="avgm" style="inset-inline-start:${100*avgT/40}%"></b></span><span class="v">${nf(avgT,1)}</span></div>
 <p class="note">${t('The dark tick marks the regional average of the {n} participating countries.',{n:all.length})}</p></div></div>
 <div class="panel"><h2>${t('Dimension and indicator comparison')}</h2><div class="tbl"><table><thead><tr><th>${t('Dimension or indicator')}</th><th class="n">${esc(S.setup.country||t('This country'))}</th><th class="n">${t('Regional average')}</th>${vis==='average'?'':P.map((p,i)=>`<th class="n">${pn(i)}</th>`).join('')}</tr></thead><tbody>
 ${DIMS.map((n,i)=>`<tr><td>${t(n)}</td><td class="n"><b>${cd[i]}/${maxD[i]}</b></td><td class="n">${nf(avg[i],1)}</td>${vis==='average'?'':P.map(p=>`<td class="n">${p.dims[i]}</td>`).join('')}</tr>`).join('')}
 ${IND.map(I=>{const s=status(I),vals=[s.l].concat(P.map(p=>p.ind[I.id])).filter(v=>v!=null),a=vals.length?vals.reduce((x,y)=>x+y,0)/vals.length:null;return `<tr><td><b>${I.id}</b> ${t(I.name)} <span class="mut">(${t(I.unit)})</span></td><td class="n"><b>${fmt(s.l??null,I)}</b></td><td class="n">${fmt(a,I)}</td>${vis==='average'?'':P.map(p=>`<td class="n">${fmt(p.ind[I.id]??null,I)}</td>`).join('')}</tr>`}).join('')}
 </tbody></table></div><p class="note">${t('Country values are reported with their own reference years and definitions, so comparisons are indicative.')}</p></div>`};

R.report=()=>{const K=calc(),u=S.setup,A=actions(),acc=A.filter(a=>a.status==='accepted'),{start}=gates(),SS=IND.map(I=>[I,status(I)]);
 const weak=K.d.map((D,i)=>[i,D.m?D.s/D.m:1]).sort((a,b)=>a[1]-b[1]).slice(0,2).map(x=>t(DIMS[x[0]]));
 const prev=(S.cycles||[]).filter(c=>c.year!==u.year).slice(-1)[0],notFull=K.crit.filter(x=>x.s!==2).map(x=>x.c.id);
 const delayed=acc.filter(a=>a.progress==='delayed');
 const next=[...A.filter(a=>a.hz==='short'&&a.status!=='rejected'&&a.progress!=='completed').slice(0,4).map(a=>`<li>${esc(a.text)} (${t('criterion {id}',{id:a.id})})</li>`),...SS.filter(([,s])=>s.missing).map(([I,s])=>`<li>${t('Complete the {y} return for {id}',{y:s.missing,id:I.id})}</li>`),...(K.nd?[`<li>${t('Obtain evidence for the criteria not demonstrated')}</li>`]:[])];
 const txt=`<h2>${t('1. Summary')}</h2><p>${t('{c} completed a {scope} KPC assessment in {y}, led by {a}.',{c:esc(u.country||t('The country')),scope:u.scope==='national'?t('national'):esc(u.sector||u.scope),y:esc(u.year),a:esc(u.agency||t('the lead agency'))})} ${K.complete?t('It scores {s} of {m} points, which places it at the {l} readiness level.',{s:K.s,m:K.m,l:'<b>'+esc(LV(K.level)).toLowerCase()+'</b>'}):t('It scores {s} of {m} points, but the assessment is not yet complete.',{s:K.s,m:K.m})}${K.capped?' '+t('The total alone would be advanced, but criteria {ids} are not fully in place, so the critical-criteria rule caps the level at moderate.',{ids:notFull.join(', ')}):''}${prev?' '+t('In {y} it scored {s} points ({l}).',{y:esc(prev.year),s:prev.total,l:esc(LV(prev.level)).toLowerCase()}):''}</p>
 <h2>${t('2. Readiness profile')}</h2><p>${t('The weakest dimensions are {a} and {b}.',{a:weak[0],b:weak[1]})} ${K.nd?t('{n} criteria could not be evidenced and are reported as information gaps.',{n:K.nd}):t('Every applicable criterion was scored on evidence.')} ${t('Of the scores with rated evidence, {a} are rated A, {b} B and {c} C.',{a:K.conf.A,b:K.conf.B,c:K.conf.C})}</p>
 <div class="tbl"><table><thead><tr><th>${t('Dimension')}</th><th class="n">${t('Score')}</th></tr></thead><tbody>${K.d.map((D,i)=>`<tr><td>${t(DIMS[i])}</td><td class="n">${D.s}/${D.m}</td></tr>`).join('')}</tbody></table></div>
 <h2>${t('3. Action plan')}</h2><p>${start<5?t('The first gate not met is Gate {n}, so implementation starts in {p}, with Tracks A and B alongside.',{n:start,p:phName(start)}):t('All four gates are met.')} ${t('The plan holds {n} actions, of which {a} have been accepted: {o} on track, {d} delayed, {c} completed and {s} not started.',{n:A.filter(a=>a.status!=='rejected').length,a:acc.length,o:acc.filter(a=>a.progress==='ontrack').length,d:delayed.length,c:acc.filter(a=>a.progress==='completed').length,s:acc.filter(a=>a.progress==='notstarted').length})}</p>
 ${delayed.length?`<p>${t('Delayed')}: ${delayed.map(a=>`${a.id} ${esc(a.text)}${a.pnote?' ('+esc(a.pnote)+')':''}`).join('; ')}.</p>`:''}
 <h2>${t('4. Outcome indicators')}</h2><div class="tbl"><table><thead><tr><th>${t('Indicator')}</th><th class="n">${t('Baseline')}</th><th class="n">${t('Latest')}</th><th class="n">${t('Target')}</th><th>${t('Status')}</th></tr></thead><tbody>${SS.map(([I,s])=>`<tr><td><b>${I.id}</b> ${t(I.name)}</td><td class="n">${s.b!=null?fmt(s.b,I)+' ('+s.by+')':'-'}</td><td class="n">${s.l!=null?fmt(s.l,I)+' ('+s.ly+')':'-'}</td><td class="n">${num(S.mon.targets[I.id])!=null?fmt(+S.mon.targets[I.id],I):'-'}</td><td>${stChip(s)}</td></tr>`).join('')}</tbody></table></div>
 <h2>${t('5. Next steps')}</h2><ul style="padding-inline-start:20px">${next.join('')}</ul>`;
 return `<div class="panel prof report"><div class="head"><div><h1 style="font-size:28px">${t('{c}: KPC national progress report',{c:esc(u.country||t('Unnamed assessment'))})}<small>${esc(u.year)} · ${t('generated from the platform on {d}',{d:new Date().toLocaleDateString(loc(),{day:'numeric',month:'long',year:'numeric'})})}</small></h1></div><div><button class="btn" data-copy="1">${t('Copy report text')}</button> <span id="copied" class="mut" style="font-size:13px"></span></div></div><div id="rtext">${txt}</div></div>`};

R.region=()=>{const K=calc(),me={name:esc(S.setup.country||t('This country')),year:S.setup.year,t:K.s,L:K.complete?K.level:'Incomplete',c22:S.scores['2.2'].s,c61:S.scores['6.1'].s,nd:K.nd,o3:status(IND[2]).l,review:MODE==='live'?(LIVE.ws?.status||'draft'):'in_review'};
 const P=MODE==='live'?Cloud.regional.map(r=>({name:esc(r.name),year:r.year,t:r.total,L:r.level,c22:r.c22,c61:r.c61,nd:r.nd,o3:r.o3,review:r.status})):PEERS.map(p=>({name:esc(t(p.name)),year:p.year,t:peerTotal(p),L:peerLevel(p),c22:p.crit['2.2'],c61:p.crit['6.1'],nd:p.nd,o3:p.ind.O3,review:p.review}));
 const rows=MODE==='live'?P:[me].concat(P),lc=L=>rows.filter(r=>r.L===L).length,n=rows.length,crit=rows.filter(r=>!(r.c22===2&&r.c61===2)).length;
 const RV={reviewed:'Reviewed',submitted:'Submitted',in_review:'In review',draft:'Draft'};
 if(MODE==='live'&&!Cloud.canReview())return `<div class="panel"><p>${t('The regional view is available to ICESCO reviewers and administrators.')}</p></div>`;
 return `<p>${t(MODE==='live'?"ICESCO's view across participating Member States: who has assessed, at what level, and where review is pending.":"ICESCO's view across participating Member States: who has assessed, at what level, and where review is pending. In this prototype the other countries are hypothetical training data.")}</p>
 <div class="kpis"><div class="kpi"><div class="l">${t('Participating countries')}</div><div class="v">${n}</div><div class="s mut">${t('{n} awaiting ICESCO review',{n:rows.filter(r=>r.review!=='reviewed').length})}</div></div>
 <div class="kpi"><div class="l">${t('Readiness levels')}</div><div class="lvbar">${['Advanced','Moderate','Low'].map(L=>lc(L)?`<i class="${L}" style="flex:${lc(L)}">${lc(L)}</i>`:'').join('')}</div><div class="s mut">${t('{a} advanced · {b} moderate · {c} low',{a:lc('Advanced'),b:lc('Moderate'),c:lc('Low')})}</div></div>
 <div class="kpi"><div class="l">${t('Critical criteria not fully in place')}</div><div class="v">${t('{a} of {b}',{a:crit,b:n})}</div><div class="s mut">${t('2.2 or 6.1 below 2')}</div></div></div>
 <div class="panel"><div class="tbl"><table class="stack"><thead><tr><th>${t('Country')}</th><th>${t('Year')}</th><th class="n">${t('Score')}</th><th>${t('Level')}</th><th>2.2</th><th>6.1</th><th class="n">${t('Info gaps')}</th><th class="n">${t('O3 controlled')}</th><th>${t('Review')}</th></tr></thead><tbody>
 ${rows.map(r=>`<tr><td data-l="${esc(t('Country'))}"><b>${r.name}</b></td><td data-l="${esc(t('Year'))}">${esc(r.year)}</td><td data-l="${esc(t('Score'))}" class="n">${r.t}/40</td><td data-l="${esc(t('Level'))}">${lvl(r.L)}</td><td data-l="2.2"><span class="cell ${cellCls(r.c22)}" style="display:inline-block;min-width:2.2em">${cellTxt(r.c22)}</span></td><td data-l="6.1"><span class="cell ${cellCls(r.c61)}" style="display:inline-block;min-width:2.2em">${cellTxt(r.c61)}</span></td><td data-l="${esc(t('Info gaps'))}" class="n">${r.nd}</td><td data-l="O3" class="n">${r.o3!=null?nf(r.o3)+'%':'-'}</td><td data-l="${esc(t('Review'))}"><span class="chip ${r.review==='reviewed'?'ok':''}">${t(RV[r.review]||r.review)}</span></td></tr>`).join('')}
 </tbody></table></div></div>`};

R.profile=()=>{const K=calc(),u=S.setup,A=actions().filter(a=>a.hz==='short'&&a.status!=='rejected').slice(0,6),P=peerRows();
 const avg=(K.s+P.reduce((a,p)=>a+peerTotal(p),0))/(P.length+1);
 return `<div class="panel prof"><div class="head"><div><h1 style="font-size:28px">${esc(u.country||t('Unnamed assessment'))}<small>${t('KPC readiness profile')} · ${scopeName()} · ${esc(u.year)}</small></h1></div>
 <div style="text-align:end"><div class="big">${scoreLine(K)}</div><div style="margin-top:6px">${K.complete?lvl(K.level):lvl('Incomplete')}</div></div></div>
 <div class="g2"><div><h2>${t('Dimension profile')}</h2>${dimBars(K)}
 <h2 style="margin-top:18px">${t('Critical criteria')}</h2>${K.crit.map(x=>`<p style="margin:4px 0">${x.s===2?`<span class="chip ok">${t('In place')}</span>`:`<span class="chip bad">${x.s===1?t('Partial'):x.s===0?t('Not in place'):cellTxt(x.s)}</span>`} ${x.c.id} ${esc(t(x.c.name))}</p>`).join('')}
 ${K.capped?`<p class="mut" style="font-size:14px">${t('The total reaches the advanced band; the level is capped at moderate until both critical criteria score 2.')}</p>`:''}</div>
 <div><h2>${t('Criteria')}</h2>${grid()}
 <h2 style="margin-top:18px">${t('Evidence')}</h2><p style="font-size:14px">${t('{n} scores rated: {a} A, {b} B, {c} C. {d} criteria not demonstrated.',{n:K.scored,a:K.conf.A,b:K.conf.B,c:K.conf.C,d:K.nd})}</p></div></div>
 <h2 style="margin-top:10px">${t('Short-term priorities')}</h2>
 ${A.length?`<div class="tbl"><table><thead><tr><th>${t('Criterion')}</th><th>${t('Action')}</th><th>${t('Owner')}</th></tr></thead><tbody>${A.map(a=>`<tr><td class="n">${a.id}</td><td>${esc(a.text)}</td><td>${esc(a.owner)||`<span class="mut">${t('To assign')}</span>`}</td></tr>`).join('')}</tbody></table></div>`:`<p class="mut">${t('None.')}</p>`}
 <p class="note">${t('Earlier cycles')}: ${(S.cycles||[]).filter(c=>c.year!==u.year).map(c=>`${esc(c.year)} ${c.total}/40 (${esc(LV(c.level)).toLowerCase()})`).join('; ')||t('none recorded')}. ${t('Regional average of participating countries: {a}/40.',{a:nf(avg,1)})}</p></div>`};

R.method=()=>`<div class="panel"><h2>${t('Scoring rubric')}</h2><p>${t('Each criterion is scored 2, 1 or 0 against these definitions. A score of 1 or 2 needs documentary evidence, rated A, B or C. A criterion without obtainable evidence is recorded as not demonstrated and scored zero for the level, but reported separately. A criterion that does not apply is recorded as not applicable and the result is expressed as a percentage of the applicable maximum.')}</p>
 <div class="tbl"><table><thead><tr><th>${t('No.')}</th><th>${t('Criterion')}</th><th>${t('In place (2)')}</th><th>${t('Partial (1)')}</th><th>${t('Not in place (0)')}</th><th>${t('Evidence')}</th></tr></thead><tbody>
 ${DIMS.map((n,i)=>`<tr><td colspan="6" style="background:var(--brs);font-weight:600">${i+1}. ${t(n)}</td></tr>`+CR.filter(c=>c.dim===i).map(c=>`<tr><td class="n"><b>${c.id}</b></td><td>${esc(t(c.name))}${c.crit?`<span class="crit">${t('CRITICAL')}</span>`:''}</td><td>${esc(t(c.r2))}</td><td>${esc(t(c.r1))}</td><td>${esc(t(c.r0))}</td><td>${esc(t(c.evreq))}</td></tr>`).join('')).join('')}
 </tbody></table></div></div>
 <div class="g2"><div class="panel"><h2>${t('Readiness levels')}</h2><div class="tbl"><table><thead><tr><th>${t('Level')}</th><th>${t('National score')}</th><th>${t('Percentage (sectoral or reduced)')}</th></tr></thead><tbody>
 <tr><td>${lvl('Advanced')}</td><td class="n">28-40</td><td>${t('70% or more, and both critical criteria score 2')}</td></tr>
 <tr><td>${lvl('Moderate')}</td><td class="n">14-27</td><td>${t('35% to below 70%, or higher where a critical criterion scores below 2')}</td></tr>
 <tr><td>${lvl('Low')}</td><td class="n">0-13</td><td>${t('Below 35%')}</td></tr></tbody></table></div></div>
 <div class="panel"><h2>${t('Roadmap phases and tracks')}</h2><ul style="padding-inline-start:18px;margin:0">${Object.values(PH).map(x=>`<li>${t(x)}</li>`).join('')}</ul><p class="note">${t('Tracks A and B run alongside Phases 1-4 and are checked at every gate. A later finding that a constraint lies in an earlier phase returns the country to that phase.')}</p></div></div>`;

// ---------- files: save, load, Excel template ----------
R.files=()=>`<p>${t('Save the whole assessment as a file, load a saved file, or collect data offline in the Excel template and import it.')}</p>
 <div class="g2"><div class="panel"><h2>${t('Assessment file')}</h2><p class="mut">${t('A complete copy of this workspace: setup, scores and evidence, actions, monitoring data and recorded cycles.')}</p>
 <p style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn pri" data-export-json="1">${t('Save assessment file')}</button>${canEdit()?`<label class="btn" for="imp-json">${t('Load assessment file')}</label><input type="file" id="imp-json" accept=".json,application/json" hidden>`:''}</p></div>
 <div class="panel"><h2>${t('Excel data template')}</h2><p class="mut">${t('Three sheets: instructions, criteria evidence and monitoring returns. Ministries fill it in offline; the platform reads it back by criterion and data codes, so the order of rows does not matter.')}</p>
 <p style="display:flex;flex-wrap:wrap;gap:8px"><button class="btn pri" data-export-xlsx="1">${t('Download Excel template with current data')}</button>${canEdit()?`<label class="btn" for="imp-xlsx">${t('Import completed template')}</label><input type="file" id="imp-xlsx" accept=".xlsx" hidden>`:''}</p></div></div>
 <div id="filemsg" class="panel" hidden></div>`;
async function download(name,blob){
 const dl=window.claude&&window.claude.use?await window.claude.use('downloads').catch(()=>null):null;
 if(dl){try{await dl.save({filename:name,data:blob});return true}catch(e){if(e&&e.code==='declined')return false;fileMsg(t('The file could not be saved here.'));return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
const fname=ext=>`KPC-${(S.setup.country||'assessment').replace(/[^\w؀-ۿ-]+/g,'-')}-${S.setup.year}.${ext}`;
function fileMsg(html,ok){const el=document.getElementById('filemsg');if(!el)return;el.hidden=false;el.innerHTML=`<p style="margin:0;color:${ok?'var(--ad)':'var(--lo)'}">${html}</p>`}
function needXLSX(){return new Promise((res,rej)=>{if(window.XLSX)return res();const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=()=>res();s.onerror=()=>rej(new Error('load'));document.head.appendChild(s)})}
async function exportXlsx(){
 try{await needXLSX()}catch(e){fileMsg(t('The Excel library could not be loaded. Check the internet connection and try again.'));return}
 const X=window.XLSX,wb=X.utils.book_new(),ys=years();
 const ins=[[t('KPC data collection template')],[t('Country or area'),S.setup.country],[t('Assessment year'),S.setup.year],[],[t('How to fill in this template')],[t('1. Criteria sheet: for each criterion enter the score (2, 1, 0, ND for not demonstrated or NA for not applicable), the evidence and its source, and the confidence (A, B or C).')],[t('2. Monitoring sheet: enter raw figures for each reporting year in its own column. Add a new column for a new year, with the year in the header row.')],[t('3. Do not change the Code column. The platform reads the data by these codes.')],[t('4. Import the completed file in the platform under Files.')]];
 const wi=X.utils.aoa_to_sheet(ins);wi['!cols']=[{wch:40},{wch:40}];X.utils.book_append_sheet(wb,wi,'Instructions');
 const cr=[['Code',t('Criterion'),t('Score'),t('Evidence and source'),t('Confidence'),t('Evidence required'),t('In place (2)'),t('Partial (1)'),t('Not in place (0)')]].concat(CR.map(c=>{const x=S.scores[c.id];return [c.id,t(c.name),x.s===null?'':x.s==='nd'?'ND':x.s==='na'?'NA':x.s,x.ev||'',x.conf||'',t(c.evreq),t(c.r2),t(c.r1),t(c.r0)]}));
 const wc=X.utils.aoa_to_sheet(cr);wc['!cols']=[{wch:6},{wch:40},{wch:7},{wch:60},{wch:10},{wch:30},{wch:40},{wch:40},{wch:40}];X.utils.book_append_sheet(wb,wc,'Criteria');
 const yy=ys.length?ys:[String(S.setup.year)];
 const mo=[['Code',t('Raw data'),t('Unit')].concat(yy)].concat(F.map(([k,n,u])=>[k,t(n),t(u)].concat(yy.map(y=>S.mon.raw[y]?.[k]??'')))).concat([['conf',t('Confidence'),'A/B/C'].concat(yy.map(y=>S.mon.raw[y]?.conf||'')),['note',t('Source and notes'),''].concat(yy.map(y=>S.mon.raw[y]?.note||''))]);
 const wm=X.utils.aoa_to_sheet(mo);wm['!cols']=[{wch:9},{wch:50},{wch:16}].concat(yy.map(()=>({wch:14})));X.utils.book_append_sheet(wb,wm,'Monitoring');
 const out=X.write(wb,{bookType:'xlsx',type:'array'});download(fname('xlsx'),new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
 fileMsg(t('The template has been downloaded.'),true);
}
async function importXlsx(file){
 try{await needXLSX()}catch(e){fileMsg(t('The Excel library could not be loaded. Check the internet connection and try again.'));return}
 const X=window.XLSX;let wb;try{wb=X.read(await file.arrayBuffer())}catch(e){fileMsg(t('This file could not be read as an Excel workbook.'));return}
 let nc=0,ny=0;const warn=[];
 const cs=wb.Sheets['Criteria'];
 if(cs){X.utils.sheet_to_json(cs,{header:1,defval:''}).slice(1).forEach(r=>{const id=String(r[0]).trim();if(!S.scores[id])return;
  const v=String(r[2]).trim().toUpperCase(),s=v===''?null:v==='ND'?'nd':v==='NA'?'na':['0','1','2'].includes(v)?+v:undefined;
  if(s===undefined){warn.push(t('Criterion {id}: score "{v}" not recognised',{id,v:esc(r[2])}));return}
  const cf=String(r[4]).trim().toUpperCase();S.scores[id]={s,ev:String(r[3]),conf:['A','B','C'].includes(cf)?cf:''};nc++})}
 const ms=wb.Sheets['Monitoring'];
 if(ms){const rows=X.utils.sheet_to_json(ms,{header:1,defval:''}),hd=rows[0]||[];
  hd.forEach((h,ci)=>{if(ci<3)return;const y=String(h).trim();if(!/^\d{4}$/.test(y))return;
   const rec=S.mon.raw[y]||{pop:null,served:null,gen:null,ctrl:null,rec:null,orgShare:null,org:null,conf:'',note:''};let any=false;
   rows.slice(1).forEach(r=>{const k=String(r[0]).trim(),v=r[ci];if(k==='conf'){const c=String(v).trim().toUpperCase();rec.conf=['A','B','C'].includes(c)?c:'';return}if(k==='note'){rec.note=String(v);return}
    if(!F.some(f=>f[0]===k))return;if(v===''||v===null){rec[k]=null;return}const n=+String(v).replace(/,/g,'');if(isNaN(n)){warn.push(t('{y} {k}: "{v}" is not a number',{y,k,v:esc(v)}));return}rec[k]=n;any=true});
   if(any||S.mon.raw[y]){S.mon.raw[y]=rec;ny++}});
  if(!S.mon.raw[S.mon.baseYear]&&years().length)S.mon.baseYear=years()[0];}
 if(!cs&&!ms){fileMsg(t('No Criteria or Monitoring sheet was found. Use the template downloaded from the platform.'));return}
 save();draw();fileMsg(t('Imported {a} criteria and {b} reporting years.',{a:nc,b:ny})+(warn.length?'<br>'+t('Check these entries:')+' '+warn.join('; '):''),!warn.length);
}
function importJson(file){const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||!o.scores||!o.mon||!o.setup)throw 0;
  CR.forEach(c=>{if(!o.scores[c.id])o.scores[c.id]={s:null,ev:'',conf:''}});o.v=3;o.actions=o.actions||{};o.cycles=o.cycles||[];o.bench=o.bench||{vis:'named'};
  if(MODE==='live'){o.scenario='live'}S=o;save();draw();fileMsg(t('The assessment file has been loaded.'),true)}catch(e){fileMsg(t('This file is not a KPC assessment file.'))}};r.readAsText(file)}

// ---------- shared database (Supabase) ----------
const Cloud={
 cfg:window.KPC_CONFIG||{},client:null,user:null,profile:null,list:[],peers:[],regional:[],ready:false,error:'',
 enabled(){return !!(this.cfg.supabaseUrl&&this.cfg.supabaseAnonKey)},
 role(){return this.profile?.role||'viewer'},
 canEdit(){if(!LIVE.ws)return false;const r=this.role();if(r==='admin')return true;return LIVE.ws.status==='draft'&&(r==='focal'||r==='provider')&&this.profile.country_id===LIVE.ws.country_id},
 canReview(){return ['admin','reviewer'].includes(this.role())},
 async init(){if(!this.enabled())return;
  try{await new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)});
   this.client=window.supabase.createClient(this.cfg.supabaseUrl,this.cfg.supabaseAnonKey);
   const {data}=await this.client.auth.getSession();this.user=data.session?.user||null;
   this.client.auth.onAuthStateChange((ev,sess)=>{const u=sess?.user||null;if((u&&u.id)!==(this.user&&this.user.id)){this.user=u;this.afterAuth()}});
   await this.afterAuth();}catch(e){this.error=t('The shared database could not be reached.');draw()}},
 async afterAuth(){this.profile=null;this.list=[];
  if(this.user){const {data,error}=await this.client.from('profiles').select('id,email,full_name,role,country_id,countries(name)').eq('id',this.user.id).maybeSingle();
   if(error)this.error=error.message;this.profile=data||null;await this.loadList()}
  else if(MODE==='live'){MODE='training';S=loadTraining()}
  this.ready=true;draw()},
 async signIn(email){const {error}=await this.client.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});return error?error.message:''},
 async signOut(){await this.client.auth.signOut();this.user=null;this.profile=null;MODE='training';LIVE.ws=null;S=loadTraining();location.hash='#overview';draw()},
 async loadList(){const {data,error}=await this.client.from('workspaces').select('id,country_id,year,scope,status,share_consent,total,level,updated_at,countries(name)').order('updated_at',{ascending:false});if(!error)this.list=data||[]},
 async open(id){const {data,error}=await this.client.from('workspaces').select('*,countries(name)').eq('id',id).single();if(error){alertMsg(error.message);return}
  LIVE.ws=data;MODE='live';S=data.data&&data.data.scores?data.data:emptyWorkspace(data.countries?.name,data.year);S.v=3;S.scenario='live';
  await this.loadPeers();if(this.canReview())await this.loadRegional();location.hash='#overview';draw()},
 async create(countryId,year){const c=(this.countries||[]).find(x=>x.id===countryId);const d=emptyWorkspace(c?.name||this.profile?.countries?.name,year);
  const {data,error}=await this.client.from('workspaces').insert({country_id:countryId,year,scope:'national',data:d}).select('id').single();if(error){alertMsg(error.message);return}await this.loadList();await this.open(data.id)},
 async saveWorkspace(){if(MODE!=='live'||!LIVE.ws||!this.canEdit())return;LIVE.saving=true;setSaveState();
  const sm=summary();const {data,error}=await this.client.from('workspaces').update({data:S,year:S.setup.year,scope:S.setup.scope,total:sm.total,level:sm.level,dims:sm.dims,c22:typeof sm.c22==='number'?sm.c22:null,c61:typeof sm.c61==='number'?sm.c61:null,nd:sm.nd,o3:sm.o3}).eq('id',LIVE.ws.id).select('updated_at').single();
  LIVE.saving=false;if(error){LIVE.msg=t('Not saved: {e}',{e:esc(error.message)})}else{LIVE.dirty=false;LIVE.ws.updated_at=data.updated_at;LIVE.msg=''}setSaveState()},
 async setStatus(st){const {error}=await this.client.from('workspaces').update({status:st}).eq('id',LIVE.ws.id);if(error){alertMsg(error.message);return}LIVE.ws.status=st;draw()},
 async setConsent(v){const {error}=await this.client.from('workspaces').update({share_consent:v}).eq('id',LIVE.ws.id);if(error){alertMsg(error.message);return}LIVE.ws.share_consent=v;draw()},
 async loadPeers(){const {data}=await this.client.rpc('benchmark_peers',{exclude_id:LIVE.ws.id});this.peers=(data||[]).map(p=>({...p,dims:p.dims||[0,0,0,0,0,0]}))},
 async loadRegional(){const {data}=await this.client.from('workspaces').select('year,status,total,level,c22,c61,nd,o3,countries(name)').order('updated_at',{ascending:false});this.regional=(data||[]).map(r=>({...r,name:r.countries?.name||''}))},
 async loadAdmin(){const [c,p]=await Promise.all([this.client.from('countries').select('id,name').order('name'),this.client.from('profiles').select('id,email,full_name,role,country_id').order('email')]);this.countries=c.data||[];this.people=p.data||[]},
 async addCountry(name){const {error}=await this.client.from('countries').insert({name});if(error)alertMsg(error.message);await this.loadAdmin();draw()},
 async setUser(id,patch){const {error}=await this.client.from('profiles').update(patch).eq('id',id);if(error)alertMsg(error.message);await this.loadAdmin();draw()},
 async loadComments(){if(!LIVE.ws)return [];const {data}=await this.client.from('review_comments').select('id,body,created_at,author_email').eq('workspace_id',LIVE.ws.id).order('created_at');return data||[]},
 async addComment(body){const {error}=await this.client.from('review_comments').insert({workspace_id:LIVE.ws.id,body,author_email:this.user.email});if(error)alertMsg(error.message)}
};
function alertMsg(m){LIVE.msg=esc(m);setSaveState()}
function setSaveState(){const el=document.getElementById('savestate');if(!el)return;el.innerHTML=LIVE.msg?`<span style="color:var(--lo)">${LIVE.msg}</span>`:LIVE.saving?t('Saving...'):LIVE.dirty?t('Unsaved changes'):t('All changes saved')}
function loadTraining(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.v===3)return o}catch(e){}return scenario('validated')}

const ROLES={admin:'ICESCO administrator',reviewer:'ICESCO reviewer',focal:'National focal point',provider:'Data provider',viewer:'Viewer'};
R.account=()=>{
 if(!Cloud.enabled())return `<div class="panel" style="max-width:760px"><h2>${t('Shared database not yet connected')}</h2><p>${t('This copy of the platform runs in training mode only: entries stay in this browser. Once the shared database is connected, national teams sign in with their email address, work on their country assessment together, and ICESCO reviewers see every submitted assessment.')}</p></div>`;
 if(Cloud.error&&!Cloud.client)return `<div class="panel"><p style="color:var(--lo)">${esc(Cloud.error)}</p></div>`;
 if(!Cloud.ready)return `<div class="panel"><p>${t('Connecting...')}</p></div>`;
 if(!Cloud.user)return `<div class="panel" style="max-width:560px"><h2>${t('Sign in')}</h2><p>${t('Enter your work email address. We will send you a sign-in link; no password is needed.')}</p>
  <form id="signin"><label for="si-email" class="mut" style="font-size:13px">${t('Email address')}</label><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px"><input type="email" id="si-email" required style="flex:1;min-width:14em;border:1px solid var(--line);border-radius:6px;padding:7px 9px;font-size:16px;background:var(--panel)"><button class="btn pri" type="submit">${t('Send sign-in link')}</button></div></form><p id="si-msg" class="mut" style="margin-top:10px"></p></div>`;
 const p=Cloud.profile;
 if(!p)return `<div class="panel"><p>${t('Your account has been created but has no role yet. Ask the ICESCO administrator to assign your role and country.')}</p><p><button class="btn" data-signout="1">${t('Sign out')}</button></p></div>`;
 const myC=p.countries?.name;
 const list=Cloud.list.map(w=>`<tr><td><b>${esc(w.countries?.name||'')}</b></td><td>${esc(w.year)}</td><td>${t(w.scope==='national'?'National':w.scope==='city'?'City or region':'Sector or waste stream')}</td><td class="n">${w.total??'-'}/40</td><td>${w.level?lvl(w.level):'-'}</td><td><span class="chip ${w.status==='reviewed'?'ok':''}">${t({draft:'Draft',submitted:'Submitted',in_review:'In review',reviewed:'Reviewed'}[w.status]||w.status)}</span></td><td><button class="btn" data-open-ws="${w.id}">${t('Open')}</button></td></tr>`).join('');
 return `<div class="panel" style="display:flex;flex-wrap:wrap;gap:8px 24px;align-items:center"><span>${t('Signed in as')} <b>${esc(Cloud.user.email)}</b></span><span>${t(ROLES[p.role]||p.role)}${myC?' · '+esc(myC):''}</span><span style="margin-inline-start:auto;display:flex;gap:8px">${MODE==='live'?`<button class="btn" data-training="1">${t('Switch to training mode')}</button>`:''}<button class="btn" data-signout="1">${t('Sign out')}</button></span></div>
 <div class="panel"><h2>${t('Assessments')}</h2>${Cloud.list.length?`<div class="tbl"><table><thead><tr><th>${t('Country')}</th><th>${t('Year')}</th><th>${t('Scope')}</th><th class="n">${t('Score')}</th><th>${t('Level')}</th><th>${t('Status')}</th><th></th></tr></thead><tbody>${list}</tbody></table></div>`:`<p class="mut">${t('No assessments yet.')}</p>`}
 ${(p.role==='focal'&&p.country_id)||p.role==='admin'?`<form id="newws" style="display:flex;flex-wrap:wrap;gap:8px;align-items:end;margin-top:12px">${p.role==='admin'?`<div><label class="mut" style="font-size:13px;display:block" for="nw-c">${t('Country')}</label><select id="nw-c">${(Cloud.countries||[]).map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></div>`:''}<div><label class="mut" style="font-size:13px;display:block" for="nw-y">${t('Assessment year')}</label><input type="text" id="nw-y" value="${new Date().getFullYear()}" style="width:7em"></div><button class="btn pri" type="submit">${t('Start a new assessment')}</button></form>`:''}</div>
 ${p.role==='admin'?R.admin():''}`};
R.admin=()=>{const C=Cloud.countries||[],U=Cloud.people||[];
 return `<div class="panel"><h2>${t('Users and roles')}</h2><p class="mut">${t('People appear here after they sign in for the first time. Assign each a role and, for national roles, a country.')}</p>
 <div class="tbl"><table><thead><tr><th>${t('Email address')}</th><th>${t('Role')}</th><th>${t('Country')}</th></tr></thead><tbody>${U.map(u=>`<tr><td>${esc(u.email)}</td><td><select data-urole="${u.id}">${Object.entries(ROLES).map(([k,n])=>`<option value="${k}"${u.role===k?' selected':''}>${t(n)}</option>`).join('')}</select></td><td><select data-ucountry="${u.id}"><option value="">-</option>${C.map(c=>`<option value="${c.id}"${u.country_id===c.id?' selected':''}>${esc(c.name)}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>
 <form id="newc" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><input type="text" id="nc-name" placeholder="${esc(t('Country name'))}" required style="border:1px solid var(--line);border-radius:6px;padding:6px 8px;background:var(--panel)"><button class="btn" type="submit">${t('Add country')}</button></form>
 <p class="mut" style="font-size:13px">${t('Countries')}: ${C.map(c=>esc(c.name)).join(', ')||t('none')}</p></div>`};
R.review=()=>{if(MODE!=='live')return `<div class="panel"><p>${t('Submission and review work with the shared database. In training mode, the trainer plays the reviewer.')}</p></div>`;
 const w=LIVE.ws,p=Cloud.profile,stn={draft:'Draft',submitted:'Submitted',in_review:'In review',reviewed:'Reviewed'};
 return `<div class="panel"><h2>${t('Status')}: ${t(stn[w.status])}</h2>
 <p style="display:flex;flex-wrap:wrap;gap:8px">${p.role==='focal'&&w.status==='draft'?`<button class="btn pri" data-status="submitted">${t('Submit to ICESCO for review')}</button>`:''}${Cloud.canReview()&&w.status==='submitted'?`<button class="btn pri" data-status="in_review">${t('Start review')}</button>`:''}${Cloud.canReview()&&['submitted','in_review'].includes(w.status)?`<button class="btn" data-status="draft">${t('Return to the country team')}</button><button class="btn pri" data-status="reviewed">${t('Mark as reviewed')}</button>`:''}${p.role==='admin'&&w.status==='reviewed'?`<button class="btn" data-status="draft">${t('Reopen')}</button>`:''}</p>
 ${p.role==='focal'||p.role==='admin'?`<label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" data-consent="1"${w.share_consent?' checked':''}> ${t('Share the reviewed results of this assessment with other participating countries for benchmarking')}</label>`:''}</div>
 <div class="panel"><h2>${t('Review comments')}</h2><div id="comments" class="mut">${t('Loading...')}</div>
 <form id="newcomment" style="margin-top:10px"><label for="cm" class="mut" style="font-size:13px">${t('Add a comment')}</label><textarea id="cm" required></textarea><p><button class="btn pri" type="submit">${t('Post comment')}</button></p></form></div>`};
async function fillComments(){const el=document.getElementById('comments');if(!el)return;const cs=await Cloud.loadComments();el.classList.remove('mut');
 el.innerHTML=cs.length?cs.map(c=>`<div style="border-bottom:1px solid var(--line);padding:8px 0"><div class="mut" style="font-size:12.5px">${esc(c.author_email)} · ${new Date(c.created_at).toLocaleString(loc())}</div><div style="white-space:pre-wrap">${esc(c.body)}</div></div>`).join(''):`<p class="mut">${t('No comments yet.')}</p>`}

// ---------- shell ----------
const NAVG=[['Workspace',[['start','Start here'],['overview','Overview'],['setup','Set up'],['files','Files and Excel'],['account','Account and assessments'],['review','Submission and review']]],['1 Readiness',[['assess','Assessment'],['readiness','Readiness dashboard']]],['2 Action plan',[['roadmap','Roadmap and gates']]],['3 Monitoring',[['data','Data entry and targets'],['progress','Progress dashboard'],['tracking','Action tracking'],['catalogue','Data catalogue']]],['4 Benchmark and report',[['bench','Benchmarking'],['report','National report'],['region','Regional view']]],['Reference',[['profile','Country profile'],['method','Methodology']]]];
const TITLES={start:'Welcome to the KPC platform',overview:'Workspace overview',setup:'Set up',files:'Files and Excel',account:'Account and assessments',review:'Submission and review',assess:'Readiness assessment',readiness:'Readiness dashboard',roadmap:'Roadmap and gates',data:'Data entry and targets',progress:'Progress dashboard',tracking:'Action tracking',catalogue:'Data catalogue',bench:'Benchmarking',report:'National report',region:'Regional view',profile:'Country profile',method:'Methodology'};
const navOpen=new Set(['Workspace']);
let route='overview',arg='',pending=false,want=S.scenario;
function draw(){
 const h=(location.hash||'#start').slice(1).split('/');route=R[h[0]]&&h[0]!=='admin'?h[0]:'start';arg=h[1]||'';
 document.documentElement.lang=LANG;document.documentElement.dir=LANGS[LANG].dir;
 document.getElementById('nav').innerHTML=`<div class="logo">${t('KPC Platform')}<small>${t('Circular economy readiness')}</small></div>`+
  NAVG.map(([g,items])=>{const here=items.some(i=>i[0]===route);if(here)navOpen.add(g);return `<details data-g="${g}"${navOpen.has(g)?' open':''}><summary${here?' class="here"':''}>${t(g)}</summary>${items.map(([k,n])=>`<a href="#${k}${k==='assess'?'/0':''}" class="${route===k?'on':''}">${t(n)}</a>`).join('')}</details>`}).join('')+
  `<select id="navsel" aria-label="${esc(t('Go to page'))}">${NAVG.map(([g,items])=>`<optgroup label="${esc(t(g))}">${items.map(([k,n])=>`<option value="${k}"${route===k?' selected':''}>${t(n)}</option>`).join('')}</optgroup>`).join('')}</select>`;
 const modeBox=MODE==='live'?`<div class="train live"><b>${t('Live assessment')}</b><span>${esc(S.setup.country)} ${esc(S.setup.year)}</span><span id="savestate" class="mut"></span>${canEdit()?'':`<span class="chip">${t('Read only')}</span>`}</div>`
  :`<div class="train"><b>${t('Training mode')}</b><span>${t('Member State X (hypothetical)')}</span><select id="scn" aria-label="${esc(t('Training scenario'))}">${Object.entries(SCN).map(([k,n])=>`<option value="${k}"${S.scenario===k?' selected':''}>${t(n)}</option>`).join('')}</select>
  ${pending?`<span class="confirm">${t('Replace all current entries?')} <button class="btn pri" data-scn-ok="1">${t('Load scenario')}</button><button class="btn" data-scn-no="1">${t('Cancel')}</button></span>`:''}</div>`;
 const langSel=`<select id="lang" aria-label="Language">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}"${LANG===k?' selected':''}>${v.name}</option>`).join('')}</select>`;
 const acct=Cloud.enabled()?`<a class="btn" href="#account">${Cloud.user?esc(Cloud.user.email):t('Sign in')}</a>`:'';
 document.getElementById('main').innerHTML=`<div class="top"><h1>${t(TITLES[route])}<small>${esc(S.setup.country||t('New assessment'))} · ${scopeName()} · ${esc(S.setup.year)}</small></h1>
 <div class="topr">${modeBox}<div class="langacct">${langSel}${acct}</div></div></div>`+R[route](arg)+
 `<p class="mut" style="font-size:12.5px;margin-top:24px">${t(MODE==='live'?'KPC platform. Data in this assessment are stored in the shared database and visible according to each user\'s role.':'KPC platform, training mode. Member State X, its peers and its evidence are hypothetical training data; Member State X is based on the illustrative assessment in Table 5.4 of the report. Entries are kept in this browser only.')}</p>`;
 if(MODE==='live')setSaveState();
 if(route==='review'&&MODE==='live')fillComments();
}
const main=document.getElementById('main'),navEl=document.getElementById('nav');
navEl.addEventListener('toggle',e=>{const g=e.target.dataset&&e.target.dataset.g;if(g){e.target.open?navOpen.add(g):navOpen.delete(g)}},true);
navEl.addEventListener('change',e=>{if(e.target.id==='navsel')location.hash='#'+e.target.value+(e.target.value==='assess'?'/0':'')});
main.addEventListener('change',e=>{const tg=e.target,d=tg.dataset,y0=scrollY,re=()=>{draw();scrollTo(0,y0)};
 if(tg.id==='lang'){LANG=tg.value;try{localStorage.setItem('kpc-lang',LANG)}catch(er){};re();return}
 if(tg.id==='scn'){want=tg.value;pending=want!==S.scenario;draw();return}
 if(tg.id==='imp-json'&&tg.files[0]){importJson(tg.files[0]);return}
 if(tg.id==='imp-xlsx'&&tg.files[0]){importXlsx(tg.files[0]);return}
 if(d.urole){Cloud.setUser(d.urole,{role:tg.value});return}
 if(d.ucountry){Cloud.setUser(d.ucountry,{country_id:tg.value||null});return}
 if(d.consent){Cloud.setConsent(tg.checked);return}
 if(!canEdit())return;
 if(d.score){const v=tg.value;S.scores[d.score].s=/^\d$/.test(v)?+v:v;save();re();return}
 if(d.conf){S.scores[d.conf].conf=tg.value;save();re();return}
 if(d.set==='scope'){S.setup.scope=tg.value;save();draw();return}
 const A=k=>S.actions[k]=S.actions[k]||{};
 if(d.ah){A(d.ah).hz=tg.value;save();re();return}
 if(d.as){A(d.as).status=tg.value;save();re();return}
 if(d.af){A(d.af).funded=tg.checked;save();re();return}
 if(d.rconf){S.mon.raw[d.rconf].conf=tg.value;save();return}
 if(d.mset==='baseYear'){S.mon.baseYear=tg.value;save();re();return}
 if(d.mset==='targetYear'||d.tgt){re();return}
 if(d.prog){A(d.prog).progress=tg.value;save();re();return}
 if(d.vis){S.bench.vis=d.vis;save();re();return}
});
main.addEventListener('input',e=>{const tg=e.target,d=tg.dataset;if(!canEdit())return;
 if(d.ev){S.scores[d.ev].ev=tg.value;save()}
 else if(d.set&&d.set!=='scope'){S.setup[d.set]=tg.value;save()}
 else if(d.at){(S.actions[d.at]=S.actions[d.at]||{}).text=tg.value;save()}
 else if(d.ao){(S.actions[d.ao]=S.actions[d.ao]||{}).owner=tg.value;save()}
 else if(d.raw){const [y,k]=d.raw.split('|'),v=tg.value.replace(/,/g,'').trim();S.mon.raw[y][k]=v===''?null:(isNaN(v)?v:+v);save();
  document.querySelectorAll(`[data-ind$="|${y}"]`).forEach(el=>{const I=IND.find(i=>i.id===el.dataset.ind.split('|')[0]);el.textContent=fmt(indVal(I,y),I)})}
 else if(d.rnote){S.mon.raw[d.rnote].note=tg.value;save()}
 else if(d.mset==='targetYear'){S.mon.targetYear=tg.value.trim();save()}
 else if(d.tgt){const v=tg.value.trim();if(v==='')delete S.mon.targets[d.tgt];else S.mon.targets[d.tgt]=isNaN(v)?v:+v;save()}
 else if(d.pnote){(S.actions[d.pnote]=S.actions[d.pnote]||{}).pnote=tg.value;save()}
});
main.addEventListener('click',e=>{const b=e.target.closest('button,[data-scn-ok]');if(!b)return;const d=b.dataset;
 if(d.scnOk){S=scenario(want);pending=false;save();draw()}
 else if(d.scnNo){pending=false;want=S.scenario;draw()}
 else if(d.exportJson){download(fname('json'),new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));fileMsg(t('The assessment file has been saved.'),true)}
 else if(d.exportXlsx){exportXlsx()}
 else if(d.signout){Cloud.signOut()}
 else if(d.training){MODE='training';LIVE.ws=null;S=loadTraining();draw()}
 else if(d.openWs){Cloud.open(d.openWs)}
 else if(d.status){Cloud.setStatus(d.status)}
 else if(d.copy){const el=document.getElementById('rtext'),o=document.getElementById('copied');try{navigator.clipboard.writeText(el.innerText).then(()=>{o.textContent=t('Copied')},()=>{o.textContent=t('Copy not available here; select the text instead')})}catch(er){o.textContent=t('Copy not available here; select the text instead')}}
 else if(!canEdit())return;
 else if(d.clear){S.scores[d.clear]={s:null,ev:S.scores[d.clear].ev,conf:S.scores[d.clear].conf};save();const y=scrollY;draw();scrollTo(0,y)}
 else if(d.resetActions){S.actions={};save();draw()}
 else if(d.addyear){const ys=years(),ny=String(ys.length?+ys[ys.length-1]+1:+S.setup.year||new Date().getFullYear());S.mon.raw[ny]={pop:null,served:null,gen:null,ctrl:null,rec:null,orgShare:null,org:null,conf:'',note:''};if(!ys.length)S.mon.baseYear=ny;save();draw()}
 else if(d.delyear){delete S.mon.raw[d.delyear];save();draw()}
 else if(d.record){const c=snap();S.cycles=(S.cycles||[]).filter(x=>x.year!==c.year).concat([c]).sort((a,b)=>a.year.localeCompare(b.year));save();draw()}
});
main.addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
 if(f.id==='signin'){const em=document.getElementById('si-email').value.trim(),m=document.getElementById('si-msg');m.textContent=t('Sending...');const err=await Cloud.signIn(em);m.textContent=err?t('The link could not be sent: {e}',{e:err}):t('Check your inbox for the sign-in link. You can close this tab and open the link from the email.')}
 if(f.id==='newws'){const c=document.getElementById('nw-c'),y=document.getElementById('nw-y').value.trim();Cloud.create(c?c.value:Cloud.profile.country_id,y)}
 if(f.id==='newc'){Cloud.addCountry(document.getElementById('nc-name').value.trim())}
 if(f.id==='newcomment'){const v=document.getElementById('cm').value.trim();if(v){await Cloud.addComment(v);fillComments();f.reset()}}
});
addEventListener('hashchange',async()=>{if(location.hash==='#account'&&Cloud.profile?.role==='admin')await Cloud.loadAdmin();draw();scrollTo(0,0)});
addEventListener('beforeunload',e=>{if(MODE==='live'&&LIVE.dirty){Cloud.saveWorkspace();e.preventDefault()}});
window.KPC_T=t;
draw();
Cloud.init().then(async()=>{if(Cloud.profile?.role==='admin'){await Cloud.loadAdmin();draw()}});
}
