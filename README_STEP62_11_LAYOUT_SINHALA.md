# SFW 2.0 — Step 62.11 Payment Details Preview Layout Patch

මෙය **Step 62.10** Web App එක සඳහා සීමිත Layout Update එකකි. ZIP එකේ තිබෙන Files 3 පමණක් ඔබගේ GitHub Repository **root** එකට Replace කරන්න.

## සිදු කළ වෙනස්කම්
- Desktop Payment Details කවුළුවේ වම්පස RD Orders / Payment Controls සඳහා ආසන්න වශයෙන් 32% සහ දකුණුපස A4 Preview සඳහා 68% පළල.
- A4 Preview පහසුවෙන් දැකීමට popup උස සහ preview paddings සකස් කර තිබේ.
- Order names, Date inputs සහ Confirm Paid / Update Date buttons එකම පේළියේ පෙළගැස්ම රැකේ.
- සාමාන්‍ය A4 Printing ප්‍රමාණය (35 Rows / Landscape), Year/Status filters, Paid Confirm, Password protection සහ බාර ගන්නා දත්ත වෙනස් නොවේ.
- Mobile layout නොවෙනස්. අනෙක් App / Worker Payments / Google Sheets files නොවෙනස්.

## වෙනස් කළ files
1. `sfw-order-sheet.css` — visual layout only.
2. `index.html` — CSS cache query version `6210` -> `6211` පමණි.
3. `sw.js` — PWA offline-shell cache version update පමණි.

`sfw-order-sheet.js` සහ Payment logic **නොවෙනස්**.

## Update
1. `Export Backup File` සහ `Backup Payments` ගන්න.
2. Step 62.10 files දැනට තිබෙන GitHub Repository එකේ backup එකක් ගන්න.
3. ZIP එකේ files තුන repo root එකට Upload / Replace කරන්න.
4. Deploy අවසන් වී browser tabs වසා `Ctrl + Shift + R` කරන්න. PWA app නම් නැවත විවෘත කරන්න.
5. WORKSPACE → Payment Details විවෘත කර desktop එකේ preview size සහ Print A4 යන දෙක පරීක්ෂා කරන්න.

## QA සටහන්
- CSS parser test: OK (no syntax errors).
- `index.html`: එකම stylesheet version reference එක පමණක් වෙනස්.
- `sw.js`: එකම CACHE string එක පමණක් වෙනස්.
- Payment logic JS checksum unchanged.
- මෙම පරිසරයේ Chromium browser screenshot command එක අවහිර වීම නිසා සැබෑ live UI end-to-end test සාර්ථක ලෙස අවසන් කළ නොහැකි විය.

**මෙම Patch එක Step 62.10 version එකට යෙදිය යුතුයි.**
