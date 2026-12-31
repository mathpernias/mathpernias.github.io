(function(){
const $=s=>document.querySelector(s), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return new Set(JSON.parse(localStorage.getItem(k)||'[]'))}catch(e){return new Set()}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify([...v]))}catch(e){}}};
const favs=store.get('cr-favs'), bag=store.get('cr-bag');
const stopOf=id=>STOPS.find(s=>s.id===id);
const MON=['janvier','février'];
function dateOf(j){const d=new Date(START+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+j-1);return d.getUTCDate()+' '+MON[d.getUTCMonth()]}
// Jour du voyage à l'heure du Costa Rica. ?jour=13 dans l'adresse permet de voir un autre jour.
const today=(()=>{const f=+new URLSearchParams(location.search).get('jour');if(f)return f;
  const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Costa_Rica',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  return Math.round((Date.parse(p)-Date.parse(START))/864e5)+1})();
const during=today>=1&&today<=DAYS.length;
let bud;try{bud=JSON.parse(localStorage.getItem('cr-budget'))}catch(e){}
bud={on:BUDGET.on.slice(),night:BUDGET.night,food:BUDGET.food,rate:BUDGET.rate,...(bud||{})};
const saveBud=()=>{try{localStorage.setItem('cr-budget',JSON.stringify(bud))}catch(e){}};
let view=during?'days':'act', stop=null, filter='tout', open=null, turn=0;

// Roue de carreta peinte : le motif des charrettes traditionnelles de Sarchí
function wheel(size,c){
  let p='';
  for(let i=0;i<8;i++) p+=`<g transform="rotate(${i*45} 50 50)"><path d="M50 50C40 34 42 20 50 11C58 20 60 34 50 50Z" fill="#FFC629"/><path d="M50 40C46 32 47 25 50 19C53 25 54 32 50 40Z" fill="${c}"/><circle cx="66" cy="12" r="3.4" fill="#fff"/></g>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="#fff"/><circle cx="50" cy="50" r="45" fill="${c}"/>${p}<circle cx="50" cy="50" r="9" fill="#fff"/><circle cx="50" cy="50" r="5" fill="#C4380B"/></svg>`;
}
$('#wheel').innerHTML=wheel(64,'#12479B');

const map=L.map('map',{zoomControl:false,zoomAnimation:!still,fadeAnimation:!still});
map.attributionControl.setPrefix(false);
if(innerWidth>=860) L.control.zoom({position:'topright',zoomInTitle:'Zoomer',zoomOutTitle:'Dézoomer'}).addTo(map);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,crossOrigin:true,
  attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
ROUTE.forEach(r=>{L.polyline(r.p,{color:'#fff',weight:8,opacity:.9,interactive:false}).addTo(map);
  L.polyline(r.p,{color:r.c,weight:4.5,dashArray:r.ferry?'2 9':null,interactive:false}).addTo(map)});
const all=L.latLngBounds(STOPS.map(s=>s.at).concat([HUB.at]));
const stopLayer=L.layerGroup().addTo(map), actLayer=L.layerGroup().addTo(map), marks={};
STOPS.forEach(s=>L.marker(s.at,{title:s.name,alt:s.name,icon:L.divIcon({className:'stop-pin',html:wheel(42,s.color),iconSize:[42,42]})})
  .bindTooltip(s.name,{permanent:true,direction:{san:'bottom',uvi:'left'}[s.id]||'right',offset:{san:[0,20],uvi:[-20,0]}[s.id]||[20,0],className:'lbl'})
  .on('click',()=>{view='act';pick(s.id)}).addTo(stopLayer));
L.circleMarker(HUB.at,{radius:7,color:'#fff',weight:2,fillColor:'#17233F',fillOpacity:1}).bindTooltip(HUB.name).addTo(stopLayer);
const Back=L.Control.extend({onAdd(){const b=L.DomUtil.create('button','back');b.type='button';b.textContent='Tout le trajet';
  L.DomEvent.disableClickPropagation(b);b.onclick=()=>{view='act';pick(null)};return b}});
const back=new Back({position:'topleft'}); let backOn=false;

function move(b,o){still?map.fitBounds(b,{...o,animate:false}):map.flyToBounds(b,{...o,duration:.8})}
function shown(){return ACTS.filter(a=>(stop?a.s===stop:true)&&(filter==='tout'||(filter==='gratuit'?a.free:filter==='favoris'?favs.has(a.id):a.type===filter)))}
function pins(){
  actLayer.clearLayers(); for(const k in marks) delete marks[k];
  if(stop){map.removeLayer(stopLayer)}else map.addLayer(stopLayer);
  if(!!stop!==backOn){stop?back.addTo(map):back.remove();backOn=!!stop}
  if(!stop||view!=='act') return;
  shown().forEach((a,i)=>{
    const on=a.id===open;
    marks[a.id]=L.marker(a.at,{title:a.n,alt:a.n,zIndexOffset:on?1000:0,icon:L.divIcon({className:'',iconSize:[32,32],
      html:`<div class="pin${on?' on':''}" style="--c:${stopOf(a.s).color};width:32px;height:32px">${i+1}</div>`})})
      .on('click',()=>toggle(a.id,true)).addTo(actLayer);
  });
}
function frame(){
  if(!stop) return move(all,{paddingTopLeft:[innerWidth<860?52:80,30],paddingBottomRight:[innerWidth<860?60:110,innerWidth<860?26:60]});
  move(L.latLngBounds(ACTS.filter(a=>a.s===stop&&!a.far).map(a=>a.at)),{padding:[42,42],maxZoom:14});
}
function pick(id){stop=id;open=null;turn+=id?90:-90;$('#wheel svg').style.transform=`rotate(${turn}deg)`;draw();frame();$('#panel').scrollTop=0}
function toggle(id,scroll,go){
  open=open===id?null:id; draw();
  if(open){const a=ACTS.find(x=>x.id===id); map.setView(a.at,go?12:map.getZoom(),{animate:!still&&!go});
    const el=document.getElementById('a-'+id);
    if(scroll&&el) $('#panel').scrollTo({top:el.offsetTop-$('#panel').offsetTop-$('#bar').offsetHeight,behavior:still?'auto':'smooth'});
    if(!scroll&&el) el.querySelector('.open').focus({preventScroll:true});}
}
const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/></svg>';
const F=[['tout','Tout'],['gratuit','Gratuit'],['aventure','Aventure'],['nature','Nature'],['detente','Détente'],['favoris','Favoris']];
function credit(k){const p=PHOTOS[k];return `Photo : <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a>, ${p.licu?`<a href="${esc(p.licu)}" target="_blank" rel="noopener">${esc(p.lic)}</a>`:esc(p.lic)}`}
function photo(k,n){const p=PHOTOS[k];return `<figure><img src="photos/${k}.webp" alt="${esc(p.cap||n)}" width="880" height="560"><figcaption>${p.cap?esc(p.cap)+'. ':''}${credit(k)}</figcaption></figure>`}
const gm=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const places=l=>`<ul class="places">${l.map(x=>`<li><a href="${gm(x.q||x.n+' Costa Rica')}" target="_blank" rel="noopener">${esc(x.n)}</a><span>${esc(x.d)}</span></li>`).join('')}</ul>`;
const extras=s=>`<section class="extra" style="--c:${stopOf(s).color}"><h3>Où manger</h3>${places(EAT[s])}<h3>Faire la fête</h3>${places(PARTY[s])}<p class="tip">${esc(PARTY.warn)}</p><h3>S'il pleut</h3>${places(RAIN[s])}<p class="tip">${esc(RAIN.warn)}</p></section>`;
const tide=t=>`<div class="tide${t.best?' best':''}"><b>${t.d}</b><p>Marée basse à <strong>${t.low[0]}</strong> et ${t.low[1]}, haute à ${t.high}. ${esc(t.note)}</p></div>`;
function drawAct(){
  const s=stop&&stopOf(stop), list=shown();
  return `${s?`<figure class="hero"><img src="photos/etape-${s.id}.webp" alt="" width="880" height="340"><figcaption>${credit('etape-'+s.id)}</figcaption></figure>`:''}<div class="head" style="--c:${s?s.color:'var(--orange)'}"><h2>${s?s.name:'Toutes les idées'}</h2>${s?`<p class="when">${s.days}</p>`:''}<p>${s?s.intro:'Touche une étape sur la carte pour voir ses activités.'}</p></div>
  <div class="filters" role="group" aria-label="Filtrer">${F.map(f=>`<button data-filter="${f[0]}" aria-pressed="${filter===f[0]}">${f[1]}</button>`).join('')}</div>
  ${list.length?`<ul class="acts">${list.map((a,i)=>{const on=a.id===open,st=stopOf(a.s);return `<li id="a-${a.id}" class="${on?'on':''}" style="--c:${st.color}"><div class="row"><button class="open" data-act="${a.id}" aria-expanded="${on}"><span class="th"><img src="photos/${a.id}-s.webp" alt="" width="76" height="76" loading="lazy">${stop?`<span class="num">${i+1}</span>`:''}</span><span><b>${esc(a.n)}</b><small>${stop?'':st.name+', '}${a.free&&a.price==='Gratuit'?'<span class="free">gratuit</span>':esc(stop?a.price:a.price.toLowerCase().replace(' us',' US'))}, ${esc(a.time.toLowerCase())}</small></span></button><button class="star" data-fav="${a.id}" aria-pressed="${favs.has(a.id)}" aria-label="Favori : ${esc(a.n)}">${star}</button></div>${on?`<div class="more">${photo(a.id,a.n)}<p>${esc(a.d)}</p><p class="tip">${esc(a.tip)}</p>${a.say?`<p class="say"><b>Avis de voyageurs</b>${esc(a.say)} <a href="${esc(a.src)}" target="_blank" rel="noopener">Lire la discussion</a></p>`:''}<a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.q)}">Ouvrir dans Google Maps</a></div>`:''}</li>`}).join('')}</ul>`
  :`<p class="empty">${filter==='favoris'?'Aucun favori ici. Touche une étoile pour garder une activité.':'Aucune activité de ce type ici. Essaie un autre filtre.'}</p>`}${stop?extras(stop):''}`;
}
const chips=d=>d.a?`<div class="chips">${d.a.map(i=>`<button data-go="${i}">${esc(ACTS.find(a=>a.id===i).n)}</button>`).join('')}</div>`:'';
function drawToday(){
  if(today<1){const n=1-today;return `<p class="count">${n===1?'Départ demain':`Départ dans ${n} jours`}</p>`}
  if(!during) return '';
  const d=DAYS[today-1],n=DAYS[today],t=TIDES.find(x=>x.j===today),c=d.s?stopOf(d.s).color:'#17233F';
  return `<section class="today" style="--c:${c}"><p class="when">Aujourd'hui, ${d.w} ${dateOf(d.j)}</p><h2>${esc(d.t)}</h2>${d.go?`<p>Trajet : ${d.go.toLowerCase()}</p>`:''}<ul>${d.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${chips(d)}${t?tide(t):''}${d.s?`<details><summary>Où manger</summary>${places(EAT[d.s])}</details><details><summary>Faire la fête</summary>${places(PARTY[d.s])}<p class="tip">${esc(PARTY.warn)}</p></details><details><summary>S'il pleut</summary>${places(RAIN[d.s])}<p class="tip">${esc(RAIN.warn)}</p></details>`:''}${n?`<p class="next">Demain : ${esc(n.t)}</p>`:''}</section>`;
}
function drawDays(){return `${drawToday()}<div class="head"><h2>Programme</h2><p>Du 24 janvier au 7 février. Dates sûres jusqu'au 30 janvier. Ensuite, le partage entre Manuel Antonio et Uvita reste à confirmer.</p></div><ol class="days">${DAYS.map(d=>{const s=d.s&&stopOf(d.s);return `<li class="${d.j===today?'now':''}" style="--c:${s?s.color:'#17233F'}"><span class="dnum" aria-hidden="true">${d.j}</span><div><h3>${esc(d.t)}</h3><span class="w">${d.w[0].toUpperCase()+d.w.slice(1)} ${dateOf(d.j)}${d.go?'. Trajet : '+d.go.toLowerCase():''}</span><p>${d.p.map(esc).join(' ')}</p>${chips(d)}</div></li>`}).join('')}</ol>`}
const usd=n=>Math.round(n).toLocaleString('fr-CA')+'\u00a0$\u00a0US', cad=n=>Math.round(n*bud.rate).toLocaleString('fr-CA')+'\u00a0$\u00a0CA';
const has=k=>bud.on.includes(k);
function sums(){const r=BUDGET.rides.filter(x=>has(x[0])).reduce((t,x)=>t+x[2],0),a=ACTS.filter(x=>x.usd&&has(x.id)).reduce((t,x)=>t+x.usd,0),h=bud.night*BUDGET.nights,f=bud.food*BUDGET.days;return{r,a,h,f,t:r+a+h+f}}
function totals(){const s=sums();$('#tot').innerHTML=`<b>${cad(s.t)}</b><span>${usd(s.t)} par personne, hors avion</span>`;
  $('#parts').innerHTML=[['Hostels',s.h],['Navettes',s.r],['Activités',s.a],['Repas',s.f]].map(x=>`<li><span>${x[0]}</span><i style="width:${s.t?x[1]/s.t*100:0}%"></i><b>${cad(x[1])}</b></li>`).join('')}
const line=(k,n,v)=>`<li><label><input type="checkbox" data-bud="${k}" ${has(k)?'checked':''}><span>${esc(n)}</span><b>${usd(v)}</b></label></li>`;
const num=(k,n,v,st)=>`<label class="num-in"><span>${n}</span><input type="number" inputmode="decimal" min="0" step="${st}" value="${v}" data-num="${k}"></label>`;
function drawBudget(){return `<div class="total" id="tot" role="status"></div><div class="info"><ul class="parts" id="parts"></ul><p>Coche ce que tu comptes faire. Tes choix restent sur ton téléphone.</p>
  <h3>Hostels et repas</h3>${num('night',`Hostel par nuit, en $ US (${BUDGET.nights} nuits)`,bud.night,1)}${num('food',`Repas par jour, en $ US (${BUDGET.days} jours)`,bud.food,1)}
  <h3>Navettes</h3><ul class="ck bl">${BUDGET.rides.map(x=>line(x[0],x[1],x[2])).join('')}</ul>
  ${STOPS.map(s=>`<h3 style="color:${s.color}">${s.name}</h3><ul class="ck bl">${ACTS.filter(x=>x.s===s.id&&x.usd).map(x=>line(x.id,x.n,x.usd)).join('')}</ul>`).join('')}
  <h3>Taux de change</h3>${num('rate','1 $ US en $ CA',bud.rate,.01)}<button class="reset" data-reset>Remettre les valeurs de départ</button>
  <p class="note">Prix moyens relevés fin décembre. Le prix des hostels est estimé à partir des acomptes, et celui des repas est une hypothèse à ajuster. Taxis, souvenirs, sorties et pourboires ne sont pas compris.</p></div>`}
let offMsg='Préparation du mode hors ligne…';
function drawInfo(){return `<div class="head"><h2>Pratique</h2></div><div class="info"><p class="off" id="off">${offMsg}</p><h3>Marées pour la Queue de baleine</h3>${TIDES.map(tide).join('')}<p class="note">Prédictions de la NOAA pour Bahía Uvita. Compte environ 2 h avant et après la marée basse, et confirme l'heure à l'entrée du parc.</p>${INFO.map(b=>`<h3>${esc(b.t)}</h3><ul class="${b.check?'ck':''}">${b.l.map(x=>b.check?`<li><label><input type="checkbox" data-bag="${esc(x)}" ${bag.has(x)?'checked':''}><span>${esc(x)}</span></label></li>`:`<li>${esc(x)}</li>`).join('')}</ul>${b.a?`<a class="link" target="_blank" rel="noopener" href="${b.a[1]}">${b.a[0]}</a>`:''}`).join('')}<p class="note">Prix et durées indicatifs, à vérifier avant de partir. Les avis résument un petit nombre de discussions Reddit, YouTube et TikTok lues fin décembre 2026. Photos de Wikimedia Commons, recadrées ; auteur et licence sous chaque photo. Tes favoris et ta liste restent sur ton appareil.</p></div>`}
function draw(){
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  $('#bar').hidden=view!=='act';
  $('#stops').innerHTML=STOPS.map(s=>`<button data-stop="${s.id}" style="--c:${s.color}" aria-pressed="${stop===s.id}">${s.name}</button>`).join('');
  $('#content').innerHTML=view==='act'?drawAct():view==='days'?drawDays():view==='bud'?drawBudget():drawInfo();
  if(view==='bud') totals();
  pins();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if('reset' in d){bud={on:BUDGET.on.slice(),night:BUDGET.night,food:BUDGET.food,rate:BUDGET.rate};saveBud();draw();return}
  if(d.view){view=d.view;open=null;if(view!=='act'&&stop){stop=null;frame()}draw();$('#panel').scrollTop=0}
  else if(d.stop){const left=$('#stops').scrollLeft;pick(stop===d.stop?null:d.stop);$('#stops').scrollLeft=left;const n=$(`[data-stop="${d.stop}"]`);n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',inline:'center'})}
  else if(d.filter){filter=d.filter;open=null;draw();$(`[data-filter="${d.filter}"]`).focus({preventScroll:true})}
  else if(d.act) toggle(d.act);
  else if(d.fav){favs.has(d.fav)?favs.delete(d.fav):favs.add(d.fav);store.set('cr-favs',favs);draw();const n=$(`[data-fav="${d.fav}"]`);n&&n.focus({preventScroll:true})}
  else if(d.go){view='act';filter='tout';map.stop();pick(ACTS.find(a=>a.id===d.go).s);map.stop();toggle(d.go,true,true)}
});
document.addEventListener('input',e=>{const k=e.target.dataset.num;if(!k)return;const v=parseFloat(e.target.value);bud[k]=v>=0?v:0;saveBud();totals()});
document.addEventListener('change',e=>{const u=e.target.dataset.bud;if(u){bud.on=e.target.checked?[...bud.on,u]:bud.on.filter(x=>x!==u);saveBud();totals();return}
  const k=e.target.dataset.bag;if(k){e.target.checked?bag.add(k):bag.delete(k);store.set('cr-bag',bag)}});
map.fitBounds(all,{paddingTopLeft:[innerWidth<860?52:80,30],paddingBottomRight:[innerWidth<860?60:110,innerWidth<860?26:60]});
draw();

// Hors ligne
function off(m){offMsg=m;const p=$('#off');if(p)p.textContent=m}
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>off('Prêt pour le hors ligne : programme, activités, budget et photos s\'ouvrent sans réseau. Seules les zones de carte déjà regardées s\'affichent.')).catch(()=>off('Le mode hors ligne n\'a pas pu s\'installer. Recharge la page avec du réseau.'));
}else off('Ce navigateur ne permet pas le mode hors ligne.');
})();
