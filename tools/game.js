/* ---------- 🎮 খেলা: হালকা শেখার খেলা (কোনো গ্রাফিক্স কার্ড লাগে না, শুধু বোতাম আর লেখা) ---------- */
const G_LEVELS=[[0,'🌱 নবিশ'],[100,'📘 শিক্ষার্থী'],[300,'🧭 অভিযাত্রী'],[600,'🎓 জ্ঞানী'],[1000,'🏅 পণ্ডিত'],[1600,'👑 গুরু']];
let G=null,gTimer=null,gSound=store.get('gsound',true);
const gLevel=xp=>{let l=G_LEVELS[0],n=null;for(let i=0;i<G_LEVELS.length;i++){if(xp>=G_LEVELS[i][0]){l=G_LEVELS[i];n=G_LEVELS[i+1]||null}}return {name:l[1],from:l[0],next:n}};
function gBeep(ok){if(!gSound)return;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;gBeep.ac=gBeep.ac||new A();const ac=gBeep.ac,o=ac.createOscillator(),g=ac.createGain();
  o.frequency.value=ok?880:220;o.type=ok?'sine':'square';g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+(ok?.15:.3));o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.3)}catch(e){}
  if(!ok&&navigator.vibrate)try{navigator.vibrate(80)}catch(e){}}
function gTouchDay(){const today=new Date().toISOString().slice(0,10),last=store.get('gday','');if(last===today)return;
  const y=new Date(Date.now()-864e5).toISOString().slice(0,10);store.set('gstreak',last===y?store.get('gstreak',0)+1:1);store.set('gday',today)}
function gAddXP(n){store.set('xp',store.get('xp',0)+n)}
function gWrongList(){return store.get('gwrong',[])}
function gMarkWrong(q,ok){let w=gWrongList();if(ok)w=w.filter(x=>x!==q);else if(w.indexOf(q)<0)w.push(q);store.set('gwrong',w.slice(-60))}
/* the pool of quick questions from this chapter */
function gPool(){const P=[];
  (D.mcq||[]).forEach(x=>P.push({q:x.q,o:x.o,a:x.a,e:x.e}));
  (D.fill||[]).forEach(x=>P.push({q:x.q,o:x.o,a:x.a,e:x.e}));
  (D.tf||[]).forEach(x=>P.push({q:x.q,o:['সত্য','মিথ্যা'],a:x.a?0:1,e:x.e,tf:1}));
  return P.filter(x=>x.o&&x.o.length>=2&&x.a>=0&&x.a<x.o.length)}
function gNumPool(){const isNum=v=>/[0-9০-৯]/.test(v);return (D.nums||[]).filter(r=>isNum(r[1])&&String(r[1]).length<=40)}
function gPairs(){const P=[];
  (D.cards||[]).forEach(c=>{const d=String(c.def||'').replace(/\s+/g,' ').trim();if(c.n&&d&&d.length<=70)P.push([c.n,d])});
  (D.cards||[]).forEach(c=>{const d=String(c.def||'').split(/[।.;]/)[0].trim();if(c.n&&d&&d.length>70&&d.length<=90)P.push([c.n,d])});
  gNumPool().forEach(r=>P.push([r[0],r[1]]));
  (D.match||[]).forEach(m=>{if(m[0]&&m[1])P.push([m[0],m[1]])});
  const seen=new Set();return P.filter(p=>{const k=p[0];if(seen.has(k))return false;seen.add(k);return true})}

function renderGame(){
  gTouchDay();clearInterval(gTimer);G=null;
  const xp=store.get('xp',0),L=gLevel(xp),pct=L.next?Math.round((xp-L.from)/(L.next[0]-L.from)*100):100;
  const nQ=gPool().length,nP=gPairs().length,nN=gNumPool().length,nW=gWrongList().length;
  const best=k=>store.get('gbest_'+k,0);
  const card=(id,icon,t,d,ok,b)=>`<button class="gcard" data-g="${id}" ${ok?'':'disabled'}><span class="gi">${icon}</span><b>${t}</b><span class="note">${d}</span>${ok&&b?`<span class="gbest">সেরা: ${bn(b)}</span>`:''}${ok?'':'<span class="note">এই অধ্যায়ে এখনো উপকরণ নেই</span>'}</button>`;
  $('#gameBox').innerHTML=`<div class="ghud"><div><b>${L.name}</b> · ${bn(xp)} পয়েন্ট</div><div>🔥 ${bn(store.get('gstreak',1))} দিন টানা</div>
    <button class="chip" id="gSnd">${gSound?'🔊':'🔇'}</button></div>
    <div class="progress" title="পরের ধাপ"><i style="width:${pct}%"></i></div>
    <p class="note" style="margin:6px 0 12px">${L.next?`পরের ধাপ ${L.next[1]}: আরও ${bn(L.next[0]-xp)} পয়েন্ট`:'সবচেয়ে উঁচু ধাপে পৌঁছে গেছ!'}</p>
    <div class="ggrid">
      ${card('blitz','⚡','ঝড়ের প্রশ্ন','৬০ সেকেন্ড, ৩টে প্রাণ। টানা ঠিক হলে পয়েন্ট দ্বিগুণ-তিনগুণ!',nQ>=4,best('blitz'))}
      ${card('pairs','🃏','জোড়া মেলাও','উল্টানো কার্ড খুলে নাম আর তার মানে জোড়া লাগাও।',nP>=6,best('pairs'))}
      ${card('nums','🔢','সংখ্যা শিকার','কোন জিনিসের কোন সংখ্যা? ভুল হলে ছবি-গল্প দেখাবে।',nN>=4,best('nums'))}
      ${nW?card('fix','🧺','ভুলের ঝুড়ি',`আগে ভুল হওয়া ${bn(nW)}টা প্রশ্ন আবার। ঠিক হলে ঝুড়ি থেকে বেরিয়ে যাবে।`,true,0):''}
    </div>`;
}
function gStart(kind){
  clearInterval(gTimer);
  if(kind==='blitz'||kind==='fix'){
    let pool=gPool();const W=gWrongList();
    if(kind==='fix')pool=pool.filter(x=>W.indexOf(x.q)>=0);
    else{const wr=shuffle(pool.filter(x=>W.indexOf(x.q)>=0)).slice(0,6),rest=shuffle(pool.filter(x=>W.indexOf(x.q)<0));pool=shuffle(wr.concat(rest.slice(0,40)))}
    pool=pool.map(it=>{if(it.tf)return it;const idx=shuffle(it.o.map((_,k)=>k));return {...it,o:idx.map(k=>it.o[k]),a:idx.indexOf(it.a)}});
    G={kind,list:pool,i:0,score:0,right:0,lives:kind==='fix'?99:3,combo:0,t:kind==='fix'?0:60,missed:[],lock:false};
    if(kind==='blitz')gTimer=setInterval(()=>{G.t--;const el=$('#gT');if(el)el.textContent=bn(G.t);if(G.t<=0)gEnd()},1000);
    return gQ();
  }
  if(kind==='pairs'){
    const pairs=shuffle(gPairs()).slice(0,6),tiles=[];pairs.forEach((p,i)=>{tiles.push({i,t:p[0],a:1});tiles.push({i,t:p[1],a:0})});
    G={kind,pairs,tiles:shuffle(tiles),open:[],done:new Set(),moves:0,t0:Date.now(),lock:false};
    gTimer=setInterval(()=>{const el=$('#gT');if(el)el.textContent=bn(Math.floor((Date.now()-G.t0)/1000))},1000);
    return gPairsDraw();
  }
  if(kind==='nums'){
    const pool=shuffle(gNumPool()).slice(0,10);
    G={kind,list:pool,i:0,score:0,right:0,combo:0,missed:[],lock:false};return gNumQ();
  }
}
function gHud(){return `<div class="ghud"><button class="chip" id="gQuit">← খেলা</button>
  ${G.kind==='blitz'?`<span>⏱ <b id="gT">${bn(G.t)}</b></span><span>${'❤️'.repeat(Math.max(0,G.lives))}${'🤍'.repeat(Math.max(0,3-G.lives))}</span>`:''}
  ${G.kind==='fix'?`<span>🧺 বাকি ${bn(G.list.length-G.i)}</span>`:''}
  ${G.kind==='nums'?`<span>${bn(G.i+1)} / ${bn(G.list.length)}</span>`:''}
  <span>⭐ <b>${bn(G.score)}</b></span>${G.combo>=3?`<span class="gcombo">🔥×${G.combo>=6?'৩':'২'}</span>`:''}</div>`}
function gQ(){
  const it=G.list[G.i];if(!it)return gEnd();
  $('#gameBox').innerHTML=gHud()+`<div class="qtext">${esc(it.q)}</div><div class="opts ${it.tf?'gtf':''}">${it.o.map((o,k)=>`<button class="opt" data-ga="${k}"><span>${esc(o)}</span></button>`).join('')}</div><div id="gAfter"></div>`;
}
function gAnswer(k){
  if(G.lock)return;G.lock=true;
  const isNum=G.kind==='nums',it=G.list[G.i],ok=k===(isNum?it.a:it.a);
  document.querySelectorAll('#gameBox .opt').forEach((b,j)=>{b.disabled=true;if(j===it.a)b.classList.add('right')});
  const btn=document.querySelector(`#gameBox .opt[data-ga="${k}"]`);
  gBeep(ok);
  if(ok){G.combo++;G.right++;const mult=G.combo>=6?3:G.combo>=3?2:1;G.score+=10*mult}
  else{G.combo=0;if(btn)btn.classList.add('wrong');G.missed.push(it);if(G.kind==='blitz')G.lives--}
  if(!isNum)gMarkWrong(it.q,ok);
  let more='';
  if(isNum){const st=(D.numStories||[]).find(s=>s.k===it.k);more=st?`<div class="numstory">📖 <b>${esc(st.m)}</b><br>${esc(st.p)}</div>`:''}
  $('#gAfter').innerHTML=`<div class="explain"><b>${ok?'ঠিক! +'+bn(10*(G.combo>=6?3:G.combo>=3?2:1)):'উঁহু! সঠিক: '+esc(it.o[it.a])}</b>${!ok&&it.e?' '+esc(it.e):''}</div>${more}`;
  const wait=ok?(isNum&&more?1600:650):(isNum?3200:2200);
  setTimeout(()=>{if(!G)return;G.lock=false;G.i++;if(G.kind==='blitz'&&G.lives<=0)return gEnd();if(G.kind==='fix'&&!gWrongList().length&&G.i>=G.list.length)return gEnd();isNum?gNumQ():gQ()},wait);
}
function gNumQ(){
  const r=G.list[G.i];if(!r)return gEnd();
  if(!r.o){const unit=v=>{v=toLatin(String(v));const m=v.match(/(%|°|বর্গকিমি|ঘনকিমি|কিমি|মিটার|সেমি|মি|টি|ppm|kg|ডেসিবেল|জোড়া|মাস|লক্ষ|কোটি|হাজার|হেক্টর)/);if(m)return m[1];return /(^|\D)(1[6-9]|20)\d\d(\D|$)/.test(v)?'yr':''};
    const u=unit(r[1]),pool=gNumPool().filter(x=>x[1]!==r[1]),same=shuffle(pool.filter(x=>unit(x[1])===u)),diff=shuffle(pool.filter(x=>unit(x[1])!==u));
    const others=same.concat(diff).slice(0,3).map(x=>x[1]);const o=shuffle([r[1]].concat(others));G.list[G.i]={k:r[0],q:r[0]+' — কত?',o,a:o.indexOf(r[1])}}
  const it=G.list[G.i];
  $('#gameBox').innerHTML=gHud()+`<div class="qtext">🔢 ${esc(it.k)} — কত?</div><div class="opts">${it.o.map((o,k)=>`<button class="opt" data-ga="${k}"><span>${esc(o)}</span></button>`).join('')}</div><div id="gAfter"></div>`;
}
function gPairsDraw(){
  $('#gameBox').innerHTML=`<div class="ghud"><button class="chip" id="gQuit">← খেলা</button><span>⏱ <b id="gT">${bn(Math.floor((Date.now()-G.t0)/1000))}</b></span><span>চাল: ${bn(G.moves)}</span><span>জোড়া: ${bn(G.done.size)} / ${bn(G.pairs.length)}</span></div>
  <div class="pgrid">${G.tiles.map((t,j)=>{const up=G.open.indexOf(j)>=0||G.done.has(t.i);return `<button class="ptile ${up?'up':''} ${G.done.has(t.i)?'done':''} ${t.a?'name':''}" data-pt="${j}" ${G.done.has(t.i)?'disabled':''}>${up?esc(t.t):'❓'}</button>`}).join('')}</div>
  <div id="gAfter" class="note" style="margin-top:8px">একটা নাম আর তার ঠিক মানে খোলো। মিললে জোড়া থেকে যাবে।</div>`;
}
function gPairClick(j){
  if(G.lock||G.open.indexOf(j)>=0||G.done.has(G.tiles[j].i))return;
  G.open.push(j);gPairsDraw();
  if(G.open.length<2)return;
  G.moves++;const [a,b]=G.open.map(x=>G.tiles[x]);
  if(a.i===b.i&&a.a!==b.a){G.done.add(a.i);G.open=[];gBeep(true);gPairsDraw();const p=G.pairs[a.i];$('#gAfter').innerHTML=`✅ <b>${esc(p[0])}</b>: ${esc(p[1])}`;
    if(G.done.size===G.pairs.length)setTimeout(gEnd,900)}
  else{G.lock=true;gBeep(false);setTimeout(()=>{if(!G)return;G.open=[];G.lock=false;gPairsDraw()},1100)}
}
function gEnd(){
  clearInterval(gTimer);if(!G)return;
  let score=G.score||0,title='খেলা শেষ!',line='';
  if(G.kind==='pairs'){const sec=Math.floor((Date.now()-G.t0)/1000);score=Math.max(20,200-G.moves*5-sec);line=`${bn(G.moves)} চালে, ${bn(sec)} সেকেন্ডে সব জোড়া মিলেছে!`;title='দারুণ! 🃏'}
  else line=`${bn(G.right)}টা ঠিক${G.missed.length?`, ${bn(G.missed.length)}টা ভুল`:''}।`;
  const key='gbest_'+(G.kind==='fix'?'blitz':G.kind),best=store.get(key,0),rec=score>best&&G.kind!=='fix';
  if(rec)store.set(key,score);gAddXP(score);
  const stars=score>=150?'⭐⭐⭐':score>=70?'⭐⭐':'⭐';
  const miss=(G.missed||[]).slice(0,8).map(m=>`<li>${esc(m.q||m.k)} → <b>${esc(m.o[m.a])}</b></li>`).join('');
  const kind=G.kind;G=null;
  $('#gameBox').innerHTML=`<div class="gend"><div class="gi">${stars}</div><h3>${title}</h3><p>${line}</p><p style="font-size:22px"><b>+${bn(score)}</b> পয়েন্ট${rec?' · 🏆 নতুন রেকর্ড!':''}</p>
    ${miss?`<div class="panel" style="text-align:left"><b>এগুলো মনে রাখো:</b><ul>${miss}</ul></div>`:''}
    <div class="chiprow" style="justify-content:center;margin-top:12px"><button class="btn" data-g="${kind}">আবার খেলো</button><button class="chip" id="gQuit">সব খেলা</button></div></div>`;
}
$('#gameBox').addEventListener('click',e=>{
  const g=e.target.closest('[data-g]');if(g&&!g.disabled)return gStart(g.dataset.g);
  if(e.target.closest('#gQuit'))return renderGame();
  if(e.target.closest('#gSnd')){gSound=!gSound;store.set('gsound',gSound);return renderGame()}
  const a=e.target.closest('[data-ga]');if(a&&!a.disabled&&G)return gAnswer(+a.dataset.ga);
  const t=e.target.closest('[data-pt]');if(t&&G&&G.kind==='pairs')return gPairClick(+t.dataset.pt);
});
