# SFW 2.0 — Step 62.9 — Regression Fix (සීමිත Patch)

**Base:** Step 62.8 (Step 62.7 පහසුකම් රැකගෙන)

## මේ Update එකේ නිවැරදි කළ දේ

1. **Main Job Tracker → Quotation & Invoice Sheets:** Register iframe එක තමන්ගේ හිස් storage එකේ Jobs 0ක් ලෙස පෙන්වීමෙන් වැළකීමට Main App එකෙන් වත්මන් Saved Jobs snapshot එක postMessage මඟින් සෘජුව ලබාගනී. Main Registry එකම Job Tracker හි මූලාශ්‍රයයි.
2. **Main Job Tracker → Worker Production & Payments:** Main Registry එකෙන් වත්මන් Quotations/Invoices ලබාදී Former/Mould items ගොඩනගයි. පැරණි hidden/deleted keys තිබීම නිසා නව Saved Jobs සැඟවීම වැළැක්වේ.
3. **මුදල් ඉතිහාස ආරක්ෂාව:** Main Job Tracker හි Jobs තිබියදී හිස් Sync snapshot එකක් පැමිණියහොත් Archive/Replacement නවත්වයි. පවතින Worker Payments හා Receipt History අහඹු ලෙස වෙනස් නොකරයි.
4. **Payment Details:** ඉහළ RD list එක compact තබා A4 preview සඳහා Desktop පළල වැඩි කළා (53% list / 47% preview; විශාල තිරවල).
5. **Text 60:** PR No + Description එකම පේළියේ උපරිම අකුරු 60ක්. Full description hover title ලෙස පවතී; source data හෝ print details වෙනස් කර නැහැ.
6. **PWA Cache:** පැරණි JS ගොනු cache එකෙන් නැවත පූරණය වීම වැළැක්වීමට shell cache version අලුත් කර ඇත.

## නියමිතව වෙනස් වූ Files 6

- `index.html` — Register bridge + UI preview width + script cache version
- `documents.html` — Parent snapshot receive; embedded Register එකෙන් Cloud records වෙනම import නොකිරීම
- `sfw-worker-panel.js` — Parent Registry snapshot to Worker
- `worker-payments.html` — Empty/mismatched snapshot guard
- `sfw-order-sheet.js` — PR + Description මුළු display text එක 60කට සීමා කිරීම
- `sw.js` — PWA shell cache version update

**වෙනත් files වෙනස් කර නැහැ.** Worker payment ledger calculations, payment reversals, quote/invoice editor, Job Tracker, paid seal logic, PDF generation, cloud backend ආදිය නොවෙනස්.

## Update කරන්න

1. අනිවාර්යයෙන් **Export Backup File** සහ **Backup Payments** වෙන වෙනම ගන්න.
2. දැනට සාර්ථකව පවතින GitHub Repo copy එකක් Backup කරන්න.
3. **Minimal Patch ZIP** තුළ ඇති files හයම GitHub repository **root** එකට replace කරන්න. සම්පූර්ණ Web App අවශ්‍ය නම් Full ZIP භාවිත කරන්න.
4. GitHub Pages deployment සම්පූර්ණ වූ පසු App එකේ tab වසා නැවත විවෘත කරන්න. `Ctrl + Shift + R` මඟින් hard reload කරන්න. PWA/install app එකක් නම් පැරණි version openව තිබූ tabs වසා cache update වීමට අවස්ථාව දෙන්න.
5. Main Job Tracker හි RD jobs ගණන සහ `Quotation & Invoice Sheets` ගණන සසඳා බලන්න.
6. Worker Payments තුළ `↻ Sync Quotations` ඔබා items පෙන්වනවාද තහවුරු කරන්න. Former/Mould items ගණන RD Jobs ගණනට සමාන විය යුතු නැහැ.
7. **Archived Records/Browser storage Clear/Reset Demo නොකරන්න** — පැරණි Receipts සම්බන්ධ වී තිබිය හැකියි.

## සිදු කළ පරීක්ෂණ

- Main Registry හි Jobs 13 සහ Historical hidden records 13ක් සමඟ Parent Worker Snapshot 13 Documents → 13 Former Items සාර්ථකයි.
- Register iframe තුළ වෙනම Jobs 0 වුණත් Parent Snapshot Jobs 13 ලැබූ විට 13 පෙන්වීම සාර්ථකයි.
- Main Snapshot 0 වූ විට Register Active 0 වන බව තහවුරු කළා.
- Main Job Tracker හි Jobs 13ක් තිබියදී Worker වෙත empty snapshot එකක් පැමිණි විට පැරණි Payments Archive නොකිරීම පරීක්ෂා කළා.
- JavaScript syntax හා changed-files diff පරීක්ෂා කළා.

**සීමාව:** සැබෑ GitHub/PWA Browser navigation මෙම පරිසරයේ අවහිර වූ නිසා ඔබගේ live Google Sheets account සහ App එකේ end-to-end browser test සම්පූර්ණ කළේ නැහැ. මේවා **synthetic JS tests**; ඔබගේ සැබෑ Job records හෝ ගෙවීම් data භාවිත කර නැහැ.
