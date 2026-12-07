SFW 2.0 — STEP 54 WEB/PWA RELEASE
Developer: VibeX App Solutions
Date: 2026-12-07

01. DEPLOY
- Export Backup File කරන්න (Saved Quotations සහ Auto Drafts ඇතුළුව).
- මෙම ZIP ගොනුව Extract කර එහි සියලුම ගොනු GitHub Pages repository root එකට Upload/Replace කරන්න.
- Browser/PWA update කිරීමට site එක නැවත load කරන්න. PWA එකට පැරණි cache තිබුණොත් app එක වසා නැවත විවෘත කරන්න.
- පරණ saved records migrate කර overwrite කරන්නේ නැහැ. Backup file එක වෙනම සුරකින්න.

02. CHANGES
- Mould items තිබෙන quotation සහ invoice sheet එකේ TERMS & CONDITIONS යටතේ “Mould items are not for delivery.” පෙන්වයි. Editor Terms area එකේ notice පෙන්වන්නේ නැහැ.
- Invoice හි NOTICE / NOTES ශීර්ෂය TERMS & CONDITIONS කර තිබේ.
- Settings > Quotation TERMS & CONDITIONS සහ Invoice TERMS & CONDITIONS වෙන වෙනම Edit/Add කළ හැකියි. පැරණි notes data key අඛණ්ඩව භාවිතා වේ.
- Show in Quote checkbox අලුත් docs සඳහා default ON; පරණ saved docs වල තෝරාගැනීම රැකේ.
- Dashboard සහ Job Tracker දෙකම saved manuals + meaningful auto drafts එකම quotation දෙවරක් නොගණන් කර ලැයිස්තුගත කරයි. Dashboard Auto Draft badge එකෙන් එවැනි record හඳුනාගන්න.
- Tracker Complete checkbox ඉවත්; මුල් Quotation item DO status මත, හෝ explicit manually overridden Complete Date මත Complete/Pending result ගණනය වේ.
- Quotation TERMS අසල Advance Received (Rs) input එකක් එකතු කර තිබේ.
- Advance request % සහ සැබවින් received amount Tracker එකේ පෙන්වයි. අදාළ RD එකේ Invoice Advance Amount ද සැලකේ; එකම advance ගෙවීම දෙවරක් නොගණන් කිරීමට greatest received value භාවිතා වේ.
- Paid checkbox ON නම් full job amount paid; නැතිනම් received advance පමණක් Paid Rs ගණනයට එක් කරයි. Remaining Pending Rs = Total - Paid.
- Quotation / Invoice number manual edit කළ හැක; original No සහ suggested next No සහිත confirmation warning එකක් ඇත. Cancel කළ විට original No යළි ගනී.
- New Quotation number = highest manually saved numeric quotation/invoice number + 1. සුරැකි අංක නොමැති විට Settings starting number භාවිත වේ. Settings තුළ අලුතින් explicitly set කරන starting minimum එක පමණක් saved max+1 ඉක්මවා යා හැකියි.
- Preview, reopen, reload, clear, unsaved auto draft සහ new dialog පෙන්වීමෙන් next-number counter increase නොවේ.
- දැනටමත් Save කර ඇති Quotation/D.O. අංක ස්වයංක්‍රීයව වෙනස් නොවේ.

03. LIMITATIONS
- Cloud sync නොකළ දුරකථනයක/PC එකක වෙනත් browser එකේ සුරැකි quotations ස්වයංක්‍රීයව ගණන්ගත වන්නේ නැහැ. Cloud Sync button භාවිතයෙන් download කළ පසු වෙනත් උපාංගයේ records ගණන්ගත වේ.
- Cross-device simultaneous quotation numbering සඳහා server-side locked allocator අවශ්‍යයි; browser local highest+1 alone cannot prevent concurrent duplicates.
- Manual quotation/invoice duplicate number validation remains in place upon Save.
- මේ ZIP එක Web/PWA සඳහා පමණයි. Windows Electron/EXE සහ Android APK නැවත build කර නැහැ.

04. TESTS
- Node.js syntax checks on all custom JS and inline main JS — PASS.
- Browser DOM test (sandbox in-memory storage, no live web navigation) — PASS for: merged/manual/auto counts, dashboard 3 quotations + 1 invoice, automatic complete/pending, received payment ledger, quote/invoice mould sheet notice, terms headings, qno warning cancel, default Show in Quote.
- Node.js unit tests — PASS for: de-duplicate saved + auto drafts, highest saved number, numeric increments only after saved, explicit settings minimum, delivery completion, invoice advance joins.
- ZIP integrity and required file presence — PASS.
- Live GitHub Pages, real iPhone, real Android and real Windows runtime were not tested here.
