# SFW 2.0 — Step 62.6 (2026-12-08)

## වෙනස් කළ කොටස්
1. **WORKSPACE → Quotation & Invoice Register** (`documents.html`): Google Sheets ලැයිස්තුව අවසන් වන තෙක් 0 Jobs පෙන්වීම වෙනුවට, මේ උපාංගයේ Saved Quotations සහ Auto Drafts වහාම පෙන්වයි. Cloud Sync background එකේ ධාවනය වේ. Cloud Refresh බොත්තම manual refresh කරයි. Cloud response ලැබෙන විට නවතම Saved records පෙන්වයි; මකා දැමූ records සඳහා තිබෙන deletion markers ගරු කරයි.
2. Register design: compact navy header, Job/Quotation/Invoice/Paid/Pending counts, Search, Tabs, table styling, responsive mobile cards.
3. Register Paid / Paid Date display-only. Confirm or reverse payments securely through **Main WORKSPACE → Payment Details**. Register එක Main App tab එකෙන් විවෘත කළහොත් `Payment Details` බොත්තමෙන් එම RD වෙත යා හැක. වෙනම direct URL එකකින් විවෘත කළහොත් ප්‍රධාන App tab එකට යන ලෙස දැනුම් දෙයි. මෙය incomplete job password guard සහ Quotation/Invoice PAID seal logic bypass වීම වැළැක්වීමට යොදා ඇත.
4. **WORKSPACE → Payment Details**: desktop width වැඩි කර, RD order + Payment Received Date + Confirm Paid/Update/Undo එකම row එකේ. Mobile view හි තිබෙන stacked layout වෙනස් කර නැත.
5. Multiple years select: Year picker එකෙන් වසර කිහිපයක් එක් වර තෝරාගත හැක. Year, Payment Status සහ Search filters ක්‍රියාත්මක කළ විට තෝරා ඇති RD orders සඳහා A4 Preview/Print එකට එම filters **ස්වයංක්‍රීයවම** බලපායි. Filter නැතිනම් සියලුම තෝරාගත් orders print වේ. A4 Landscape, වසර අනුව Heading සහ පිටුවකට උපරිම RD Rows 35 තවම තිබේ.
6. Offline shell cache නව අනුවාදයට යාවත්කාලීන කර ඇත (`sw.js`).

## ආරක්ෂාව සහ වෙනස් නොකළ දේවල්
- Payment Details හි incomplete job confirm warning + offline password guard, saved Quotation/Invoice PAID seal, job tracker updates අඛණ්ඩව පවතිනවා.
- Quotation/Invoice editor, Worker Production & Payments ledger, Bank Payments/History, Cloud backend, Google Sheets credentials, Backup / Restore, Themes හා අනෙකුත් approved module logic වෙනස් කළේ නැහැ.
- Cloud verification එක සැබෑ Google account එක සමඟ මෙහි කළේ නැහැ. Automated browser-based *mock data* tests පමණයි.

## භාවිතය
1. **Main App → Export Backup File** සහ **Worker Payments → Backup Payments** ලබාගන්න.
2. GitHub Pages වෙත නව ZIP එක Extract කර එහි ඇති files replace කරන්න.
3. Ctrl + Shift + R මඟින් Reload කර, `WORKSPACE → Quotation & Invoice Register` විවෘත කරන්න. Saved jobs Cloud එක එන තුරුත් පෙනිය යුතුයි.
4. Payment Details තුළ Year picker එකෙන් වසර එකක් හෝ කිහිපයක් තෝරාගන්න; Paid/Pending filter එක තෝරා Preview සහ Print ලබාගන්න. Selected RD checkboxes තවම භාවිත කළ හැකියි.
5. පැරණි records නැති බවට Browser storage clear, Reset Demo හෝ Delete actions කිසිවක් නොකරන්න.

## පරීක්ෂණ
- Node JavaScript syntax: `index.html`, `documents.html`, `worker-payments.html`, `sfw-order-sheet.js`, `sfw-quotation-registry.js` PASS.
- Browser DOM integration (synthetic fixture): Local saved/auto drafts 3 ක් Cloud පැමිණීමට පෙර පෙන්වීම; delayed cloud job එකක් එකතු වීම; search/filter/tabs PASS.
- Year 2024 + 2026 multiple selection, status Paid filter, preview A4 yearly pagination, manual order selection PASS.
- Desktop RD/payment row height 50 px; Confirm Paid incomplete order wrong PIN rejects, correct PIN updates saved document, payment metadata and seal PASS.
- Live Google Sheets, GitHub Pages, cross-device production E2E: Not tested here.
