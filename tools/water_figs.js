// simple labelled diagrams for ভূগোল Chapter 5 (জলসম্পদ); chapter cards use them through their "f" key
Object.assign(F,{
w_ganga:`<rect class="bgc" width="200" height="120"/>
<path class="L2" d="M0 120V14L10 8L18 16L26 24V120Z"/>
<path class="R" stroke-width="2.4" d="M10 14C16 30 22 44 30 54C60 72 100 80 140 86C160 89 176 94 190 100"/>
<path class="W" d="M184 98H200V120H184Z"/>
<circle cx="10" cy="14" r="2.5" fill="var(--ink)"/><circle cx="30" cy="54" r="2.5" fill="var(--ink)"/><circle cx="140" cy="86" r="2.5" fill="var(--ink)"/>
<g style="font-size:8px"><text x="14" y="10">গোমুখ</text><text x="34" y="50">হরিদ্বার</text><text x="120" y="80">রাজমহল</text><text x="176" y="114">সাগর</text></g>
<path class="K" d="M10 104H30M30 104H140M140 104H186"/><path class="K" d="M10 100V108M30 100V108M140 100V108M186 100V108"/>
<g style="font-size:7.5px"><text x="6" y="116">উচ্চ ২৮০</text><text x="62" y="100">মধ্য ১২৭০ কিমি</text><text x="146" y="100">নিম্ন ৫২০</text></g>
<text x="60" y="20" style="font-size:8.5px">২৮০ + ১২৭০ + ৫২০ = ২০৭০</text><text x="70" y="32" style="font-size:8px">≈ ভারতে গঙ্গা ২০৭১ কিমি</text>`,
w_ns:`<rect class="bgc" width="200" height="120"/>
<path class="L2" d="M2 30L40 30L50 96L60 30L98 30V100H2Z"/><path class="W" d="M47 88L53 88L50 96Z"/>
<path class="L" d="M102 60L130 60Q150 76 170 60L198 60V100H102Z"/><path class="W" d="M134 64Q150 72 166 64Z" opacity=".8"/>
<path class="K" d="M100 20V104" stroke-dasharray="3 3"/>
<g style="font-size:8.5px"><text x="20" y="14">উত্তর ভারত</text><text x="124" y="14">দক্ষিণ ভারত</text></g>
<g style="font-size:7.5px"><text x="4" y="108">গভীর V · পূর্ববর্তী</text><text x="4" y="117">বরফ + বৃষ্টি: চিরপ্রবাহী</text>
<text x="104" y="108">চওড়া অগভীর · অনুগামী</text><text x="104" y="117">শুধু বৃষ্টি: অনিত্যবহ</text><text x="62" y="50">নবীন</text><text x="160" y="50">প্রাচীন</text></g>`,
w_delta:`<rect class="bgc" width="200" height="120"/>
<path class="L" d="M0 0H96V120H0Z"/><path class="W" d="M0 86H96V120H0Z"/><path class="W" d="M40 0L56 0L70 86H26Z"/>
<path class="L" d="M104 0H200V120H104Z"/><path class="W" d="M104 82H200V120H104Z"/>
<path class="S" d="M118 82Q152 40 186 82Q170 100 152 104Q132 100 118 82Z"/>
<path class="R" stroke-width="2" d="M152 0V50"/><path class="R" stroke-width="1.4" d="M152 50L126 84M152 50L140 92M152 50L152 102M152 50L166 92M152 50L178 84"/>
<g style="font-size:8px"><text x="4" y="14">নর্মদা, তাপি</text><text x="16" y="100">খাঁড়ি: বদ্বীপ নেই</text><text x="108" y="14">গঙ্গা, গোদাবরী</text><text x="122" y="116">পাখার মতো বদ্বীপ</text></g>
<g style="font-size:7px"><text x="4" y="60">খাড়া ঢাল,</text><text x="4" y="70">কম পলি,</text><text x="4" y="80">প্রবল জোয়ার</text></g>`,
w_irr:`<rect class="bgc" width="200" height="120"/>
<path class="K" d="M40 100H196"/>
<rect x="44" y="34" width="150" height="16" fill="var(--river)"/><rect x="44" y="56" width="78" height="16" fill="var(--ok)"/><rect x="44" y="78" width="42" height="16" fill="var(--sand)" stroke="var(--ink)" stroke-width=".5"/>
<g style="font-size:8.5px"><text x="4" y="46">নলকূপ</text><text x="4" y="68">খাল</text><text x="4" y="90">কূপ</text>
<text x="150" y="46" style="fill:#fff">৪৭.৩%</text><text x="126" y="68">২৪.৭%</text><text x="90" y="90">১৩.২%</text></g>
<text x="20" y="16" style="font-size:8.5px">সেচের তিন ভাই: প্রত্যেকে আগেরটার প্রায় অর্ধেক</text>
<text x="44" y="114" style="font-size:7.5px">সেচসেবিত জমির অংশ (বই অনুযায়ী)</text>`,
w_dvc:`<rect class="bgc" width="200" height="120"/>
<path class="R" stroke-width="2" d="M6 20C30 26 50 34 70 46"/><path class="R" stroke-width="2.4" d="M4 70C30 66 50 60 70 56L84 56C110 60 140 68 160 80L196 108"/>
<path class="R" stroke-width="1.4" d="M20 92C30 80 40 72 52 62"/>
<path class="R" stroke-width="1.4" stroke-dasharray="3 2" d="M120 66C140 60 170 60 196 70"/><path class="R" stroke-width="1.4" stroke-dasharray="3 2" d="M120 72C140 84 150 96 160 116"/>
<g fill="var(--ink)"><rect x="22" y="20" width="6" height="8"/><rect x="62" y="40" width="6" height="8"/><rect x="60" y="54" width="6" height="8"/><rect x="34" y="72" width="6" height="8"/><rect x="116" y="62" width="4" height="12"/></g>
<g style="font-size:7.5px"><text x="12" y="16">তিলাইয়া</text><text x="72" y="40">মাইথন</text><text x="60" y="72">পাঞ্চেত</text><text x="4" y="88">কোনার</text><text x="96" y="58">দুর্গাপুর ব্যারেজ</text>
<text x="34" y="34">বরাকর</text><text x="4" y="64">দামোদর</text><text x="150" y="64">সেচখাল</text><text x="126" y="118">কলকাতার দিকে →</text></g>
<text x="4" y="108" style="font-size:7.5px">বাঁধের ক্রম: তি-কো-মা-পা</text>`,
w_rwh:`<rect class="bgc" width="200" height="120"/>
<rect x="0" y="80" width="200" height="40" class="L"/><rect x="0" y="104" width="200" height="16" fill="var(--water)" opacity=".7"/>
<path d="M30 40L70 22L110 40Z" fill="var(--bad)" opacity=".7"/><rect x="38" y="40" width="64" height="40" fill="var(--surface)" stroke="var(--ink)"/>
<path class="R" stroke-width="2" d="M108 42H122V84"/>
<rect x="114" y="82" width="20" height="22" fill="var(--muted)"/><rect x="114" y="82" width="20" height="7" fill="#9a8f86"/><rect x="114" y="89" width="20" height="7" fill="#b9ad9f"/><rect x="114" y="96" width="20" height="8" class="S"/>
<g fill="var(--river)"><text x="40" y="14" style="font-size:12px">💧 💧 💧</text></g>
<path class="A" d="M124 104V114"/>
<g style="font-size:7.5px"><text x="140" y="80">বোল্ডার</text><text x="140" y="91">নুড়ি</text><text x="140" y="102">মোটা বালি</text><text x="4" y="114">ভৌমজলস্তর (অ্যাকুইফার) ভরে</text><text x="126" y="40">ছাদের জল পাইপে</text></g>
<text x="4" y="76" style="font-size:8px">বাড়ি</text>`,
w_check:`<rect class="bgc" width="200" height="120"/>
<path class="L" d="M0 20L200 100V120H0Z"/>
<path class="W" d="M34 36L60 46L60 40Z"/><path class="W" d="M84 56L110 66L110 60Z"/><path class="W" d="M134 76L160 86L160 80Z"/>
<g fill="var(--land2)"><rect x="60" y="38" width="5" height="12"/><rect x="110" y="58" width="5" height="12"/><rect x="160" y="78" width="5" height="12"/></g>
<path class="A" d="M40 70V84"/><path class="A" d="M92 88V100"/><path class="A" d="M140 104V114"/>
<g style="font-size:8px"><text x="70" y="22">পরপর ছোট বাঁধ (চেক ড্যাম)</text><text x="4" y="96">জল আটকে</text><text x="4" y="106">মাটিতে ঢোকে ↓</text></g>`,
});
