/* ---------- 🔢 সংখ্যা-ছবি (ধ্বনি-সংকেত / Phonetic Peg): বাংলা ও English দুই পদ্ধতি ---------- */
const PEG={
 bn:{name:'বাংলা সংকেত',
  code:[['০','শ, ষ, স','শূন্য → শ'],['১','ক, খ, গ, ঘ','এক → ক (শেষের ধ্বনি)'],['২','দ, ধ, ড, ঢ','দুই → দ'],['৩','ত, থ','তিন → ত (বাংলা ৩ দেখতেও ত-এর মতো)'],
   ['৪','র, ড়, ঢ়','চার → র (শেষের ধ্বনি)'],['৫','প, ফ','পাঁচ → প'],['৬','চ, ছ, জ, ঝ, য','ছয় → ছ'],['৭','ব, ভ','সাত → "সাত ভাই চম্পা"-র ভ'],['৮','ট, ঠ','আট → ট (শেষের ধ্বনি)'],['৯','ন, ণ','নয় → ন']],
  free:'স্বরবর্ণ (অ আ ই উ এ ও…), <b>ম, ল, হ, য়</b>, ং, ঁ কোনো সংখ্যা নয়: এগুলো ইচ্ছেমতো বসিয়ে শব্দ বানাও। বানান নয়, <b>উচ্চারণ</b> দেখো: যুক্তবর্ণে একই ধ্বনি দুবার (যেমন ক্ক) হলে একবার গোনো; য-ফলা আর ব-ফলা গোনো না।',
  one:['হাঁস','কই মাছ','দই','তেল','হার','ফুল','চা','বই','টিয়া','নাও (নৌকা)'],
  two:('শশা,শাক,সাধু,সুতো,শাড়ি,সাপ,সুজি,শাবল,শাটল কক,সোনা,'+
   'কাশ (ফুল),কাক,কাদা,খাতা,গরু,কাপ,কাঁচ,গাভী,কাঠ,কান,'+
   'দোসা,ঢাক,দাদু,দাঁত,দড়ি,ধূপ,ডিজে,দাবা,ডাঁটা,ডানা,'+
   'তাস,তাক,তাল-দই,তেঁতুল,তোড়া,তোপ,তাজ (মুকুট),তবলা,তালাটি,থানা,'+
   'রস,রাখি,রোদ,রথ,রাঢ় বাংলা,রুপো,রাজা,রবি (সূর্য),রুটি,রানী,'+
   'পাশা,পাখি,পদ্ম,পাতা,পরী,পেঁপে,পেঁচা,পাভ রুটি,পটল,পান,'+
   'চশমা,চাকা,জাদু,ছাতা,চোর,চপ,জজ,জবা,চটি,চিনি,'+
   'বাস,বক,বাদাম,বাতি,বর,ভাপা পিঠে,বাজ (পাখি),বাবা,বাটি,বন,'+
   'টস,টাকা,টেডি বিয়ার,টুথ (দাঁত),টায়ার,টুপি,টাচ ফোন,টেবিল,টোটো,টিন,'+
   'নাসা রকেট,নখ,নদী,নাতি,নাড়ু,নেপাল,নাচ,নাভি,নাটাই,নুন').split(','),
  ex:'যেমন ৪৬ = র + জ = <b>রাজা</b>, ৫১ = প + খ = <b>পাখি</b>। তাই ৪৬৫১ = "রাজার মাথায় পাখি"।'},
 en:{name:'English codes',
  code:[['0','s, z','zero শুরু z দিয়ে, sun শুরু s দিয়ে'],['1','t, d (th)','t আর d-তে একটা খাড়া দাগ, যেমন 1'],['2','n','n-এ দুটো খাড়া দাগ'],['3','m','m-এ তিনটে খাড়া দাগ; m কাত করলে 3'],
   ['4','r','four শেষ হয় r দিয়ে'],['5','l','রোমান L = 50'],['6','j, ch, sh, নরম g','J উল্টালে 6-এর মতো'],['7','k, শক্ত g, শক্ত c','দুটো 7 উল্টো করে জুড়লে K'],['8','f, v (ph)','টানা হাতের f দেখতে 8'],['9','p, b','p হল 9-এর আয়নার ছবি']],
  free:'Vowels (a e i o u) এবং w, h, y কোনো সংখ্যা নয়। বানান নয়, উচ্চারণ দেখো: দুটো একই অক্ষর পাশাপাশি (ll, tt) একবার গোনো; c আর g, e/i/y-এর আগে নরম (c = s = 0, g = j = 6); ck = k; sh, ch = 6; ph = f।',
  one:['zoo','tea','hen','home','hair','owl','shoe','cow','ivy','bee'],
  two:('sauce,seat,sun,sumo,sari,sail,sushi,sock,sofa,soap,'+
   'dosa,dad,tin,dome,tyre,doll,dish,duck,toffee,tap,'+
   'nose,net,onion,neem,Nehru,nail,nacho,neck,navy,nib,'+
   'mouse,mat,moon,mummy,mare,mail,match,mug,movie,map,'+
   'rose,rat,rain,ram,roar,rail,raja,rock,roof,rope,'+
   'lassi,lid,lion,lime,lorry,lily,lychee,lake,leaf,lip,'+
   'juice,jet,chain,jam,jar,jelly,judge,cheek,chef,jeep,'+
   'goose,kite,coin,game,car,coal,cage,cake,coffee,cap,'+
   'vase,foot,fan,foam,fire,file,fish,fig,FIFA,vibe,'+
   'bus,bat,bun,beam,bear,bell,bush,bike,puff,baby').split(','),
  ex:'যেমন 46 = r + j = <b>raja</b>, 52 = l + n = <b>lion</b>। তাই 4652 = "raja rides a lion"।'}};
const MONTH_PIC=['প্রজাতন্ত্র দিবসের কুচকাওয়াজ','২১ ফেব্রুয়ারির শহিদ মিনার','দোলের রং','পয়লা বৈশাখের হালখাতা','রবীন্দ্রজয়ন্তী','গরমের ছুটি','রথযাত্রা','স্বাধীনতার পতাকা','শিক্ষক দিবস','দুর্গাপুজো','শিশু দিবস','বড়দিনের কেক'];
let pegMode='bn';try{pegMode=localStorage.getItem('sb_pegmode')||'bn'}catch(e){}
const BN_MAP={};const setm=(s,d)=>s.split('').forEach(c=>BN_MAP[c]=d);
setm('শষস',0);setm('কখগঘ',1);setm('দধডঢ',2);setm('তথৎ',3);BN_MAP['র']=4;setm('পফ',5);setm('চছজঝয',6);setm('বভ',7);setm('টঠ',8);setm('নণ',9);
const toLatin=s=>String(s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const toMode=s=>pegMode==='bn'?String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):toLatin(s);
function bnWordToNum(w){w=String(w).normalize('NFD');let out='',last=null;
  for(let i=0;i<w.length;i++){const c=w[i],nx=w[i+1],pv=w[i-1];
    if(c==='য'&&pv==='্'){continue}                       /* য-ফলা */
    if(c==='ব'&&pv==='্'&&w[i-2]!=='ম'){continue}         /* ব-ফলা (ম্ব ছাড়া) */
    if(c==='য'&&nx==='়'){last=null;i++;continue}     /* য় */
    if((c==='ড'||c==='ঢ')&&nx==='়'){if(!(last===4&&pv==='্'))out+='4';last=4;i++;continue}
    const d=BN_MAP[c];
    if(d===undefined){if(!/[্‌‍ঁংঃ়]/.test(c))last=null;continue}
    if(last===d&&pv==='্'){continue}                       /* ক্ক, ত্ত = একবার */
    out+=d;last=d}
  return out}
function enWordToNum(w){w=String(w).toLowerCase().replace(/[^a-z]/g,'');let out='',last='';
  const push=(d,key)=>{if(key!==last)out+=d;last=key};
  for(let i=0;i<w.length;i++){const c=w[i],n=w[i+1]||'',r3=w.slice(i,i+3),r2=w.slice(i,i+2);
    if(r3==='tch'||r3==='dge'){push('6','j');i+=2;continue}
    if(r2==='sh'||r2==='ch'){push('6','j');i++;continue}
    if(r2==='ck'){push('7','k');i++;continue}
    if(r2==='ph'){push('8','f');i++;continue}
    if(r2==='th'){push('1','t');i++;continue}
    if(r2==='gh'){last='';i++;continue}
    if(c==='c'){/[eiy]/.test(n)?push('0','s'):push('7','k');continue}
    if(c==='g'){/[eiy]/.test(n)?push('6','j'):push('7','k');continue}
    if(c==='x'){push('70','x');continue}
    const m={s:'0',z:'0',t:'1',d:'1',n:'2',m:'3',r:'4',l:'5',j:'6',k:'7',q:'7',f:'8',v:'8',p:'9',b:'9'}[c];
    if(m===undefined){last='';continue}
    push(m,c)}
  return out}
const wordToNum=w=>/[ঀ-৿]/.test(w)?bnWordToNum(w):enWordToNum(w);
function numToPegs(n){const P=PEG[pegMode];n=toLatin(n).replace(/\D/g,'');const parts=[];let i=0;
  while(i+1<n.length){parts.push([n.slice(i,i+2),P.two[+n.slice(i,i+2)]]);i+=2}
  if(i<n.length)parts.push([n[i],P.one[+n[i]]]);return parts}
function numsIn(text){return (toLatin(text).match(/\d+(?:[.,]\d+)*/g)||[]).map(x=>x.replace(/,/g,''))}
function pegLine(num){const ints=String(num).split('.');const f=p=>p.map(x=>`<b>${toMode(x[0])}</b> = ${esc(x[1])}`).join(' + ');
  let s=f(numToPegs(ints[0]));if(ints[1])s+=` · দশমিকের পরে ${f(numToPegs(ints[1]))}`;return s}
function pegWords(num){const ints=String(num).split('.');return [...numToPegs(ints[0]),...(ints[1]?numToPegs(ints[1]):[])].map(x=>x[1]).join(' → ')}
let numQ=null,numScore=[0,0];
function renderNum(){const P=PEG[pegMode];
  $('#pegMode').innerHTML=Object.keys(PEG).map(k=>`<button class="chip" data-pm="${k}" aria-pressed="${k===pegMode}">${PEG[k].name}</button>`).join('');
  $('#pegEx').innerHTML=P.ex;$('#pegFree').innerHTML=P.free;
  const rows=(D.nums||[]).map(r=>({k:r[0],v:r[1],ns:numsIn(r[1])})).filter(r=>r.ns.length);
  const ST={};(D.numStories||[]).forEach(x=>{ST[x.k]=x});
  $('#numChap').innerHTML=rows.length?rows.slice(0,80).map(r=>{const st=ST[r.k];
    const story=st?`<div class="numstory">📖 <span class="pg">${esc(st.m)}</span><br>${esc(st.p)}${pegMode==='en'?' <span class="note">(বাংলা সংকেতে)</span>':''}</div>`:'';
    const auto=(!st||pegMode==='en')?r.ns.slice(0,3).map(n=>`<div class="numpeg">🔢 ${pegLine(n)}</div>`).join(''):'';
    const ask=st?`[সংখ্যা-ছবি] "${r.k}: ${r.v}"। বাংলা ধ্বনি-সংকেতে: ${st.m}। আমার বইয়ের গল্প: "${st.p}"। এই গল্পটা চোখে দেখার মতো আরও জীবন্ত করে বলো (২-৩ লাইন), তারপর আমাকে জিজ্ঞেস করো সংখ্যাটা কত, আর উল্টো দিক থেকেও।`
      :`[সংখ্যা-ছবি] "${r.k}: ${r.v}" মনে রাখতে ধ্বনি-সংকেতের (${P.name}) ছবি-শব্দ: ${r.ns.slice(0,3).map(n=>n+' = '+pegWords(n)).join('; ')}। "${r.k}"-এর সঙ্গে এই ছবিগুলো জুড়ে একটা খুব মজার, বড়-বড়, নড়াচড়া করা ছবি-গল্প (চেইন পদ্ধতি) বানাও, ৩-৪ লাইনে, বাংলায়। শেষে আমাকে উল্টো দিক থেকে জিজ্ঞেস করো।`;
    return `<div class="numrow"><div class="numk">${esc(r.k)}: <span class="numv">${esc(r.v)}</span></div>${story}${auto}
    <button class="askbot mini" data-ask="${esc(ask)}" data-marks="0">🤖 ${st?'গল্পটা আরও জমাও':'ছবি-গল্প বানাও'}</button></div>`}).join('')
    :'<p class="note">এই অধ্যায়ে আলাদা সংখ্যার তালিকা নেই। উপরের যন্ত্রে নিজের সংখ্যা লিখে দেখো।</p>';
  $('#pegCode').innerHTML=P.code.map(r=>`<tr><td class="pd">${r[0]}</td><td><b>${r[1]}</b></td><td class="note">${r[2]}</td></tr>`).join('');
  $('#pegGrid').innerHTML=P.two.map((w,i)=>`<div class="pegc"><b>${toMode(String(i).padStart(2,'0'))}</b><span>${esc(w)}</span></div>`).join('')+
    P.one.map((w,i)=>`<div class="pegc one"><b>${toMode(i)}</b><span>${esc(w)}</span></div>`).join('');
  $('#pegMonth').innerHTML=MONTH_PIC.map((w,i)=>`<div class="pegc"><b>${['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'][i]}</b><span>${esc(w)}</span></div>`).join('');
  convNum();newNumQ()}
function convNum(){const v=($('#numIn').value||'').trim();if(!v){$('#numOut').innerHTML='';return}
  if(/[ক-হa-zA-Z]/.test(v)&&!/\d|[০-৯]/.test(v)){const d=wordToNum(v);const en=/[a-zA-Z]/.test(v);
    $('#numOut').innerHTML=d?`"${esc(v)}" = <b class="big">${en?d:bn(d)}</b> <span class="note">(${en?'English':'বাংলা'} সংকেতে)</span>`:'এই শব্দে সংকেতের কোনো ব্যঞ্জন নেই।';return}
  const ns=numsIn(v);if(!ns.length){$('#numOut').innerHTML='একটা সংখ্যা বা একটা শব্দ লেখো।';return}
  $('#numOut').innerHTML=ns.slice(0,4).map(n=>`<div class="numpeg">🔢 ${pegLine(n)}</div>`).join('')+
   `<p class="note">এবার ছবিগুলো একটার পর একটা জুড়ে একটা মজার গল্প বানাও (চেইন পদ্ধতি)। যার সংখ্যা, তাকেও গল্পে রাখো।</p>`+
   botBtn('এই সংখ্যার ছবি-গল্প বানাও',`[সংখ্যা-ছবি] "${v}" মনে রাখতে ধ্বনি-সংকেতের (${PEG[pegMode].name}) ছবি-শব্দ: ${ns.slice(0,4).map(n=>n+' = '+pegWords(n)).join('; ')}। এগুলো জুড়ে একটা বড়-বড়, নড়াচড়া করা, মজার ছবি-গল্প বানাও (৩-৪ লাইন, বাংলায়)।`)}
function newNumQ(){const P=PEG[pegMode],rev=Math.random()<.5,n=Math.floor(Math.random()*100),ans=P.two[n];
  const pick=new Set([n]);while(pick.size<4)pick.add(Math.floor(Math.random()*100));const opts=[...pick].sort(()=>Math.random()-.5);
  numQ={n,ans,rev};
  $('#numQuiz').innerHTML=`<p class="lead" style="margin:0 0 8px">${rev?`"<b>${esc(ans)}</b>" কোন সংখ্যা?`:`<b class="big">${toMode(String(n).padStart(2,'0'))}</b>-এর ছবি-শব্দ কোনটা?`}</p>
   <div class="chiprow">${opts.map(x=>`<button class="chip" data-qa="${x}">${rev?toMode(String(x).padStart(2,'0')):esc(P.two[x])}</button>`).join('')}</div>
   <div id="numFb" class="note" style="margin-top:8px">ঠিক: ${bn(numScore[0])} / ${bn(numScore[1])}</div>`}
document.addEventListener('change',e=>{if(e.target.id==='numHide')$('#numChap').classList.toggle('hidenums',e.target.checked)});
document.addEventListener('click',e=>{const hv=e.target.closest('.hidenums .numv,.hidenums .pg,.hidenums .numpeg');if(hv){hv.classList.toggle('shown');return}
  const m=e.target.closest('[data-pm]');if(m){pegMode=m.dataset.pm;try{localStorage.setItem('sb_pegmode',pegMode)}catch(_){}renderNum();return}
  const b=e.target.closest('#numQuiz [data-qa]');if(!b||!numQ)return;
  const ok=+b.dataset.qa===numQ.n;numScore[1]++;if(ok)numScore[0]++;
  $('#numFb').innerHTML=(ok?'✅ ঠিক! ':'❌ ')+`${toMode(String(numQ.n).padStart(2,'0'))} = ${esc(numQ.ans)} · ঠিক: ${bn(numScore[0])} / ${bn(numScore[1])}`;
  setTimeout(newNumQ,ok?900:2200)});
