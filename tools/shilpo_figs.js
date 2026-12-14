// simple labelled diagrams for ভূগোল Chapter 7 (ভারতের শিল্প); chapter cards use them through their "f" key
Object.assign(F,{
sh_pure:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">কাঁচামাল → পণ্য: ওজন কি কমে?</text>
<g style="font-size:7.5px">
<text x="6" y="30" style="font-weight:700">বিশুদ্ধ (তুলো)</text>
<g fill="#fff" stroke="#aaa" stroke-width=".6"><circle cx="20" cy="48" r="8"/><circle cx="28" cy="44" r="7"/><circle cx="34" cy="50" r="7"/></g>
<path class="A" d="M48 48H66"/><rect x="72" y="38" width="26" height="20" rx="2" fill="#7FA7D9"/>
<text x="6" y="70">১ কেজি → ১ কেজি কাপড়</text><text x="6" y="80">পণ্যসূচক ≤ ১</text>
<path d="M104 22V112" stroke="var(--muted)" stroke-dasharray="2 2"/>
<text x="110" y="30" style="font-weight:700">অশুদ্ধ (আকরিক লোহা)</text>
<g fill="#8B4A2B"><path d="M112 40l12-4 10 6-4 12-14 2z"/><path d="M128 52l10-2 6 8-8 6-8-4z"/></g>
<path class="A" d="M150 50H166"/><rect x="170" y="46" width="18" height="6" rx="1" fill="#8A8F98"/>
<text x="110" y="70">৪.৫ টন → ১ টন ইস্পাত</text><text x="110" y="80">পণ্যসূচক > ১</text>
<text x="6" y="96" style="fill:var(--ok)">যে-কোনো জায়গায়:</text><text x="6" y="106" style="fill:var(--ok)">অস্থাণু শিল্প</text><text x="110" y="96" style="fill:var(--bad)">খনির কাছে:</text><text x="110" y="106" style="fill:var(--bad)">স্থাণু শিল্প</text>
</g>`,
sh_steel:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">১ টন ইস্পাত = প্রায় ৪.৫ টন কাঁচামাল</text>
<g style="font-size:7.5px">
<rect x="6" y="22" width="56" height="16" rx="3" fill="#8B4A2B"/><text x="10" y="33" style="fill:#fff">আকরিক লোহা</text>
<rect x="6" y="42" width="56" height="16" rx="3" fill="#333"/><text x="10" y="53" style="fill:#fff">কোক কয়লা</text>
<rect x="6" y="62" width="56" height="16" rx="3" fill="#D8D2C2"/><text x="10" y="73">চুনাপাথর, ডলো</text>
<rect x="6" y="82" width="56" height="16" rx="3" fill="#7A6E9C"/><text x="10" y="93" style="fill:#fff">ম্যাঙ্গানিজ</text>
<path class="A" d="M64 30L98 54"/><path class="A" d="M64 50L98 58"/><path class="A" d="M64 70L98 62"/><path class="A" d="M64 90L98 66"/>
<path d="M104 96V34l10-12h16l10 12v62z" fill="#9A9EA6"/><path d="M110 96V80h24v16z" fill="#F08C2E"/><text x="108" y="58">বাতচুল্লি</text>
<path class="A" d="M144 82H164"/><rect x="168" y="76" width="26" height="10" rx="2" fill="#5E6873"/><text x="152" y="98">১ টন ইস্পাত</text>
<text x="150" y="30" style="font-size:7px">জল + বিদ্যুৎ</text><path class="R" d="M160 34V44" style="stroke-width:1.4"/>
</g>`,
sh_ruhr:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">দুর্গাপুর = ভারতের রুঢ় (দোলক নীতি)</text>
<g style="font-size:7.5px">
<rect x="8" y="28" width="52" height="22" rx="4" fill="#333"/><text x="12" y="38" style="fill:#fff">রানিগঞ্জ-ঝরিয়া</text><text x="12" y="47" style="fill:#fff">কয়লা</text>
<rect x="140" y="28" width="54" height="22" rx="4" fill="#8B4A2B"/><text x="144" y="38" style="fill:#fff">ময়ূরভঞ্জ-</text><text x="144" y="47" style="fill:#fff">কেওনঝড় লোহা</text>
<path class="A" d="M64 34H136"/><text x="74" y="30">যাওয়া: কয়লা →</text>
<path class="A" d="M136 46H64"/><text x="76" y="58">← ফেরা: লোহা</text>
<rect x="74" y="70" width="52" height="16" rx="3" fill="#9A9EA6"/><text x="80" y="81">দুর্গাপুর</text>
<path class="W" d="M0 96Q50 88 100 94T200 92V100Q150 104 100 102T0 104Z"/><text x="80" y="114">দামোদর নদ</text>
<text x="6" y="70" style="fill:var(--muted)">জার্মানি:</text><text x="6" y="80" style="fill:var(--muted)">রাইন-রুঢ়</text>
<text x="140" y="70" style="fill:var(--muted)">কয়লা ⇄</text><text x="140" y="80" style="fill:var(--muted)">লোরেনের লোহা</text>
</g>`,
sh_manch:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">আমেদাবাদ = ভারতের ম্যাঞ্চেস্টার</text>
<g style="font-size:7.5px">
<rect x="6" y="20" width="90" height="92" rx="6" fill="#9FC3E6" opacity=".5"/><text x="12" y="34" style="font-weight:700">ম্যাঞ্চেস্টার</text>
<text x="12" y="48">আইরিশ সাগরের কাছে</text><text x="12" y="60">ল্যাঙ্কাশায়ার</text><text x="12" y="72">আর্দ্র জলবায়ু</text><text x="12" y="84">বিশ্বের সেরা বয়ন</text><text x="12" y="96">১৭৬০-১৮১৩</text>
<rect x="104" y="20" width="90" height="92" rx="6" fill="#F2D27A" opacity=".6"/><text x="110" y="34" style="font-weight:700">আমেদাবাদ</text>
<text x="110" y="48">খাম্বাত উপসাগরের কাছে</text><text x="110" y="60">গুজরাট</text><text x="110" y="72">আর্দ্র জলবায়ু</text><text x="110" y="84">এশিয়ার সেরা বয়ন</text><text x="110" y="96">১৮১৮-১৯১৮</text><text x="110" y="106">৭২টি কল</text>
</g>`,
sh_down:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">তেল রসায়ন ও অনুসারী শিল্প</text>
<g style="font-size:7.5px">
<rect x="6" y="48" width="40" height="22" rx="4" fill="#333"/><text x="10" y="58" style="fill:#fff">খনিজ তেল</text><text x="10" y="66" style="fill:#fff">ও গ্যাস</text>
<path class="A" d="M48 59H62"/>
<rect x="64" y="44" width="46" height="30" rx="4" fill="#9A9EA6"/><text x="68" y="56">শোধনাগার</text><text x="68" y="66">→ ন্যাপথা</text>
<path class="A" d="M112 52L138 26"/><path class="A" d="M112 56L138 48"/><path class="A" d="M112 62L138 70"/><path class="A" d="M112 66L138 92"/>
<rect x="140" y="18" width="56" height="14" rx="3" fill="#7FA7D9"/><text x="144" y="28">কৃত্রিম তন্তু</text>
<rect x="140" y="40" width="56" height="14" rx="3" fill="#555"/><text x="144" y="50" style="fill:#fff">কৃত্রিম রবার</text>
<rect x="140" y="62" width="56" height="14" rx="3" fill="#E8A33D"/><text x="144" y="72">প্লাস্টিক</text>
<rect x="140" y="84" width="56" height="14" rx="3" fill="#7BAE4C"/><text x="144" y="94">রাসায়নিক</text>
<text x="96" y="112" style="fill:var(--muted)">↑ অনুসারী শিল্প (২য় স্তর)</text>
</g>`,
sh_auto:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">সংযোজন শিল্প: যন্ত্রাংশ জুড়ে গাড়ি</text>
<g style="font-size:7.5px">
<rect x="6" y="22" width="44" height="13" rx="3" fill="#8A8F98"/><text x="10" y="31" style="fill:#fff">ইঞ্জিন</text>
<rect x="6" y="40" width="44" height="13" rx="3" fill="#333"/><text x="10" y="49" style="fill:#fff">টায়ার</text>
<rect x="6" y="58" width="44" height="13" rx="3" fill="#9FC3E6"/><text x="10" y="67">কাচ</text>
<rect x="6" y="76" width="44" height="13" rx="3" fill="#C0502E"/><text x="10" y="85" style="fill:#fff">রং, সিট</text>
<rect x="6" y="94" width="44" height="13" rx="3" fill="#E8A33D"/><text x="10" y="103">ব্যাটারি</text>
<path class="A" d="M52 28L92 58"/><path class="A" d="M52 46L92 62"/><path class="A" d="M52 64L92 66"/><path class="A" d="M52 82L92 70"/><path class="A" d="M52 100L92 74"/>
<path d="M100 80v-12l14-12h36l14 12h14v12z" fill="#2B6CB0"/><circle cx="118" cy="82" r="8" fill="#333"/><circle cx="168" cy="82" r="8" fill="#333"/>
<path d="M118 58h30l10 10h-46z" fill="#9FC3E6"/>
<text x="104" y="104">চেন্নাই = ভারতের ডেট্রয়েট</text>
</g>`,
});
