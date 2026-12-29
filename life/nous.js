/* Israella Life : calendrier commun, progrès de chacun, rappels. */
const WD=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
const RMD=[[-1,'Pas de rappel'],[0,"À l'heure"],[15,'15 min avant'],[60,'1 h avant'],[1440,'La veille']];
const FOR={both:'💞 Nous deux',I:'💗 Pour moi',D:'👑 Pour le King'};
const forOf=x=>x.fixed?'f':(x.for||'both');
const REP={none:'Une seule fois',weekly:'Chaque semaine',monthly:'Chaque mois',yearly:'Chaque année'};
const addD=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return ymd(d)};
function occ(it,k){if(!it.date||k<it.date)return false;const r=it.repeat||'none';if(r==='none')return k===it.date;const a=new Date(it.date+'T12:00'),b=new Date(k+'T12:00');
 if(r==='weekly')return (it.days&&it.days.length?it.days:[a.getDay()]).includes(b.getDay());if(r==='monthly')return a.getDate()===b.getDate();if(r==='yearly')return a.getDate()===b.getDate()&&a.getMonth()===b.getMonth();return false}

/* ---- événements du calendrier commun ---- */
async function calItems(){let l=[];try{l=(await Space.list()).filter(x=>x.type==='rdv')}catch(e){}
 const ev=l.map(x=>Object.assign({id:x.id,title:x.text,date:x.date,author:x.author,mine:x.author===ME},x.meta||{}));
 D.dates.forEach(x=>ev.push({title:x.h,date:x.d,fixed:1,repeat:'none',emoji:'⭐'}));return ev}
const onDay=(ev,k)=>ev.filter(it=>occ(it,k)).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
let calM=null,calSel=null;
async function renderCal(){
 const t=$('#t-cal');const ev=await calItems();
 if(!calM){calM=today.slice(0,7)}if(!calSel)calSel=today;
 const [y,m]=calM.split('-').map(Number),first=new Date(y,m-1,1),start=new Date(first);start.setDate(1-first.getDay());
 let cells='';for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=ymd(d),L=onDay(ev,k);if(i>=35&&d.getMonth()!==m-1)break;
  cells+=`<button class="cd2 ${d.getMonth()!==m-1?'out':''} ${k===today?'tod':''} ${k===calSel?'sel':''}" data-day="${k}"><span>${d.getDate()}</span><i>${L.slice(0,3).map(x=>`<em class="${{D:'d',I:'',both:'b',f:'f'}[forOf(x)]}"></em>`).join('')}</i></button>`}
 const sel=onDay(ev,calSel);
 const up=[],seen=new Set();for(let i=0;i<45&&up.length<6;i++){const k=addD(today,i);onDay(ev,k).forEach(x=>{const id=x.id||x.title;if(up.length<6&&!seen.has(id)){seen.add(id);up.push([k,x])}})}
 const row=(x,k)=>`<div class="ev" ${x.fixed?'':`data-cev="${esc(x.id)}"`}><div class="ic">${esc(x.emoji||'📅')}</div><div class="tx"><div class="tm">${k?new Date(k+'T12:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'})+' · ':''}${x.time?esc(x.time)+(x.end?' – '+esc(x.end):''):'Toute la journée'}</div><b>${esc(x.title)}</b><span>${x.fixed?'⭐ Grand jour':{both:'💞 À deux',I:'💗 Pour toi',D:'👑 Pour le King'}[forOf(x)]+(x.author==='D'?' · ajouté par le King':' · ajouté par toi')}${x.repeat&&x.repeat!=='none'?' · '+REP[x.repeat].toLowerCase():''}${x.remind!=null&&x.remind>=0?' · 🔔':''}</span></div></div>`;
 t.innerHTML=`<div class="hero"><small>NOTRE CALENDRIER</small><div class="big">Vous pouvez tous les deux ajouter et modifier : pour toi, pour le King, ou à deux 🔔</div></div>
 <div class="card"><div class="calh"><button class="lnk" id="cPrev">‹</button><b>${first.toLocaleDateString('fr-FR',{month:'long',year:'numeric'})}</b><button class="lnk" id="cNext">›</button></div>
  <div class="calg">${WD.map(w=>`<div class="wd">${w[0]}</div>`).join('')}${cells}</div>
  <div class="leg"><span><em></em>Toi</span><span><em class="d"></em>Le King</span><span><em class="b"></em>À deux</span><span><em class="f"></em>Grand jour</span></div></div>
 <div class="card"><h2>${new Date(calSel+'T12:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).toUpperCase()}<button class="lnk" id="cAdd">+ Ajouter</button></h2>${sel.length?sel.map(x=>row(x)).join(''):'<p class="empty">Rien ce jour-là.</p>'}</div>
 <div class="card"><h2>BIENTÔT</h2>${up.length?up.map(([k,x])=>row(x,k)).join(''):'<p class="empty">Rien dans les 30 prochains jours.</p>'}</div>`;
 $('#cPrev').onclick=()=>{const d=new Date(y,m-2,1);calM=ymd(d).slice(0,7);renderCal()};
 $('#cNext').onclick=()=>{const d=new Date(y,m,1);calM=ymd(d).slice(0,7);renderCal()};
 $$('[data-day]').forEach(b=>b.onclick=()=>{calSel=b.dataset.day;renderCal()});
 $('#cAdd').onclick=()=>editCal(null);
 $$('[data-cev]').forEach(b=>b.onclick=()=>{const x=ev.find(e=>String(e.id)===b.dataset.cev);if(x)editCal(x)});
}
function editCal(x){const it=x||{title:'',date:calSel||today,time:'',end:'',repeat:'none',days:[],remind:15,emoji:'💞',for:'both'};const can=true;
 sheet(`<h3>${x?'Modifier':'Ajouter au calendrier'}</h3>
 <label>Quoi ?</label><input id="ct" value="${esc(it.title)}" placeholder="Ex. Église, ciné, examen, appel…">
 <label>Pour qui ?</label><div class="chips" id="cfor">${Object.entries(FOR).map(([k,v])=>`<button type="button" data-for="${k}" class="${(it.for||'both')===k?'on':''}">${v}</button>`).join('')}</div>
 <div class="row2"><div><label>Date</label><input type="date" id="cd" value="${esc(it.date)}" ${can?'':'disabled'}></div><div><label>Icône</label><input id="ce" value="${esc(it.emoji||'💞')}" maxlength="4" ${can?'':'disabled'}></div></div>
 <div class="row2"><div><label>Heure</label><input type="time" id="ch" value="${esc(it.time||'')}" ${can?'':'disabled'}></div><div><label>Fin</label><input type="time" id="cf" value="${esc(it.end||'')}" ${can?'':'disabled'}></div></div>
 <label>Répéter</label><select id="cr" ${can?'':'disabled'}>${Object.entries(REP).map(([k,v])=>`<option value="${k}" ${it.repeat===k?'selected':''}>${v}</option>`).join('')}</select>
 <div id="cw" class="chips" ${it.repeat==='weekly'?'':'hidden'}>${WD.map((w,i)=>`<button type="button" data-wd="${i}" class="${(it.days||[]).includes(i)?'on':''}" ${can?'':'disabled'}>${w}</button>`).join('')}</div>
 <label>Rappel (pour vous deux)</label><select id="cm" ${can?'':'disabled'}>${RMD.map(([v,l])=>`<option value="${v}" ${+((it.remind==null)?-1:it.remind)===v?'selected':''}>${l}</option>`).join('')}</select>
 ${can?`<div style="display:flex;gap:10px;margin-top:14px"><button class="btn w" id="cs">Enregistrer</button>${x?'<button class="btn lt" id="cx">Supprimer</button>':''}</div>`:'<p class="empty">Seul le King peut changer ce rendez-vous.</p>'}`,r=>{
  const cr=r.querySelector('#cr');cr.onchange=()=>{r.querySelector('#cw').hidden=cr.value!=='weekly'};
  r.querySelectorAll('[data-wd]').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
  r.querySelectorAll('[data-for]').forEach(b=>b.onclick=()=>r.querySelectorAll('[data-for]').forEach(y=>y.classList.toggle('on',y===b)));
  const s=r.querySelector('#cs');if(s)s.onclick=async()=>{const title=r.querySelector('#ct').value.trim(),date=r.querySelector('#cd').value;if(!title||!date){toast('Mets au moins un titre et une date');return}
   const meta={time:r.querySelector('#ch').value,end:r.querySelector('#cf').value,repeat:cr.value,days:[...r.querySelectorAll('[data-wd].on')].map(b=>+b.dataset.wd),remind:+r.querySelector('#cm').value,emoji:r.querySelector('#ce').value||'💞',for:(r.querySelector('[data-for].on')||{dataset:{for:'both'}}).dataset.for};
   if(meta.repeat==='weekly'&&!meta.days.length)meta.days=[new Date(date+'T12:00').getDay()];
   try{if(x)await Space.upd(x.id,{text:title,date,meta});else await Space.add({type:'rdv',author:ME,text:title,date,meta});closeSheet();calSel=date;calM=date.slice(0,7);renderCal();toast(x?'Modifié':'Ajouté au calendrier 💞')}catch(e){toast('Envoi impossible')}};
  const d=r.querySelector('#cx');if(d)d.onclick=async()=>{await Space.del(x.id);closeSheet();renderCal();toast('Supprimé')}})}

/* ---- progrès de chacun ---- */
let progSent='';
function sendProg(pct,done,total){const key=today+':'+pct+':'+done+':'+total;if(key===progSent||!isLive())return;progSent=key;
 sb.from('space_items').upsert({space:CL.space,type:'prog',ref:'I:'+today,author:'I',date:today,text:pct+'%',meta:{pct,done,total}},{onConflict:'space,type,ref'}).then(({error})=>{if(error)progSent=''})}
function localProg(){const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k.startsWith('il_done_'))continue;const day=k.slice(8);try{const d=JSON.parse(localStorage.getItem(k))||[];const wd=new Date(day+'T12:00').getDay();const n=(wd===0||wd===6?LS.get('weekend',[]):getDay()).length;if(n)o[day]=Math.round(d.length/n*100)}catch(e){}}return o}
async function progData(){const r={I:localProg(),D:{}};if(isLive()){try{const {data}=await sb.from('space_items').select('author,date,meta').eq('space',CL.space).eq('type','prog').gte('date',today.slice(0,4)+'-01-01');(data||[]).forEach(x=>{r[x.author]=r[x.author]||{};r[x.author][x.date]=(x.meta||{}).pct||0})}catch(e){}}return r}
const avg=(o,pre)=>{const v=Object.entries(o).filter(([k])=>k.startsWith(pre)).map(([,v])=>v);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null};
async function renderProg(el){if(!el)return;const P=await progData(),ym=today.slice(0,7),y=today.slice(0,4);
 const line=(lab,a,b)=>`<div class="pg2"><div class="pl2">${lab}</div><div class="pb"><div class="lg"><span>💗 Toi</span><b>${a==null?'–':a+'%'}</b></div><div class="bar"><i style="width:${a||0}%"></i></div><div class="lg"><span>👑 Le King</span><b>${b==null?'–':b+'%'}</b></div><div class="bar k"><i style="width:${b||0}%"></i></div></div></div>`;
 el.innerHTML=`<h2>NOS JOURNÉES · CHACUN SON PROGRAMME</h2>${line("Aujourd'hui",P.I[today]??null,P.D[today]??null)}${line('Ce mois',avg(P.I,ym),avg(P.D,ym))}${line('Cette année',avg(P.I,y),avg(P.D,y))}${isLive()?'':'<p class="empty" style="padding-bottom:0">Connecte-toi pour voir la progression du King.</p>'}`}

/* ---- rappels sur son téléphone ---- */
const VAPID='BMwqYI8rMjCdYMfmkAtV8Jycod7BmC9zG1eul2-tR4VE5x-16aBx50Qv4qQJShJANIlnfF2drMnotaXTmFp1ezw';
function b64u(s){const p='='.repeat((4-s.length%4)%4);const b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(localStorage.getItem('il_day')==null)LS.set('day',D.day);
try{LS.set('tz',Intl.DateTimeFormat().resolvedOptions().timeZone)}catch(e){}
async function pushState(){if(!('serviceWorker' in navigator)||!('PushManager' in window)||!('Notification' in window))return 'na';if(Notification.permission==='denied')return 'denied';try{const r=await navigator.serviceWorker.ready;return (await r.pushManager.getSubscription())&&Notification.permission==='granted'?'on':'off'}catch(e){return 'off'}}
async function enablePush(){try{const reg=await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();if(!s){const p=await Notification.requestPermission();if(p!=='granted'){toast('Notifications refusées');return}s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)})}
 if(isLive()){const j=s.toJSON();const {error}=await sb.from('push_subs').upsert({user_id:user.id,endpoint:j.endpoint,sub:j,updated_at:new Date().toISOString()});if(error)throw error}
 await reg.showNotification('Israella Life',{body:'Les rappels sont activés 💗',icon:'icon.png',tag:'il-test'});toast('Rappels activés 🔔')}catch(e){toast('Impossible d\'activer les rappels')}}
async function renderRemind(el){if(!el)return;const st=await pushState(),R=LS.get('rmd',{on:true,before:10});
 el.innerHTML=`<h2>MES RAPPELS 🔔</h2>${st==='na'?`<p style="margin:0;font-size:14px;color:var(--soft);line-height:1.5">Sur iPhone, ajoute d'abord l'app à ton écran d'accueil (Safari, Partager ⬆︎, « Sur l'écran d'accueil »), puis ouvre-la depuis là pour activer les rappels.</p>`:st==='denied'?'<p class="empty">Les notifications sont bloquées dans les réglages du téléphone.</p>':`<p style="margin:0 0 10px;font-size:14px;color:var(--soft)">${st==='on'?'Rappels activés sur ce téléphone ✅':'Reçois un rappel pour tes moments, le calendrier et les mots du King.'}</p><button class="btn ${st==='on'?'lt sm':'w'}" id="pOn">${st==='on'?'Tester':'Activer les rappels'}</button>`}
 <div class="tg"><span>Mes moments de la journée</span><button class="sw ${R.on?'on':''}" id="rOn"><i></i></button></div>
 <label style="font-size:12px;font-weight:700;color:var(--soft)">Quand ?</label><div class="chips">${[0,5,10,15,30].map(v=>`<button data-bf="${v}" class="${R.before===v?'on':''}">${v?v+' min avant':"À l'heure"}</button>`).join('')}</div>
 <p style="margin:4px 0 0;font-size:12px;color:var(--soft)">Les rendez-vous du calendrier ont leur propre rappel. Et quand le King pose un mot sur le mur, tu es prévenue 💌</p>`;
 const p=el.querySelector('#pOn');if(p)p.onclick=async()=>{await enablePush();renderRemind(el)};
 el.querySelector('#rOn').onclick=()=>{R.on=!R.on;LS.set('rmd',R);renderRemind(el)};
 el.querySelectorAll('[data-bf]').forEach(b=>b.onclick=()=>{R.before=+b.dataset.bf;LS.set('rmd',R);renderRemind(el)})}
async function savePush(){try{if(!isLive()||!('serviceWorker' in navigator))return;const reg=await navigator.serviceWorker.ready;const s=await reg.pushManager.getSubscription();if(!s)return;const j=s.toJSON();await sb.from('push_subs').upsert({user_id:user.id,endpoint:j.endpoint,sub:j,updated_at:new Date().toISOString()})}catch(e){}}
if(sb)sb.auth.onAuthStateChange((_e,s)=>{if(s&&s.user)setTimeout(savePush,800)});
renderToday();
