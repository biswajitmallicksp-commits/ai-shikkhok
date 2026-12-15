// simple labelled diagrams for ভূগোল Chapter 8b (ভারতের পরিবহণ ও যোগাযোগ)
Object.assign(F,{
t_modes:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">পরিবহণের পাঁচ মাধ্যম</text>
<g style="font-size:7.5px" text-anchor="middle">
<rect x="70" y="18" width="60" height="14" rx="4" fill="#2B6CB0"/><text x="100" y="28" style="fill:#fff">পরিবহণ</text>
<path class="K" d="M100 32V40M20 40H180M20 40V46M60 40V46M100 40V46M140 40V46M180 40V46" style="stroke-width:.8"/>
<text x="20" y="56" style="font-size:12px">🚆</text><text x="20" y="68">স্থলপথ</text><text x="20" y="78" style="font-size:6.5px">সড়ক, রেল</text>
<text x="60" y="56" style="font-size:12px">🚢</text><text x="60" y="68">জলপথ</text><text x="60" y="78" style="font-size:6.5px">নদী, সমুদ্র</text>
<text x="100" y="56" style="font-size:12px">✈️</text><text x="100" y="68">আকাশপথ</text><text x="100" y="78" style="font-size:6.5px">দ্রুততম</text>
<text x="140" y="56" style="font-size:12px">🛢️</text><text x="140" y="68">নলপথ</text><text x="140" y="78" style="font-size:6.5px">তেল, গ্যাস</text>
<text x="180" y="56" style="font-size:12px">🚡</text><text x="180" y="68">রজ্জুপথ</text><text x="180" y="78" style="font-size:6.5px">পাহাড়ে</text>
<text x="100" y="98" style="font-size:7px">সবচেয়ে সস্তা: জলপথ · সবচেয়ে দামি: আকাশপথ</text>
<text x="100" y="110" style="font-size:7px">রেলপথ = ভারতের জীবনরেখা</text></g>`,
t_roadrail:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">সড়ক বনাম রেল: দূরত্ব বাড়লে খরচ</text>
<path class="K" d="M24 100H190M24 100V22" style="stroke-width:.8"/>
<path d="M24 74L190 36" stroke="#C2412D" stroke-width="2.5" fill="none"/>
<path d="M24 52L190 62" stroke="#2B6CB0" stroke-width="2.5" fill="none"/>
<g style="font-size:7.5px"><text x="150" y="32" style="fill:#C2412D">সড়ক</text><text x="150" y="72" style="fill:#2B6CB0">রেল</text>
<text x="80" y="112">দূরত্ব →</text><text x="27" y="28">↑ খরচ</text>
<text x="28" y="90" style="font-size:7px">কাছে: সড়ক সস্তা</text><text x="118" y="90" style="font-size:7px">দূরে: রেল সস্তা</text></g>`,
t_gq:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">সোনালি চতুর্ভুজ ও দুই করিডর</text>
<g style="font-size:7.5px">
<path d="M90 30L40 66L84 104L150 58Z" fill="none" stroke="#D4A017" stroke-width="3"/>
<path d="M86 20L90 30L96 52L88 72L84 104L80 114" fill="none" stroke="#2E7D32" stroke-width="1.8" stroke-dasharray="4 2"/>
<path d="M30 58L96 52L182 44" fill="none" stroke="#6A1B9A" stroke-width="1.8" stroke-dasharray="4 2"/>
<circle cx="90" cy="30" r="3" fill="#333"/><text x="94" y="28">দিল্লি</text>
<circle cx="40" cy="66" r="3" fill="#333"/><text x="12" y="76">মুম্বই</text>
<circle cx="84" cy="104" r="3" fill="#333"/><text x="90" y="108">চেন্নাই</text>
<circle cx="150" cy="58" r="3" fill="#333"/><text x="154" y="66">কলকাতা</text>
<circle cx="96" cy="52" r="3" fill="#E65100"/><text x="100" y="48" style="fill:#E65100">ঝাঁসি</text>
<text x="122" y="22" style="fill:#2E7D32">উ-দ NH44</text><text x="150" y="38" style="fill:#6A1B9A">পূ-প NH27</text>
<text x="4" y="26" style="fill:#9A7400">সোনালি ৫,৮৪৬ কিমি</text>
<text x="118" y="90" style="font-size:7px">চেন্নাই-কলকাতা দীর্ঘতম</text><text x="20" y="96" style="font-size:7px">মুম্বই-চেন্নাই</text><text x="20" y="104" style="font-size:7px">ক্ষুদ্রতম</text></g>`,
t_ports:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">দুই উপকূলের বন্দর</text>
<path class="L" d="M60 18L140 18L150 40L130 70L104 112L96 112L70 70L52 40Z"/>
<g style="font-size:7px"><g fill="#C2412D"><circle cx="54" cy="40" r="2.5"/><circle cx="62" cy="56" r="2.5"/><circle cx="66" cy="64" r="2.5"/><circle cx="78" cy="84" r="2.5"/><circle cx="92" cy="104" r="2.5"/></g>
<text x="4" y="36">কান্ডালা: শুল্কমুক্ত</text><text x="4" y="52">মুম্বই: বৃহত্তম</text><text x="4" y="62">নভসেবা: হাইটেক</text><text x="4" y="80">মার্মাগাঁও: লোহা</text><text x="4" y="100">কোচি: আরবের রানি</text>
<g fill="#2B6CB0"><circle cx="146" cy="36" r="2.5"/><circle cx="140" cy="48" r="2.5"/><circle cx="132" cy="64" r="2.5"/><circle cx="114" cy="92" r="2.5"/><circle cx="104" cy="108" r="2.5"/></g>
<text x="150" y="32">কলকাতা:</text><text x="150" y="40">প্রাচীনতম</text><text x="145" y="52">পারাদ্বীপ:</text><text x="145" y="60">গভীরতম</text><text x="136" y="72">বিশাখা: স্বাভাবিক</text><text x="118" y="92">চেন্নাই: দক্ষিণে বড়</text><text x="108" y="112">তুতিকোরিন</text></g>`,
t_pipe:`<rect class="bgc" width="200" height="120"/>
<text x="6" y="12" style="font-size:8.5px">নলপথ (পাইপলাইন)</text>
<path class="L" d="M0 70H200V120H0Z"/>
<rect x="0" y="82" width="200" height="8" rx="4" fill="#8A8F98"/><rect x="0" y="84" width="200" height="4" fill="#333" opacity=".5"/>
<g class="A"><path d="M30 78H70"/><path d="M120 78H160"/></g>
<g style="font-size:7.5px"><text x="8" y="30">HBJ: হাজিরা-বিজয়পুর-জগদীশপুর</text><text x="8" y="40" style="fill:var(--muted)">দীর্ঘতম গ্যাস পাইপলাইন</text>
<text x="8" y="52">নাহারকাটিয়া-নুনমাটি-বারাউনি: প্রাচীনতম</text><text x="8" y="62">কান্ডালা-ভাতিন্ডা: দীর্ঘতম তেলের</text>
<text x="8" y="104">মাটির নিচে · সারা বছর · কম খরচ · দূষণ কম</text></g>`,
});
