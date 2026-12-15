/* ---------- 📍 মানচিত্র: chapter "📍 <layer>" mn items drawn on an India map (india-map.json, lazy) ---------- */
const PM={on:new Set([0]),lbl:true,quiz:false,z:1,loaded:false,q:null,score:[0,0],sel:null};
const PMC=['#D9480F','#2B8A3E','#1971C2','#AE3EC9','#E67700','#C2255C','#0B7285','#5F3DC4','#5C940D','#862E9C'];
const ST_BN={an:'আন্দামান ও নিকোবর',ap:'অন্ধ্রপ্রদেশ',ar:'অরুণাচলপ্রদেশ',as:'অসম',br:'বিহার',ch:'চণ্ডীগড়',ct:'ছত্তিশগড়',dn:'দাদরা ও নগর হাভেলি',dd:'দমন ও দিউ',dl:'দিল্লি',ga:'গোয়া',gj:'গুজরাট',hr:'হরিয়ানা',hp:'হিমাচলপ্রদেশ',jk:'জম্মু-কাশ্মীর ও লাদাখ',jh:'ঝাড়খণ্ড',ka:'কর্ণাটক',kl:'কেরল',ld:'লাক্ষাদ্বীপ',mp:'মধ্যপ্রদেশ',mh:'মহারাষ্ট্র',mn:'মণিপুর',ml:'মেঘালয়',mz:'মিজোরাম',nl:'নাগাল্যান্ড',or:'ওড়িশা',py:'পুদুচেরি',pb:'পাঞ্জাব',rj:'রাজস্থান',sk:'সিকিম',tn:'তামিলনাড়ু',tg:'তেলেঙ্গানা',tr:'ত্রিপুরা',up:'উত্তরপ্রদেশ',ut:'উত্তরাখণ্ড',wb:'পশ্চিমবঙ্গ'};
const pmX=lon=>21.1017*lon-1442.35;
const pmY=lat=>-20.956*Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))*180/Math.PI+836.64;
const pmLat=y=>(2*Math.atan(Math.exp((836.64-y)/20.956*Math.PI/180))-Math.PI/2)*180/Math.PI;
const pmLon=x=>(x+1442.35)/21.1017;
function pmKm(a,b,c,d){const r=Math.PI/180,h=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(h)))}
function renderPMap(){
  const L=D.places||[];
  $('#pmapTab').hidden=!L.length;if(!L.length)return;
  $('#pmLayers').innerHTML=L.map((l,i)=>`<button class="chip" data-l="${i}" aria-pressed="${PM.on.has(i)}"><span class="dot" style="background:${PMC[i%PMC.length]}"></span>${l.kind==='zone'?'🎨 ':l.kind==='route'?'〰️ ':''}${esc(l.t)}${l.pts.length?` <small>(${bn(l.pts.length)})</small>`:''}</button>`).join('');
  if(PM.loaded)pmDraw();
}
function pmLoad(){
  if(PM.loaded||PM.loading||!(D.places||[]).length)return;PM.loading=1;
  $('#pmSvg').innerHTML='<text x="306" y="340" text-anchor="middle" style="font-size:20px;fill:var(--muted)">মানচিত্র আসছে…</text>';
  fetch('india-map.json').then(r=>r.json()).then(m=>{PM.map=m;PM.loaded=true;pmDraw()}).catch(()=>{PM.loading=0;$('#pmSvg').innerHTML='<text x="306" y="340" text-anchor="middle" style="font-size:18px;fill:var(--bad)">মানচিত্র খোলা গেল না, ইন্টারনেট দেখে আবার এসো।</text>'});
}
function pmZoneOf(id){let z=null;(D.places||[]).forEach((l,i)=>{if(l.kind==='zone'&&PM.on.has(i))l.zones.forEach(o=>{if(o.ids.includes(id))z=[l,o]})});return z}
function pmDraw(){
  const L=D.places||[];
  let h='<g id="pmStates">'+Object.entries(PM.map).map(([id,d])=>{const z=pmZoneOf(id);return `<path class="st" data-s="${id}" d="${d}"${z?` style="fill:${z[1].c}"`:''}/>`}).join('')+'</g>';
  const leg=[];L.forEach((l,i)=>{if(l.kind==='zone'&&PM.on.has(i))l.zones.forEach(o=>leg.push(`<span><i style="background:${o.c}"></i>${esc(o.n)}</span>`))});
  if(!PM.quiz){
    const rts=[],pts=[],lbs=[];
    L.forEach((l,i)=>{if(!PM.on.has(i)||l.kind==='zone')return;const c=PMC[i%PMC.length];
      if(l.kind==='route')rts.push(`<polyline class="rt" stroke="${c}" points="${l.pts.map(p=>pmX(p.lon).toFixed(1)+','+pmY(p.lat).toFixed(1)).join(' ')}"/>`);
      l.pts.forEach((p,j)=>{const x=pmX(p.lon).toFixed(1),y=pmY(p.lat).toFixed(1),on=PM.sel&&PM.sel[0]===i&&PM.sel[1]===j;
        pts.push(`<circle class="pt${on?' on':''}" data-p="${i}:${j}" cx="${x}" cy="${y}" r="${on?10:(l.kind==='route'?5.5:7.5)}" fill="${c}"/>`);
        if(PM.lbl)lbs.push(`<text class="lb" x="${(+x+10).toFixed(1)}" y="${(+y+5).toFixed(1)}">${esc(p.n.replace(/\s*\(.*\)$/,''))}</text>`)})});
    h+=rts.join('')+pts.join('')+lbs.join('');
  } else if(PM.q&&PM.q.done){
    const q=PM.q,tx=pmX(q.p.lon),ty=pmY(q.p.lat);
    h+=`<line class="ln" x1="${q.x}" y1="${q.y}" x2="${tx}" y2="${ty}"/><circle class="tap" cx="${q.x}" cy="${q.y}" r="6"/><circle class="tg" cx="${tx}" cy="${ty}" r="12"/><circle cx="${tx}" cy="${ty}" r="5" fill="var(--ok)"/><text class="lb" x="${tx+14}" y="${ty+4}">${esc(q.p.n)}</text>`;
  }
  $('#pmSvg').innerHTML=h;
  const lg=$('#pmLegend');if(lg)lg.innerHTML=leg.join('');
  if(PM.selState)(document.querySelector(`#pmSvg .st[data-s="${PM.selState}"]`)||{classList:{add(){}}}).classList.add('on');
  $('#pmSvg').style.width=(PM.z*100)+'%';
}
function pmPick(){
  const L=D.places||[],act=[...PM.on].filter(i=>L[i]);if(!act.length){$('#pmQ').innerHTML='আগে উপরে অন্তত একটা স্তর বেছে নাও।';return}
  const all=[];act.forEach(i=>L[i].pts.forEach(p=>all.push([i,p])));if(!all.length){$('#pmQ').innerHTML='খেলার জন্য বিন্দুওয়ালা একটা স্তর (📍) বেছে নাও।';return}
  let k;do{k=all[Math.floor(Math.random()*all.length)]}while(all.length>1&&PM.q&&PM.q.p===k[1]);
  PM.q={l:k[0],p:k[1],done:false};
  $('#pmQ').innerHTML=`🎯 মানচিত্রে চাপো: <b>${esc(k[1].n)}</b> <small class="note">(${esc(L[k[0]].t)})</small><br><small class="note">ঠিক: ${bn(PM.score[0])} / ${bn(PM.score[1])}</small>`;
  pmDraw();
}
function pmTap(e){
  const svg=$('#pmSvg'),pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const m=svg.getScreenCTM();if(!m)return;const s=pt.matrixTransform(m.inverse());
  const q=PM.q;if(!q||q.done)return;
  const km=pmKm(pmLat(s.y),pmLon(s.x),q.p.lat,q.p.lon),ok=km<=150;q.done=true;q.x=s.x.toFixed(1);q.y=s.y.toFixed(1);PM.score[1]++;if(ok)PM.score[0]++;
  if(typeof gameSound==='function')try{gameSound(ok)}catch(_){}
  $('#pmQ').innerHTML=(ok?`✅ দারুণ! <b>${esc(q.p.n)}</b> ঠিক জায়গায় (মাত্র ${bn(km)} কিমি দূরে)।`:`❌ আসল জায়গা সবুজ গোল দাগে। তুমি ${bn(km)} কিমি দূরে চেপেছ।`)+
    `<br><small class="note">${esc(q.p.d)}</small><br><small class="note">ঠিক: ${bn(PM.score[0])} / ${bn(PM.score[1])}</small><div class="chiprow" style="margin-top:6px"><button class="chip" id="pmNext">পরেরটা ➜</button></div>`;
  pmDraw();
}
document.addEventListener('click',e=>{
  const c=e.target.closest('#pmLayers .chip');
  if(c){const i=+c.dataset.l;PM.on.has(i)?PM.on.delete(i):PM.on.add(i);c.setAttribute('aria-pressed',PM.on.has(i));PM.sel=null;if(PM.quiz)pmPick();else if(PM.loaded)pmDraw();return}
  if(e.target.closest('#pmLbl')){PM.lbl=!PM.lbl;e.target.closest('#pmLbl').setAttribute('aria-pressed',PM.lbl);if(PM.loaded)pmDraw();return}
  if(e.target.closest('#pmZin')||e.target.closest('#pmZout')){PM.z=Math.max(1,Math.min(4,PM.z*(e.target.closest('#pmZin')?1.5:1/1.5)));$('#pmSvg').style.width=(PM.z*100)+'%';return}
  if(e.target.closest('#pmQuizBtn')){PM.quiz=!PM.quiz;$('#pmQuizBtn').setAttribute('aria-pressed',PM.quiz);$('#pmQ').hidden=!PM.quiz;PM.sel=null;
    if(PM.quiz){$('#pmInfo').innerHTML='<span class="note">খেলা চলছে: নাম দেখে মানচিত্রে আন্দাজে চাপো। ১৫০ কিমির মধ্যে হলেই ঠিক।</span>';pmPick()}else{PM.q=null;pmDraw();$('#pmInfo').innerHTML='<span class="note">একটা বিন্দু বা রাজ্যে চাপো।</span>'}return}
  if(e.target.closest('#pmNext')){pmPick();return}
  if(!e.target.closest('#pmSvg'))return;
  if(PM.quiz){pmTap(e);return}
  const p=e.target.closest('.pt');
  if(p){const [i,j]=p.dataset.p.split(':').map(Number),l=D.places[i],q=l.pts[j];PM.sel=[i,j];PM.selState=null;pmDraw();
    $('#pmInfo').innerHTML=`<b><span class="lay" style="background:${PMC[i%PMC.length]}"></span>${esc(q.n)}</b> <small class="note">· ${esc(l.t)}</small><p style="margin:4px 0">${esc(q.d)}</p>`+
      botBtn('জায়গাটা বুঝিয়ে বলো',`[মানচিত্র] "${q.n}" (${l.t}): ${q.d}। ভারতের মানচিত্রে জায়গাটা কোথায় (কোন রাজ্য, কোন দিকে, কাছের কোন বড় শহর বা নদী), আর এই অধ্যায়ের সঙ্গে এর সম্পর্ক কী, সহজ করে বলো। শেষে মনে রাখার একটা ছোট কৌশল দাও।`);return}
  const st=e.target.closest('.st');
  if(st){PM.selState=st.dataset.s;PM.sel=null;pmDraw();const L=D.places||[],nm=ST_BN[st.dataset.s]||st.dataset.s;
    const z=pmZoneOf(st.dataset.s);$('#pmInfo').innerHTML=`<b>${esc(nm)}</b>`+(z?`<p style="margin:4px 0"><span class="lay" style="background:${z[1].c};border-radius:3px"></span>${esc(z[0].t)}: <b>${esc(z[1].n)}</b>${z[1].d?' · '+esc(z[1].d):''}</p>`+botBtn('কেন এমন, বুঝিয়ে বলো',`[মানচিত্র] ${nm} রাজ্যটি "${z[0].t}" মানচিত্রে "${z[1].n}" শ্রেণিতে পড়ে। কেন এমন হয়েছে (ভূপ্রকৃতি, জলবায়ু, মাটি, কৃষি, শিল্প ইত্যাদি কারণ) সহজ করে বুঝিয়ে বলো আর মনে রাখার একটা কৌশল দাও।`):`<p class="note" style="margin:4px 0">এই রাজ্যের তথ্য দেখতে উপরের স্তরগুলো চালু করো।</p>`)}
});
