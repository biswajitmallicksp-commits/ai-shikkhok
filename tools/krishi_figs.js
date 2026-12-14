// simple labelled diagrams for ভূগোল Chapter 6 (ভারতের কৃষি); chapter cards use them through their "f" key
Object.assign(F,{
k_season:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">ফসলের মরশুম (বপন → কাটা)</text>
<g style="font-size:7px;fill:var(--muted)"><text x="40" y="24">জানু</text><text x="66" y="24">মার্চ</text><text x="92" y="24">মে</text><text x="114" y="24">জুলাই</text><text x="140" y="24">সেপ্টে</text><text x="168" y="24">নভে</text></g>
<g style="font-size:8px">
<text x="4" y="42">রবি</text><rect x="152" y="34" width="46" height="11" rx="3" fill="#C9A227"/><rect x="38" y="34" width="38" height="11" rx="3" fill="#C9A227"/><text x="42" y="57" style="font-size:7px">শীত, সেচ: গম, সরষে, ছোলা, বোরো</text>
<text x="4" y="76">খারিফ</text><rect x="108" y="68" width="88" height="11" rx="3" fill="#3F8F4E"/><text x="60" y="91" style="font-size:7px">বর্ষা, বৃষ্টি: আমন ধান, পাট, আখ, তুলো</text>
<text x="4" y="108">জায়িদ</text><rect x="68" y="100" width="40" height="11" rx="3" fill="#D9763B"/><text x="112" y="108" style="font-size:7px">গ্রীষ্ম: আউস, বাদাম</text>
</g>`,
k_climate:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">কোন ফসলে কত বৃষ্টি (সেমি)</text>
<g style="font-size:7px;fill:var(--muted)" text-anchor="middle"><text x="44" y="114">০</text><text x="75" y="114">৫০</text><text x="106" y="114">১০০</text><text x="137" y="114">১৫০</text><text x="168" y="114">২০০</text><text x="193" y="114">২৫০</text></g>
<g style="font-size:8px">
<text x="4" y="27">মিলেট</text><rect x="62" y="20" width="25" height="9" rx="2" fill="#B8863B"/>
<text x="4" y="42">গম</text><rect x="75" y="35" width="31" height="9" rx="2" fill="#C9A227"/>
<text x="4" y="57">কার্পাস</text><rect x="75" y="50" width="31" height="9" rx="2" fill="#AEB7C2"/>
<text x="4" y="72">আখ</text><rect x="106" y="65" width="31" height="9" rx="2" fill="#7BAE4C"/>
<text x="4" y="87">ধান</text><rect x="137" y="80" width="31" height="9" rx="2" fill="#3F8F4E"/>
<text x="4" y="102">চা</text><rect x="137" y="95" width="60" height="9" rx="2" fill="#2E6B3A"/>
</g><path class="K" d="M44 106H198" style="stroke-width:.6"/>`,
k_rice3:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">ধানের তিন ভাই</text>
<g style="font-size:8px">
<rect x="6" y="20" width="60" height="92" rx="6" fill="#F2D27A" opacity=".55"/><text x="12" y="34" style="font-size:10px">☀️ আউস</text><text x="12" y="48">ভাদই</text><text x="12" y="60">জায়িদ</text><text x="12" y="72">মার্চ-এপ্রিল</text><text x="12" y="84">→ ভাদ্র</text><text x="12" y="104">সবচেয়ে কম</text>
<rect x="70" y="20" width="60" height="92" rx="6" fill="#7FC28A" opacity=".55"/><text x="76" y="34" style="font-size:10px">🌧️ আমন</text><text x="76" y="48">আঘ্রায়ণী</text><text x="76" y="60">খারিফ</text><text x="76" y="72">জুন-জুলাই</text><text x="76" y="84">→ অগ্রহায়ণ</text><text x="76" y="104">দেশের ৮৫%</text>
<rect x="134" y="20" width="60" height="92" rx="6" fill="#9FC3E6" opacity=".6"/><text x="140" y="34" style="font-size:10px">❄️ বোরো</text><text x="140" y="48">শীতের ধান</text><text x="140" y="60">রবি, সেচে</text><text x="140" y="72">নভে-ডিসে</text><text x="140" y="84">→ মার্চ-এপ্রিল</text><text x="140" y="104">উৎপাদনে ১৪%</text>
</g>`,
k_wheat4:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">গমের চার সেচ</text>
<path class="L" d="M0 96H200V120H0Z"/>
<g fill="#C9A227"><path d="M28 96V86" stroke="#6E8B3D" stroke-width="2"/><path d="M74 96V74" stroke="#6E8B3D" stroke-width="2"/><path d="M122 96V60" stroke="#6E8B3D" stroke-width="2"/><ellipse cx="122" cy="56" rx="3" ry="7"/><path d="M170 96V58" stroke="#6E8B3D" stroke-width="2"/><ellipse cx="170" cy="50" rx="4.5" ry="9"/></g>
<g class="W"><circle cx="28" cy="102" r="4"/><circle cx="74" cy="102" r="4"/><circle cx="122" cy="102" r="4"/><circle cx="170" cy="102" r="4"/></g>
<g style="font-size:7.5px" text-anchor="middle"><text x="28" y="26">১: বপনের</text><text x="28" y="35">৩ সপ্তাহ পর</text><text x="74" y="26">২: বপনের</text><text x="74" y="35">৬ সপ্তাহ পর</text><text x="122" y="26">৩: শিষ</text><text x="122" y="35">বেরোলে</text><text x="172" y="26">৪: দানা</text><text x="172" y="35">পুষ্ট হলে</text></g>
<path class="A" d="M30 112H164" style="stroke-width:.8"/>`,
k_fibre:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">কার্পাসের আঁশ (সেমি)</text>
<g stroke="#8A8F98" stroke-width="3" stroke-linecap="round">
<path d="M20 36H170"/><path d="M20 66H96"/><path d="M20 96H58"/></g>
<g style="font-size:8px"><text x="20" y="28">দীর্ঘ: ৩.৫-৬.৫ · সাগর দ্বীপীয় (সেরা)</text><text x="20" y="58">মাঝারি: ২.২-৩.৫ · আমেরিকীয় উচ্চভূমি</text><text x="20" y="88">ক্ষুদ্র: ২.২-এর কম · এশীয়</text><text x="70" y="100" style="fill:var(--bad)">← ভারতে বেশি</text></g>
<g fill="#fff" stroke="#bbb" stroke-width=".6"><circle cx="182" cy="66" r="9"/><circle cx="188" cy="60" r="6"/><circle cx="176" cy="60" r="6"/></g>`,
k_tea:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">চা বাগান: ঢাল, ছায়া, বৃষ্টি</text>
<path class="L" d="M0 120L0 98L60 76L120 52L170 34L200 28V120Z"/>
<g fill="#2E6B3A"><ellipse cx="30" cy="94" rx="9" ry="4"/><ellipse cx="62" cy="82" rx="9" ry="4"/><ellipse cx="94" cy="70" rx="9" ry="4"/><ellipse cx="126" cy="58" rx="9" ry="4"/><ellipse cx="158" cy="45" rx="9" ry="4"/></g>
<g><path d="M78 74V52" stroke="#6B4E2E" stroke-width="2"/><circle cx="78" cy="48" r="10" fill="#4E8B45"/><path d="M142 52V30" stroke="#6B4E2E" stroke-width="2"/><circle cx="142" cy="26" r="10" fill="#4E8B45"/></g>
<g class="R" style="stroke-width:1.2"><path d="M20 22L16 32"/><path d="M34 22L30 32"/><path d="M48 22L44 32"/></g>
<path class="A" d="M120 80L150 96" /><g style="font-size:7.5px"><text x="6" y="44">১৫০-২৫০ সেমি</text><text x="94" y="40">ছায়াগাছ</text><text x="150" y="104">জল গড়িয়ে যায়</text><text x="6" y="56">১০০০-২০০০ মি</text><text x="6" y="68">অম্ল মাটি pH ৪-৬</text></g>`,
k_green:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">সবুজ বিপ্লব = বীজ + যন্ত্র + জল</text>
<g style="font-size:8px">
<circle cx="34" cy="48" r="20" fill="#C9A227" opacity=".7"/><text x="20" y="46">HYV</text><text x="22" y="57">বীজ</text>
<circle cx="100" cy="48" r="20" fill="#8A8F98" opacity=".7"/><text x="86" y="46">ট্রাক্টর</text><text x="86" y="57">যন্ত্র</text>
<circle cx="166" cy="48" r="20" class="W"/><text x="152" y="46">খাল</text><text x="152" y="57">সেচ</text>
<path class="A" d="M34 70L92 92"/><path class="A" d="M100 70V90"/><path class="A" d="M166 70L108 92"/>
<rect x="60" y="94" width="80" height="20" rx="5" fill="#3F8F4E"/><text x="66" y="107" style="fill:#fff">গম ১০ গুণ!</text>
<text x="6" y="88" style="font-size:7px">১৯৬৪-৬৫</text><text x="148" y="88" style="font-size:7px">স্বামীনাথন</text></g>`,
});
