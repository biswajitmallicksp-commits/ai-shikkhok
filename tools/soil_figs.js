// simple labelled diagrams for ভূগোল Chapter 5 (ভারতের মাটি); chapter cards use them through their "f" key
Object.assign(F,{
s_share:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">ভারতের মাটি: এলাকার ভাগ (%)</text>
<g style="font-size:8px">
<text x="4" y="27">পলি</text><rect x="46" y="19" width="138" height="10" rx="2" fill="#B9A46A"/><text x="150" y="27" style="fill:#fff">৪৬</text>
<text x="4" y="43">কালো</text><rect x="46" y="35" width="50" height="10" rx="2" fill="#3A3330"/><text x="100" y="43">১৬.৬</text>
<text x="4" y="59">লাল</text><rect x="46" y="51" width="32" height="10" rx="2" fill="#C0502E"/><text x="82" y="59">১০.৬</text>
<text x="4" y="75">পার্বত্য</text><rect x="46" y="67" width="26" height="10" rx="2" fill="#8E8A6E"/><text x="76" y="75">৮.৭</text>
<text x="4" y="91">ল্যাটেরাইট</text><rect x="46" y="83" width="24" height="10" rx="2" fill="#9C3B22"/><text x="74" y="91">৮</text>
<text x="4" y="107">মরু</text><rect x="46" y="99" width="13" height="10" rx="2" fill="#E2C17A"/><text x="63" y="107">৪.৩</text>
</g><text x="112" y="112" style="font-size:7.5px">ICAR, ১৯৫৩: ৮ প্রধান, ২৬ উপ</text>`,
s_khadar:`<rect class="bgc" width="200" height="120"/>
<path class="L2" d="M0 40L22 50L34 66H200V120H0Z"/>
<path class="L" d="M30 64H70L78 76H122L130 64H170L178 66H200V120H0V64Z"/>
<path d="M78 76H122L116 84H84Z" fill="#9C8F78"/><path class="W" d="M88 80H112L108 88H92Z"/>
<g fill="var(--muted)"><circle cx="14" cy="50" r="2"/><circle cx="22" cy="54" r="2.4"/><circle cx="28" cy="60" r="1.8"/></g>
<path d="M78 76H122L118 80H82Z" fill="#8FA0A6" opacity=".7"/>
<g style="font-size:8px"><text x="2" y="34">ভাবর (নুড়ি)</text><text x="38" y="58">ভাঙ্গার</text><text x="136" y="58">ভাঙ্গার</text><text x="80" y="70">খাদার</text></g>
<g style="font-size:7.5px"><text x="40" y="102">উঁচু, পুরোনো, লালচে · চুন বেশি হলে ঘুটিং</text><text x="56" y="114">নদীর পাশে নিচু, নতুন, ধূসর: খাদার</text></g>
<path class="A" d="M128 52L116 72"/><text x="112" y="48" style="font-size:7px">প্রতি বছর বন্যা</text>`,
s_rock:`<rect class="bgc" width="200" height="120"/>
<g style="font-size:7.5px">
<rect x="6" y="18" width="56" height="26" rx="3" fill="#4A4644"/><text x="10" y="34" style="fill:#fff">ব্যাসল্ট লাভা</text>
<rect x="72" y="18" width="56" height="26" rx="3" fill="#B9A9A0"/><text x="78" y="34">গ্রানাইট, নিস</text>
<rect x="138" y="18" width="56" height="26" rx="3" fill="#D9B86C"/><text x="146" y="34">বেলেপাথর</text>
<path class="A" d="M34 46V66"/><path class="A" d="M100 46V66"/><path class="A" d="M166 46V66"/>
<text x="38" y="60">আবহবিকার</text><text x="104" y="60">গরম+আর্দ্র</text><text x="170" y="60">যান্ত্রিক</text>
<rect x="6" y="72" width="56" height="24" rx="3" fill="#2E2A28"/><text x="14" y="87" style="fill:#fff">কালো মাটি</text>
<rect x="72" y="72" width="56" height="24" rx="3" fill="#C0502E"/><text x="82" y="87" style="fill:#fff">লাল মাটি</text>
<rect x="138" y="72" width="56" height="24" rx="3" fill="#E8CA82"/><text x="148" y="87">মরু মাটি</text>
<text x="8" y="110">টাইটানিয়াম: কালো</text><text x="76" y="110">লোহা: লাল</text><text x="140" y="110">বালি+লবণ</text></g>
<text x="58" y="11" style="font-size:8.5px">যে পাথর, সেই মাটি</text>`,
s_crack:`<rect class="bgc" width="200" height="120"/>
<rect x="6" y="40" width="90" height="60" rx="4" fill="#2E2A28"/><rect x="104" y="40" width="90" height="60" rx="4" fill="#3A3330"/>
<g fill="var(--water)"><path d="M26 30q4 6 0 8q-4-2 0-8Z"/><path d="M50 24q4 6 0 8q-4-2 0-8Z"/><path d="M74 30q4 6 0 8q-4-2 0-8Z"/></g>
<path d="M14 62q12 6 24 0t24 0t24 0" stroke="#6E6660" fill="none" stroke-width="1.5"/><path d="M14 78q12 6 24 0t24 0t24 0" stroke="#6E6660" fill="none" stroke-width="1.5"/>
<g stroke="var(--sand)" stroke-width="1.6" fill="none"><path d="M112 48L130 60L124 78L140 92"/><path d="M130 60L156 56L170 70L186 64"/><path d="M124 78L150 80L170 70"/><path d="M150 80L156 96"/></g>
<circle cx="182" cy="22" r="8" fill="var(--sand)"/>
<g style="font-size:8px"><text x="14" y="112">ভিজে: চটচটে</text><text x="112" y="112">শুকনো: শক্ত, ফাটল</text></g>
<text x="40" y="14" style="font-size:8px">মন্টমোরিলোনাইট কাদা</text>`,
s_laterite:`<rect class="bgc" width="200" height="120"/>
<rect x="6" y="34" width="88" height="70" rx="3" fill="#B9806A"/><rect x="106" y="34" width="88" height="70" rx="3" fill="#B9806A"/>
<rect x="106" y="34" width="88" height="22" rx="3" fill="#8E2E18"/>
<g class="R" stroke-width="1.4"><path d="M16 8V24M30 12V28M44 8V24M58 12V28M72 8V24M86 12V28"/></g>
<g fill="var(--ink)" style="font-size:7.5px"><text x="12" y="52">ক্ষার: Ca K Na</text></g>
<path class="A" d="M30 56V88"/><path class="A" d="M60 56V88"/><text x="12" y="98" style="font-size:7.5px">নিচে ধুয়ে যায়</text>
<circle cx="182" cy="16" r="9" fill="var(--sand)"/>
<text x="110" y="48" style="font-size:7.5px;fill:#fff">লোহা + অ্যালুমিনিয়াম</text><text x="112" y="70" style="font-size:7.5px">শক্ত লাল স্তর: ইট</text>
<g style="font-size:8.5px"><text x="8" y="116">১. বর্ষায় ধোয়া</text><text x="108" y="116">২. গ্রীষ্মে জমা</text></g>`,
s_podzol:`<rect class="bgc" width="200" height="120"/>
<rect x="40" y="18" width="70" height="12" fill="#4E6B32"/><rect x="40" y="30" width="70" height="26" fill="#9C9A90"/><rect x="40" y="56" width="70" height="16" fill="#5A3E2B"/><rect x="40" y="72" width="70" height="38" fill="#8E8A80"/>
<g fill="#4E6B32"><path d="M60 18L66 4L72 18Z"/><path d="M84 18L92 2L100 18Z"/></g>
<g style="font-size:8px"><text x="116" y="27">পাতা পচে হিউমাস</text><text x="116" y="40" style="font-size:7.5px">পডজল: বালি, ধূসর</text><text x="116" y="51" style="font-size:7.5px">অম্লধর্মী, pH ৫</text><text x="116" y="67" style="font-size:7.5px">হার্ডপ্যান (শক্ত)</text><text x="116" y="94">মূল শিলা</text></g>
<path class="A" d="M30 34V62"/><text x="2" y="80" style="font-size:7.5px">ক্ষার</text><text x="2" y="90" style="font-size:7.5px">নিচে</text>`,
s_erosion:`<rect class="bgc" width="200" height="120"/>
<g><rect x="4" y="30" width="44" height="50" fill="var(--land)"/><path d="M4 30H48" stroke="var(--water)" stroke-width="5" opacity=".7"/>
<rect x="52" y="30" width="44" height="50" fill="var(--land)"/><g class="R" stroke-width="1.3"><path d="M58 30V60M66 30V66M74 30V58M82 30V64M90 30V60"/></g>
<rect x="100" y="30" width="44" height="50" fill="var(--land)"/><path d="M110 30L118 62L124 30Z M128 30L134 56L140 30Z" fill="var(--sunk)"/>
<rect x="148" y="30" width="48" height="50" fill="var(--land)"/><path d="M152 30L160 76L170 76L178 30Z M180 30L186 70L194 30Z" fill="var(--sunk)"/></g>
<g style="font-size:8px"><text x="6" y="92">শিট (পাত)</text><text x="54" y="92">রিল (নালি)</text><text x="102" y="92">গালি (খোয়াই)</text><text x="154" y="92">রেভাইন</text></g>
<path class="A" d="M30 106H168"/><text x="62" y="118" style="font-size:7.5px">ক্ষয় বাড়ছে → বদভূমি</text>
<text x="40" y="16" style="font-size:8.5px">জলধারার ক্ষয়ের সিঁড়ি</text>`,
s_zones:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="13" style="font-size:8.5px">ক্ষয় অঞ্চল (কোটি হেক্টর)</text>
<g style="font-size:8px">
<text x="4" y="32">নদীক্ষয়</text><rect x="58" y="24" width="132" height="11" rx="2" fill="var(--water)"/><text x="160" y="33" style="fill:#fff">৫.৩</text>
<text x="4" y="52">বায়ুক্ষয়</text><rect x="58" y="44" width="112" height="11" rx="2" fill="var(--sand)"/><text x="148" y="53">৪.৫</text>
<text x="4" y="72">ঝুমচাষ</text><rect x="58" y="64" width="6" height="11" rx="2" fill="var(--ok)"/><text x="68" y="73">০.১৫ (১৫ লক্ষ হে)</text>
<text x="4" y="92">উপকূল</text><path d="M58 90q10-8 20 0t20 0t20 0" stroke="var(--river)" fill="none" stroke-width="2"/><text x="124" y="93">৭ উপকূল রাজ্য</text></g>
<text x="6" y="112" style="font-size:7.5px">মোট: ৮ লক্ষ বর্গকিমি = ভারতের ২৫%</text>`,
s_terrace:`<rect class="bgc" width="200" height="120"/>
<path d="M0 110H200V120H0Z" class="L2"/>
<path class="L" d="M10 110V96H40V82H70V68H100V54H130V40H160V26H190V110Z"/>
<g fill="#5E7F3A"><rect x="12" y="93" width="28" height="3"/><rect x="42" y="79" width="28" height="3"/><rect x="72" y="65" width="28" height="3"/><rect x="102" y="51" width="28" height="3"/><rect x="132" y="37" width="28" height="3"/></g>
<g fill="var(--land2)"><rect x="36" y="88" width="4" height="8"/><rect x="66" y="74" width="4" height="8"/><rect x="96" y="60" width="4" height="8"/><rect x="126" y="46" width="4" height="8"/><rect x="156" y="32" width="4" height="8"/></g>
<path class="R" stroke-width="1.4" d="M176 20L150 34"/><text x="4" y="20" style="font-size:8.5px">ধাপ চাষ: পাহাড়ে সিঁড়ি</text>
<text x="4" y="34" style="font-size:7.5px">প্রান্তে বাঁধ, জল থামে</text>`,
s_contour:`<rect class="bgc" width="200" height="120"/>
<path class="L" d="M0 120L0 70Q60 20 100 22Q140 20 200 70L200 120Z"/>
<g fill="none" stroke-width="5"><path d="M18 78Q100 10 182 78" stroke="#5E7F3A"/><path d="M8 92Q100 28 192 92" stroke="#C9A64A"/><path d="M2 106Q100 46 198 106" stroke="#5E7F3A"/></g>
<g fill="none" stroke="var(--land2)" stroke-width=".8"><path d="M30 70Q100 16 170 70"/><path d="M14 86Q100 22 186 86"/><path d="M6 100Q100 38 194 100"/></g>
<path class="R" stroke-width="1.5" d="M100 14V30" stroke-dasharray="2 2"/><text x="104" y="26" style="font-size:7.5px">জল আটকে যায়</text>
<g style="font-size:8px"><text x="4" y="14">সমোন্নতি রেখা ও ফালি চাষ</text><text x="60" y="116">ঢালের আড়াআড়ি সবুজ-হলুদ ফিতে</text></g>`,
s_gplug:`<rect class="bgc" width="200" height="120"/>
<path class="L" d="M0 30L200 70V120H0Z"/><path d="M0 50L200 90" stroke="var(--land2)" stroke-width="1"/>
<g fill="var(--muted)"><rect x="40" y="46" width="8" height="18"/><rect x="100" y="58" width="8" height="18"/><rect x="160" y="70" width="8" height="18"/></g>
<g class="W"><path d="M14 46L40 52V60L14 54Z"/><path d="M74 58L100 64V72L74 66Z"/><path d="M134 70L160 76V84L134 78Z"/></g>
<g fill="var(--ok)"><circle cx="24" cy="42" r="4"/><circle cx="84" cy="54" r="4"/><circle cx="144" cy="66" r="4"/></g>
<g style="font-size:8px"><text x="4" y="14">গালি চাষ: খাতে পরপর পাথরের বাঁধ</text><text x="4" y="110">জল জমে → ঝোপ-গাছ → মিলেট, সয়াবিন</text></g>`,
});
