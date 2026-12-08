// simple labelled diagrams for জীবন বিজ্ঞান Chapter 3 (বংশগতি); chapter cards use them through their "f" key
Object.assign(F,{
h_allele:`<rect class="bgc" width="200" height="120"/>
<rect x="58" y="12" width="16" height="96" rx="8" fill="#9C7BC4"/><rect x="104" y="12" width="16" height="96" rx="8" fill="#9C7BC4"/>
<rect x="58" y="44" width="16" height="10" fill="#E8C547"/><rect x="104" y="44" width="16" height="10" fill="#E8C547"/>
<text x="62" y="52" style="font-size:8px">T</text><text x="109" y="52" style="font-size:8px">t</text>
<path class="K" d="M74 49H96"/><text x="126" y="44">লোকাস</text><path class="K" d="M124 46l-4 3"/>
<text x="126" y="58">(একই জায়গা)</text><text x="6" y="40">প্রকট</text><text x="6" y="52">অ্যালিল T</text><path class="K" d="M44 50h12"/>
<text x="130" y="84">প্রচ্ছন্ন অ্যালিল t</text><path class="K" d="M128 82l-6-26"/>
<text x="40" y="118">সমসংস্থ ক্রোমোজোম জোড়া (Tt = হেটারোজাইগাস)</text>`,
h_mono:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="14">P: TT (লম্বা) × tt (বেঁটে)</text><text x="6" y="28">F1: সব Tt (সংকর লম্বা)</text><text x="6" y="42">F1 × F1: Tt × Tt</text>
<g style="font-size:9px"><text x="118" y="14">♂ T</text><text x="160" y="14">♂ t</text><text x="96" y="34">♀ T</text><text x="96" y="64">♀ t</text>
<rect x="114" y="20" width="38" height="26" fill="#BFE3B4" stroke="var(--ink)"/><rect x="152" y="20" width="38" height="26" fill="#BFE3B4" stroke="var(--ink)"/>
<rect x="114" y="46" width="38" height="26" fill="#BFE3B4" stroke="var(--ink)"/><rect x="152" y="46" width="38" height="26" fill="#F3D6A4" stroke="var(--ink)"/>
<text x="124" y="37">TT</text><text x="162" y="37">Tt</text><text x="124" y="63">Tt</text><text x="164" y="63">tt</text></g>
<text x="6" y="70">F2 চেকার বোর্ড →</text>
<text x="6" y="92">ফিনোটাইপ = 3 লম্বা : 1 বেঁটে</text><text x="6" y="108">জিনোটাইপ = 1 TT : 2 Tt : 1 tt</text>
<rect x="150" y="84" width="9" height="9" fill="#BFE3B4" stroke="var(--ink)"/><text x="162" y="92">লম্বা</text><rect x="150" y="98" width="9" height="9" fill="#F3D6A4" stroke="var(--ink)"/><text x="162" y="106">বেঁটে</text>`,
h_pea:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="13">প্রকট</text><text x="150" y="13">প্রচ্ছন্ন</text>
<circle cx="22" cy="30" r="9" fill="#E8C547" stroke="var(--ink)"/><text x="38" y="34">গোল বীজ</text>
<path d="M163 22c6-4 14 2 10 8 5 4-1 12-7 9-4 5-12 1-10-5-6-3-2-11 7-12z" fill="#E8C547" stroke="var(--ink)"/><text x="118" y="34">কুঞ্চিত</text>
<circle cx="22" cy="55" r="9" fill="#E8C547" stroke="var(--ink)"/><text x="38" y="59">হলুদ বীজ</text>
<circle cx="168" cy="55" r="9" fill="#6BAA50" stroke="var(--ink)"/><text x="125" y="59">সবুজ</text>
<path d="M16 86c4-10 10-10 14 0-4 4-10 4-14 0z" fill="#8E5BB8" stroke="var(--ink)"/><text x="38" y="88">বেগুনি ফুল</text>
<path d="M162 86c4-10 10-10 14 0-4 4-10 4-14 0z" fill="#fff" stroke="var(--ink)"/><text x="125" y="88">সাদা</text>
<path d="M22 112V96" stroke="#4E8A3C" stroke-width="3"/><path d="M22 112V100" stroke="#4E8A3C" stroke-width="3"/><text x="38" y="112">দীর্ঘ কাণ্ড</text>
<path d="M168 112v-6" stroke="#4E8A3C" stroke-width="3"/><text x="125" y="112">খর্ব</text>`,
h_di:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="13">YYRR (হলুদ গোল) × yyrr (সবুজ কুঞ্চিত)</text><text x="6" y="26">F1: YyRr · গ্যামেট YR, Yr, yR, yr</text>
<rect x="6" y="34" width="99" height="54" fill="#F1D97A" stroke="var(--ink)"/><text x="14" y="58" style="font-size:12px">9 হলুদ গোল</text><text x="14" y="74" style="font-size:8px">YYRR1 YYRr2 YyRR2 YyRr4</text>
<rect x="105" y="34" width="33" height="54" fill="#E9C78F" stroke="var(--ink)"/><text x="109" y="56">3</text><text x="108" y="68" style="font-size:8px">হলুদ</text><text x="108" y="78" style="font-size:8px">কুঞ্চিত</text>
<rect x="138" y="34" width="33" height="54" fill="#A9D48F" stroke="var(--ink)"/><text x="142" y="56">3</text><text x="141" y="68" style="font-size:8px">সবুজ</text><text x="141" y="78" style="font-size:8px">গোল</text>
<rect x="171" y="34" width="23" height="54" fill="#86B86C" stroke="var(--ink)"/><text x="175" y="56">1</text><text x="173" y="70" style="font-size:7px">সবুজ</text><text x="173" y="79" style="font-size:7px">কুঞ্চিত</text>
<text x="6" y="104">F2 (16 ঘর) = 9 : 3 : 3 : 1</text><text x="6" y="117" style="font-size:8.5px">নতুন জোড়া: হলুদ কুঞ্চিত, সবুজ গোল → স্বাধীন সঞ্চারণ</text>`,
h_guinea:`<rect class="bgc" width="200" height="120"/>
<ellipse cx="34" cy="34" rx="22" ry="13" fill="#2B2B2B"/><circle cx="52" cy="28" r="3" fill="#fff"/><text x="14" y="60">BB কালো</text>
<text x="68" y="38" style="font-size:14px">×</text>
<ellipse cx="108" cy="34" rx="22" ry="13" fill="#fff" stroke="var(--ink)"/><circle cx="126" cy="28" r="2" fill="#333"/><text x="88" y="60">bb সাদা</text>
<path class="K" d="M150 34h12"/><ellipse cx="180" cy="34" rx="15" ry="10" fill="#2B2B2B"/><text x="160" y="60">F1 Bb</text>
<text x="6" y="80">F2 (Bb × Bb): BB · Bb · Bb · bb</text>
<ellipse cx="22" cy="100" rx="11" ry="7" fill="#2B2B2B"/><ellipse cx="50" cy="100" rx="11" ry="7" fill="#2B2B2B"/><ellipse cx="78" cy="100" rx="11" ry="7" fill="#2B2B2B"/><ellipse cx="106" cy="100" rx="11" ry="7" fill="#fff" stroke="var(--ink)"/>
<text x="124" y="98">3 কালো : 1 সাদা</text><text x="124" y="112">1 : 2 : 1</text>`,
h_test:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="14">টেস্ট ক্রস: Tt (লম্বা?) × tt (বেঁটে)</text>
<text x="6" y="34">গ্যামেট: T, t   ×   t</text>
<rect x="20" y="44" width="70" height="30" fill="#BFE3B4" stroke="var(--ink)"/><text x="36" y="63">Tt লম্বা</text>
<rect x="100" y="44" width="70" height="30" fill="#F3D6A4" stroke="var(--ink)"/><text x="116" y="63">tt বেঁটে</text>
<text x="6" y="92">ফল 1 : 1 হলে জীবটি সংকর (Tt)</text><text x="6" y="108">সব লম্বা হলে জীবটি বিশুদ্ধ (TT)</text>`,
h_incomp:`<rect class="bgc" width="200" height="120"/>
<circle cx="24" cy="22" r="10" fill="#D8433A"/><text x="38" y="26">RR লাল</text><text x="84" y="26" style="font-size:13px">×</text>
<circle cx="112" cy="22" r="10" fill="#fff" stroke="var(--ink)"/><text x="126" y="26">rr সাদা</text>
<circle cx="24" cy="54" r="10" fill="#F09AB2"/><text x="38" y="58">F1: Rr গোলাপি (মাঝামাঝি)</text>
<text x="6" y="82">F2:</text>
<circle cx="40" cy="80" r="8" fill="#D8433A"/><circle cx="62" cy="80" r="8" fill="#F09AB2"/><circle cx="84" cy="80" r="8" fill="#F09AB2"/><circle cx="106" cy="80" r="8" fill="#fff" stroke="var(--ink)"/>
<text x="122" y="84">1 : 2 : 1</text>
<text x="6" y="106">সন্ধ্যামালতি: ফিনোটাইপ = জিনোটাইপ অনুপাত</text>`,
h_sex:`<rect class="bgc" width="200" height="120"/>
<text x="10" y="16">মাতা 44A+XX</text><text x="116" y="16">পিতা 44A+XY</text>
<circle cx="30" cy="38" r="12" fill="#F6C7D6" stroke="var(--ink)"/><text x="25" y="42">X</text>
<circle cx="118" cy="38" r="10" fill="#BFD7F2" stroke="var(--ink)"/><text x="114" y="42">X</text>
<circle cx="160" cy="38" r="10" fill="#BFD7F2" stroke="var(--ink)"/><text x="156" y="42">Y</text>
<text x="104" y="62" style="font-size:8px">গাইনোস্পার্ম</text><text x="148" y="62" style="font-size:8px">অ্যান্ড্রোস্পার্ম</text>
<path class="K" d="M40 46l30 36M118 48l-40 34M40 46l96 36M160 48l-14 34"/>
<rect x="44" y="84" width="52" height="24" rx="6" fill="#F6C7D6" stroke="var(--ink)"/><text x="50" y="100">XX কন্যা</text>
<rect x="118" y="84" width="56" height="24" rx="6" fill="#BFD7F2" stroke="var(--ink)"/><text x="124" y="100">XY পুত্র</text>
<text x="40" y="119" style="font-size:8.5px">লিঙ্গ ঠিক করে পিতার শুক্রাণু · 50 : 50</text>`,
h_xlink:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="14">বাহক মাতা XᴴXʰ × স্বাভাবিক পিতা XᴴY</text>
<g style="font-size:9px">
<rect x="6" y="26" width="44" height="48" rx="8" fill="#F6C7D6" stroke="var(--ink)"/><text x="10" y="44">XᴴXᴴ</text><text x="10" y="60">স্বাভাবিক</text><text x="10" y="70">কন্যা</text>
<rect x="54" y="26" width="44" height="48" rx="8" fill="#F6C7D6" stroke="var(--ink)" stroke-dasharray="3 2"/><text x="58" y="44">XᴴXʰ</text><text x="58" y="60">বাহক</text><text x="58" y="70">কন্যা</text>
<rect x="102" y="26" width="44" height="48" rx="8" fill="#BFD7F2" stroke="var(--ink)"/><text x="106" y="44">XᴴY</text><text x="106" y="60">স্বাভাবিক</text><text x="106" y="70">পুত্র</text>
<rect x="150" y="26" width="44" height="48" rx="8" fill="#E7867A" stroke="var(--ink)"/><text x="154" y="44">XʰY</text><text x="154" y="60">আক্রান্ত</text><text x="154" y="70">পুত্র</text></g>
<text x="6" y="92">কন্যা: 50% বাহক, কেউ আক্রান্ত নয়</text><text x="6" y="106">পুত্র: 50% আক্রান্ত (হিমোফিলিয়া/বর্ণান্ধতা)</text>`,
h_thal:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="14">বাহক পিতা Tt × বাহক মাতা Tt</text>
<g style="font-size:9px">
<circle cx="30" cy="46" r="16" fill="#E7867A" fill-opacity=".25" stroke="var(--ink)"/><text x="22" y="49">TT</text><text x="12" y="76">25% সুস্থ</text>
<circle cx="80" cy="46" r="16" fill="#E7867A" fill-opacity=".55" stroke="var(--ink)"/><text x="73" y="49">Tt</text>
<circle cx="120" cy="46" r="16" fill="#E7867A" fill-opacity=".55" stroke="var(--ink)"/><text x="113" y="49">Tt</text><text x="70" y="76">50% বাহক (মাইনর)</text>
<circle cx="170" cy="46" r="16" fill="#C23B2C" stroke="var(--ink)"/><text x="164" y="49" style="fill:#fff">tt</text><text x="146" y="76">25% মেজর</text></g>
<text x="6" y="98">অটোজোমাল প্রচ্ছন্ন: α 16 নং, β 11 নং</text><text x="6" y="113">বিয়ের আগে রক্ত পরীক্ষা = জেনেটিক কাউন্সেলিং</text>`,
h_ear:`<rect class="bgc" width="200" height="120"/>
<path d="M40 20c22-6 38 14 30 38-4 12-12 16-12 28 0 8-8 12-14 8-6-4-4-12 0-16-10-4-16-14-14-28 2-14 4-26 10-30z" fill="#E9B98F" stroke="var(--ink)"/>
<text x="22" y="112">মুক্ত লতি (প্রকট)</text>
<path d="M140 20c22-6 38 14 30 38-4 12-10 18-14 28-4 2-8 2-12 0-6-10-14-18-14-34 2-14 4-28 10-32z" fill="#E9B98F" stroke="var(--ink)"/><path class="K" d="M130 86c6 2 12 2 18 0"/>
<text x="118" y="112">যুক্ত লতি (প্রচ্ছন্ন)</text>`,
});
