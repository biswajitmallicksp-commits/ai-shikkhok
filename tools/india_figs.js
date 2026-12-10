// simple labelled diagrams for ভূগোল Chapter 5 (ভারত); chapter cards use them through their "f" key
Object.assign(F,{
i_ext:`<rect class="bgc" width="200" height="120"/>
<path class="L" d="M59 8L66 10L77 13L81 18L83 23L90 30L93 31L107 37L117 39L127 40L127 44L131 42L146 42L156 38L165 37L172 38L165 41L160 44L157 48L154 52L151 57L147 54L145 51L143 55L139 50L135 47L131 48L129 51L131 56L128 60L122 60L119 65L112 67L107 71L99 76L89 80L89 87L87 96L84 98L79 102L76 105L72 102L70 99L66 93L62 85L58 80L55 73L53 68L54 62L52 60L51 57L44 63L35 57L32 53L39 52L43 50L44 48L41 45L40 39L47 38L53 32L61 28L61 25L58 21L59 16L57 13Z" stroke="var(--ink)" stroke-width=".6"/>
<g fill="var(--land)" stroke="var(--ink)" stroke-width=".5"><circle cx="150" cy="86" r="1.6"/><circle cx="151" cy="92" r="1.6"/><circle cx="152" cy="98" r="1.3"/><circle cx="154" cy="104" r="1.3"/><circle cx="155" cy="109" r="1.6"/><circle cx="52" cy="95" r="1"/><circle cx="53" cy="99" r="1"/></g>
<path class="K" stroke-dasharray="3 3" d="M22 53H182"/><path class="K" stroke-dasharray="3 3" d="M100 4V116"/>
<g style="font-size:7.5px"><text x="160" y="51">২৩½°উ</text><text x="103" y="30">৮২½°পূ</text>
<text x="80" y="10">▲ ইন্দিরা কল ৩৭°৬′উ</text><text x="122" y="118">ইন্দিরা পয়েন্ট ৬°৪৫′উ ▼</text>
<text x="2" y="80">◀ গুহার মোতি</text><text x="2" y="88">৬৮°৭′পূ</text><text x="168" y="30">কিবিথু ▶</text><text x="166" y="22">৯৭°২৪′পূ</text>
<text x="2" y="14">উ-দ ৩২১৪ কিমি</text><text x="2" y="23">পূ-প ২৯৩৩ কিমি</text></g>`,
i_neigh:`<rect class="bgc" width="200" height="120"/>
<circle cx="100" cy="62" r="24" fill="var(--land)" stroke="var(--ink)"/><text x="88" y="66" style="font-size:12px">ভারত</text>
<g style="font-size:8px">
<text x="8" y="62">১ পাকিস্তান</text><text x="10" y="26">২ আফগানিস্তান</text><text x="86" y="14">৩ চিন</text><text x="128" y="24">৪ নেপাল</text>
<text x="150" y="40">৫ ভুটান</text><text x="150" y="70">৬ মায়ানমার</text><text x="134" y="94">৭ বাংলাদেশ</text><text x="80" y="111">৮ শ্রীলঙ্কা</text><text x="12" y="102">৯ মালদ্বীপ</text></g>
<path class="K" stroke-dasharray="2 3" d="M100 22A40 40 0 1 1 99.9 22"/>
<text x="8" y="119" style="font-size:7px">ঘড়ির কাঁটা: পা আচি? নেভু, মা-বা শ্রীমা</text>`,
i_him:`<rect class="bgc" width="200" height="120"/>
<path class="L" d="M0 120V104H22L30 96L38 86L46 92L50 100H62L72 80L84 58L92 66L100 74L106 70L114 40L122 16L130 10L138 22L146 36L154 44L162 40L170 46L178 38L186 46L194 42L200 46V120Z"/>
<path class="I" d="M117 32L122 16L130 10L138 22L134 26L128 20L122 28Z"/>
<rect x="0" y="104" width="22" height="16" class="S" opacity=".8"/>
<g style="font-size:8px"><text x="24" y="82">শিবালিক</text><text x="20" y="74">৬০০-১৫০০</text><text x="48" y="98">দুন</text>
<text x="68" y="50">হিমাচল</text><text x="62" y="42">৩৫০০-৪৫০০</text><text x="140" y="16">হিমাদ্রি</text><text x="146" y="26">৬১০০</text>
<text x="156" y="62">টেথিস ৩০০০</text><text x="2" y="100">ভাবর</text></g>
<text x="4" y="118" style="font-size:8px">◀ দক্ষিণ (সমভূমি)</text><text x="134" y="118" style="font-size:8px">উত্তর (তিব্বত) ▶</text>`,
i_raj:`<rect class="bgc" width="200" height="120"/>
<rect x="140" y="34" width="32" height="62" fill="var(--ok)" opacity=".35"/><rect x="108" y="34" width="32" height="62" fill="var(--ok)" opacity=".18"/>
<rect x="76" y="34" width="32" height="62" class="S" opacity=".55"/><rect x="44" y="34" width="32" height="62" class="S" opacity=".8"/><rect x="0" y="34" width="44" height="62" class="S"/>
<path class="R" stroke-width="2" d="M172 60C160 62 150 56 140 62S118 70 108 66"/>
<path class="L2" d="M172 96L178 50L184 70L190 40L196 66L200 56V96Z"/>
<g fill="var(--muted)"><circle cx="52" cy="50" r="2.5"/><circle cx="64" cy="62" r="3"/><circle cx="56" cy="78" r="2"/><circle cx="70" cy="86" r="2.5"/></g>
<path d="M4 80Q12 66 20 80Q28 66 36 80" fill="none" stroke="var(--land2)" stroke-width="2"/><path d="M6 58Q14 46 22 58" fill="none" stroke="var(--land2)" stroke-width="2"/>
<g style="font-size:8px"><text x="142" y="28">বাগার</text><text x="112" y="18">রোহি</text><text x="82" y="28">থালি</text><text x="46" y="18">হামাদা</text><text x="2" y="28">মরুস্থলী</text><text x="170" y="18">আরাবল্লী</text></g>
<path class="A" d="M190 108H12"/><text x="40" y="106" style="font-size:8px">পূর্ব থেকে পশ্চিমে শুকনো বাড়ে</text>
<text x="2" y="118" style="font-size:7px">পশ্চিম (পাকিস্তান)</text><text x="160" y="118" style="font-size:7px">পূর্ব</text>`,
i_bhabar:`<rect class="bgc" width="200" height="120"/>
<path class="L2" d="M0 20L30 60L44 70H200V120H0Z"/>
<path class="L" d="M30 60L60 74L96 78L118 78L124 86H200V120H0V60Z" opacity=".9"/>
<g fill="var(--muted)"><circle cx="40" cy="70" r="2"/><circle cx="48" cy="73" r="2.5"/><circle cx="56" cy="75" r="2"/><circle cx="44" cy="78" r="1.6"/></g>
<path class="R" stroke-width="1.6" d="M10 30L30 58L50 70"/><path class="R" stroke-width="1.4" stroke-dasharray="2 3" d="M50 72Q60 92 72 90"/><path class="R" stroke-width="1.4" d="M72 90Q78 84 84 76"/>
<g fill="var(--ok)"><circle cx="76" cy="72" r="3"/><circle cx="84" cy="71" r="3.5"/><circle cx="68" cy="73" r="2.5"/></g>
<path class="W" d="M170 86H200V96H170Z"/>
<g style="font-size:8px"><text x="2" y="14">শিবালিক</text><text x="38" y="62">ভাবর</text><text x="68" y="62">তরাই</text><text x="98" y="72">ভাঙ্গার</text><text x="134" y="82">খাদার</text><text x="176" y="82">নদী</text></g>
<g style="font-size:7px"><text x="26" y="100">জল লুকায় ↓</text><text x="60" y="111">জল ফেরে ↑</text><text x="100" y="100">উঁচু, পুরোনো পলি</text><text x="138" y="112">নিচু, নতুন পলি</text></g>`,
i_coast:`<rect class="bgc" width="200" height="120"/>
<path class="W" d="M0 92H14V120H0Z"/><path class="W" d="M178 92H200V120H178Z"/>
<path class="L" d="M14 92H24L34 24L44 28L60 40L100 54L140 66L148 58L154 66L160 62L166 72L178 88V120H14Z"/>
<path class="S" d="M150 82L178 90V94H150Z" opacity=".9"/>
<g style="font-size:7.5px"><text x="1" y="88">আরব</text><text x="1" y="96">সাগর</text><text x="30" y="18">পশ্চিমঘাট (খাড়া)</text><text x="56" y="40">দাক্ষিণাত্য: ঢাল পূর্বে →</text>
<text x="134" y="80">পূর্বঘাট</text><text x="180" y="88">বঙ্গোপ</text><text x="180" y="96">সাগর</text>
<text x="4" y="112">সরু পশ্চিম উপকূল</text><text x="112" y="112">চওড়া পূর্ব উপকূল, বদ্বীপ</text></g>
<path class="K" d="M14 100H26"/><path class="K" d="M142 100H178"/>`,
i_trap:`<rect class="bgc" width="200" height="120"/>
<path d="M0 30H50V48H90V66H130V84H170V100H200V120H0Z" fill="#5b5450"/>
<path d="M0 40H50M0 58H90M0 76H130M0 92H170" stroke="#8a817b" stroke-width="1.2"/>
<rect x="0" y="108" width="200" height="12" fill="#2f2a27"/>
<g style="font-size:8px"><text x="56" y="20">লাভার ধাপ = trappa (সিঁড়ি)</text><text x="138" y="78">ধাপ</text><text x="4" y="118" style="fill:#fff">কালো রেগুর মাটি: তুলো চাষ</text></g>
<g style="font-size:8px;fill:#fff"><text x="4" y="38">লাভাস্তর ১</text><text x="4" y="56">লাভাস্তর ২</text><text x="4" y="74">লাভাস্তর ৩</text></g>
<path class="A" d="M112 22L176 80"/>`,
i_lag:`<rect class="W" width="200" height="120"/>
<path class="L" d="M0 0H120C100 20 96 40 104 60C110 80 100 100 90 120H0Z"/>
<path class="S" d="M120 0C132 30 134 60 126 84L120 96L114 84C124 60 120 30 112 0Z"/>
<path d="M104 14C96 30 94 50 100 68C104 80 104 88 112 92L118 88C124 64 122 34 112 6Z" fill="var(--water)" opacity=".75"/>
<g style="font-size:8px"><text x="8" y="40">স্থলভাগ</text><text x="98" y="48" style="font-size:7px">উপহ্রদ</text><text x="136" y="40">বালির বাঁধ →</text><text x="130" y="104">সরু মুখ দিয়ে</text><text x="130" y="114">সমুদ্রে যুক্ত</text><text x="154" y="70">সমুদ্র</text></g>`,
});
