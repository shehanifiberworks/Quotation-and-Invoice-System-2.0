SFW Quotation and Invoice System 2.0 — STEP 59 WEB / PWA

01. Quotation editor එකේ Advance Received (Rs) box එක ඉවත් කළා.
    Invoice Terms වල Advance Amount field එක Advance Received (Rs) ලෙස නැවත සැලසුම් කර ඇත.
    Invoice balance calculation සඳහා පැරණි inv-advance-amount ID එක තබා ඇත.
    පරණ quotation backup වල තිබෙන historical advance value ඉවත් නොකෙරේ.

02. පරණ Saved Quotation/Invoice Open කර edit කරන විට වෙනස්කම් sfg_auto_drafts_v1 Draft store එකට පමණක් යයි.
    මුල් sfg_all_drafts Saved Record එක Save දෙනතුරු වෙනස් නොවේ.
    Saved Draft Manager එකේ UNSAVED EDIT DRAFT විකල්පය හා Dashboard එකේ Edit Draft පහසුකම ඇත.
    Save කරද්දී same document No/RD පැහැදිලිව පෙන්වයි; duplicate validation හා Offline Password authorization පසුව පමණක් record update/cloud save කරයි.

03. Dashboard, Draft Manager සහ Quotation/Invoice Sheets Register තුළ Delete සඳහා Theme Warning + Offline Password අනිවාර්යයි.
    Cancel හෝ වැරදි Password නම් Delete සිදු නොවේ.
    Cloud Delete කළ පසු එය සාර්ථක වූ බව තහවුරු නොවන්නේ නම් ඒ ගැන warning පෙන්වයි.

04. Desktop Quotation Job Tracker expanded width 474px ලෙස අඩු කළා.
    Desktop closed tracker එක අසල පමණක් A4 Zoom slider: 50% සිට 100%, default 80% of available fit.
    Plus/Minus සහ drag කළ හැකි slider එකකි. Expanded Tracker, Mobile (<901px) හෝ Printing හි Zoom control නොපෙනේ.
    මුල් 210 × 297mm A4 Print/PDF ප්‍රමාණය වෙනස් කර නැහැ.

05. HTML, JS, CSS හරහා පවතින Cloud, Firebase, Job Tracker, QR/Seals, Invoice, Mould, Themes, Mobile files වෙනස් කර නැහැ (ඉහත වෙනස්කම් සහ zoom layout හැර).

Installation:
- පරණ app එකේ Export Backup File භාවිත කර දත්ත backup කරන්න.
- ZIP extract කර සියලුම files GitHub Pages repository root එකට replace/upload කරන්න.
- Cache update සඳහා page reload කරන්න; browser local storage clear කරන්න එපා.
- මුලින් TEST Quotation එකකින් Save/Edit/Delete/Zoom පරීක්ෂා කරන්න.
- Cloud password/URL වෙනස් කර නැත. Real multi-device authorization requires server-side validation.

මෙය WEB/PWA ONLY. EXE/APK නැවත build කළේ නැහැ.
