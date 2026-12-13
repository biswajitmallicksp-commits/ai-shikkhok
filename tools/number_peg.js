/* ---------- 🔢 সংখ্যা-ছবি (ধ্বনি-সংকেত / Phonetic Peg) ---------- */
const PEG_CODE=[['০','স, শ, ষ','"শূন্য" শুরু হয় শ দিয়ে; ইংরেজিতে s/z (sun, zero)'],
 ['১','ত, থ, দ, ধ, ট, ঠ, ড, ঢ','এক টানে লেখা দণ্ড; ইংরেজি t/d-তে একটা খাড়া দাগ'],
 ['২','ন, ণ','"দুই নয়ন"; ইংরেজি n-এ দুটো খাড়া দাগ'],
 ['৩','ম','ইংরেজি m-এ তিনটে খাড়া দাগ; m কাত করলে ৩'],
 ['৪','র, ড়, ঢ়','"চার" শেষ হয় র দিয়ে'],
 ['৫','ল','রোমান L মানে ৫০; পাঁচ আঙুলে লাঠি'],
 ['৬','চ, ছ, জ, ঝ, য','"ছয়" শুরু হয় ছ দিয়ে; ইংরেজি j উল্টালে ৬'],
 ['৭','ক, খ, গ, ঘ','দুটো ৭ উল্টো করে জুড়লে K; "সাত কাক"'],
 ['৮','ফ, ভ','টানা হাতের f দেখতে ৮-এর মতো'],
 ['৯','প, ব','p হল ৯-এর আয়নার ছবি']];
const PEG1=['হাঁস','দই','নাও (নৌকা)','মই','হার','লাউ','চা','কই মাছ','ভাই','বই'];
const PEG2=('শশা,সুতো,সোনা,শিম,শাড়ি,শিয়াল,সুজি,শাঁখ,সোফা,সাপ,'+
 'দোসা,দাদু,ডানা,ডিম,তীর,তাল,তাজ (মুকুট),ঢাক,টফি,ডাব,'+
 'নাসা রকেট,নদী,নুন,নিম,নাড়ু,নল,নাচ,নৌকা,নাভি,নিব (কলমের),'+
 'মশা,মাঠ,মণি,মামা,মুড়ি,মালা,মাছ,মগ,মুভি,ম্যাপ,'+
 'রস,রথ,রানী,রুম,রাঢ়,রেল,রাজা,রাখি,রুফ (ছাদ),রবি (সূর্য),'+
 'লস্যি,লাঠি,লাইন,লামা,লরি,লিলি,লিচু,লঙ্কা,লাভা,লেবু,'+
 'জুস,ছাতা,চিনি,জাম,চোর,জাল,জজ,চাকা,জিভ,জবা,'+
 'কাশফুলের কাশ,খাতা,কান,খাম,গরু,কলা,কাঁচ,কাক,কফি,কাপ,'+
 'ভিসা,ফিতা,ফোন,ফোম,ফড়িং,ফুল,ভাজা,ভেক (ব্যাঙ),ফুফু,ভাপা পিঠে,'+
 'বাস,পাতা,বন,পাম গাছ,পরী,বল,পেঁচা,বক,পাভ রুটি,বাবা').split(',');
const MONTH_PIC=['প্রজাতন্ত্র দিবসের কুচকাওয়াজ','২১ ফেব্রুয়ারির শহিদ মিনার','দোলের রং','পয়লা বৈশাখের হালখাতা','রবীন্দ্রজয়ন্তী','গরমের ছুটি','রথযাত্রা','স্বাধীনতার পতাকা','শিক্ষক দিবস','দুর্গাপুজো','শিশু দিবস','বড়দিনের কেক'];
const PEG_MAP={};'সশষ'.split('').forEach(c=>PEG_MAP[c]=0);'তথদধটঠডঢৎ'.split('').forEach(c=>PEG_MAP[c]=1);'নণ'.split('').forEach(c=>PEG_MAP[c]=2);PEG_MAP['ম']=3;
PEG_MAP['র']=4;PEG_MAP['ল']=5;'চছজঝয'.split('').forEach(c=>PEG_MAP[c]=6);'কখগঘ'.split('').forEach(c=>PEG_MAP[c]=7);'ফভ'.split('').forEach(c=>PEG_MAP[c]=8);'পব'.split('').forEach(c=>PEG_MAP[c]=9);
const toLatin=s=>String(s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
function wordToNum(w){w=String(w).normalize('NFD');let out='',last=null;
  for(let i=0;i<w.length;i++){const c=w[i],nx=w[i+1];
    if(c==='য'&&w[i-1]==='্'){continue} /* য-ফলা উচ্চারণে আলাদা নয় */
    if(c==='য'&&nx==='\u09BC'){last=null;i++;continue} /* য় = স্বরের মতো */
    if(c==='ড'&&nx==='\u09BC'){out+=last===4?'':'4';last=4;i++;continue}
    if(c==='ঢ'&&nx==='\u09BC'){out+=last===4?'':'4';last=4;i++;continue}
    const d=PEG_MAP[c];
    if(d===undefined){if(!/[্‌‍ঁংঃ়]/.test(c))last=null;continue}
    if(last===d&&w[i-1]==='্'){continue} /* যুক্তবর্ণে একই ধ্বনি দুবার (ত্ত, ক্ক) = একবার */
    out+=d;last=d}
  return out}
function numToPegs(n){n=toLatin(n).replace(/\D/g,'');const parts=[];let i=0;
  if(n.length%2===1&&n.length>1){/* বেজোড় দৈর্ঘ্য: শেষের অঙ্কটা একা */}
  while(i+1<n.length){parts.push([n.slice(i,i+2),PEG2[+n.slice(i,i+2)]]);i+=2}
  if(i<n.length)parts.push([n[i],PEG1[+n[i]]]);return parts}
function numsIn(text){return (toLatin(text).match(/\d+(?:[.,]\d+)*/g)||[]).map(x=>x.replace(/,/g,'')).filter(x=>x.replace(/\D/g,'').length>=2||+x>=1)}
let numQ=null,numScore=[0,0];
function pegLine(num){const ints=String(num).split('.');let p=numToPegs(ints[0]);let s=p.map(x=>`<b>${bn(x[0])}</b> = ${esc(x[1])}`).join(' + ');
  if(ints[1])s+=` · দশমিকের পরে ${numToPegs(ints[1]).map(x=>`<b>${bn(x[0])}</b> = ${esc(x[1])}`).join(' + ')}`;return s}
function pegWords(num){const ints=String(num).split('.');return [...numToPegs(ints[0]),...(ints[1]?numToPegs(ints[1]):[])].map(x=>x[1]).join(' → ')}
function renderNum(){
  const rows=(D.nums||[]).map(r=>({k:r[0],v:r[1],ns:numsIn(r[1])})).filter(r=>r.ns.length);
  $('#numChap').innerHTML=rows.length?rows.slice(0,60).map((r,i)=>`<div class="numrow"><div class="numk">${esc(r.k)}: <span class="numv">${esc(r.v)}</span></div>
    ${r.ns.slice(0,3).map(n=>`<div class="numpeg">🔢 ${pegLine(n)}</div>`).join('')}
    <button class="askbot mini" data-ask="${esc(`[সংখ্যা-ছবি] "${r.k}: ${r.v}" মনে রাখতে ধ্বনি-সংকেতের ছবি-শব্দ ${r.ns.slice(0,3).map(n=>bn(n)+' = '+pegWords(n)).join('; ')}। "${r.k}"-এর সঙ্গে এই ছবিগুলো জুড়ে একটা খুব মজার, বড়-বড়, নড়াচড়া করা ছবি-গল্প (চেইন পদ্ধতি) বানাও, ৩-৪ লাইনে, বাংলায়। শেষে আমাকে উল্টো দিক থেকে জিজ্ঞেস করো।`)}" data-marks="0">🤖 ছবি-গল্প বানাও</button></div>`).join('')
    :'<p class="note">এই অধ্যায়ে আলাদা সংখ্যার তালিকা নেই। নিচের যন্ত্রে নিজের সংখ্যা লিখে দেখো।</p>';
  $('#pegCode').innerHTML=PEG_CODE.map(r=>`<tr><td class="pd">${r[0]}</td><td><b>${r[1]}</b></td><td class="note">${r[2]}</td></tr>`).join('');
  $('#pegGrid').innerHTML=PEG2.map((w,i)=>`<div class="pegc"><b>${bn(String(i).padStart(2,'0'))}</b><span>${esc(w)}</span></div>`).join('')+
    PEG1.map((w,i)=>`<div class="pegc one"><b>${bn(i)}</b><span>${esc(w)}</span></div>`).join('');
  $('#pegMonth').innerHTML=MONTH_PIC.map((w,i)=>`<div class="pegc"><b>${['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'][i]}</b><span>${esc(w)}</span></div>`).join('');
  newNumQ();
}
function convNum(){const v=$('#numIn').value.trim();if(!v){$('#numOut').innerHTML='';return}
  if(/[ক-হ]/.test(v)){const d=wordToNum(v);$('#numOut').innerHTML=d?`"${esc(v)}" = <b class="big">${bn(d)}</b><br><span class="note">স্বরবর্ণ, হ, য়, ং, ঁ বাদ; শুধু ব্যঞ্জনের ধ্বনি গোনা হয়েছে।</span>`:'এই শব্দে সংকেতের কোনো ব্যঞ্জন নেই।';return}
  const ns=numsIn(v);if(!ns.length){$('#numOut').innerHTML='একটা সংখ্যা বা বাংলা শব্দ লেখো।';return}
  $('#numOut').innerHTML=ns.slice(0,4).map(n=>`<div class="numpeg">🔢 ${pegLine(n)}</div>`).join('')+
   `<p class="note">এবার ছবিগুলো একটার পর একটা জুড়ে একটা মজার গল্প বানাও (চেইন পদ্ধতি)। যার সংখ্যা, তাকেও গল্পে রাখো।</p>`+
   botBtn('এই সংখ্যার ছবি-গল্প বানাও',`[সংখ্যা-ছবি] "${v}" মনে রাখতে ধ্বনি-সংকেতের ছবি-শব্দ: ${ns.slice(0,4).map(n=>bn(n)+' = '+pegWords(n)).join('; ')}। এগুলো জুড়ে একটা বড়-বড়, নড়াচড়া করা, মজার ছবি-গল্প বানাও (৩-৪ লাইন, বাংলায়)।`)}
function newNumQ(){const rev=Math.random()<.5,n=Math.floor(Math.random()*100);const ans=PEG2[n];
  const opts=new Set([ans]);while(opts.size<4)opts.add(PEG2[Math.floor(Math.random()*100)]);
  numQ={n,ans,rev,opts:[...opts].sort(()=>Math.random()-.5)};
  $('#numQuiz').innerHTML=`<p class="lead" style="margin:0 0 8px">${rev?`"<b>${esc(ans)}</b>" কোন সংখ্যা?`:`<b class="big">${bn(String(n).padStart(2,'0'))}</b>-এর ছবি-শব্দ কোনটা?`}</p>
   <div class="chiprow">${rev?[...new Set([n,...[0,1,2].map(()=>Math.floor(Math.random()*100))])].concat([]).slice(0,4).sort(()=>Math.random()-.5).map(x=>`<button class="chip" data-qa="${x}">${bn(String(x).padStart(2,'0'))}</button>`).join('')
     :numQ.opts.map(o=>`<button class="chip" data-qa="${esc(o)}">${esc(o)}</button>`).join('')}</div>
   <div id="numFb" class="note" style="margin-top:8px">ঠিক: ${bn(numScore[0])} / ${bn(numScore[1])}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('#numQuiz [data-qa]');if(!b||!numQ)return;
  const ok=numQ.rev?(+b.dataset.qa===numQ.n):(b.dataset.qa===numQ.ans);numScore[1]++;if(ok)numScore[0]++;
  $('#numFb').innerHTML=(ok?'✅ ঠিক! ':'❌ ')+`${bn(String(numQ.n).padStart(2,'0'))} = ${esc(numQ.ans)} · ঠিক: ${bn(numScore[0])} / ${bn(numScore[1])}`;
  setTimeout(newNumQ,ok?900:2200)});
