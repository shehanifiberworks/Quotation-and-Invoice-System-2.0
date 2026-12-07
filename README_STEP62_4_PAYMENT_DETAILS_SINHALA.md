# SFW 2.0 — Step 62.4 Payment Details (08 December 2026)

මෙය Step 62.3 Web App/PWA සංස්කරණය මත සකස් කරන ලද **සම්පූර්ණ** Web App යාවත්කාලීන ZIP එකකි.

## නව වෙනස්කම්

1. WORKSPACE → **Order Sheet Print** නම **Payment Details** ලෙස වෙනස් කර ඇත. අදාළ A4 Order Sheet Preview/Print ක්‍රමය එහිම පවතී.
2. RD No එකකට එක් Payment Received Date තෝරා **Confirm Paid** කළ හැකිය. එම RD එකට අයත් Saved Quotation සහ Invoice records වල paid flag, paidDate, PAID Status Seal සහ Payment Metadata / Job Tracker වාර්තා එකවර යාවත්කාලීන වේ.
3. සියලු Former/Mould Items Complete නොවූ RD එකකට Paid තහවුරු කරන විට විශේෂ Warning එකක් සමඟ ප්‍රධාන SFW Offline Password ඉල්ලා සිටී. වැරදි Password එකකින් ගෙවීම තහවුරු නොවේ.
4. Paid Date වැරදුනොත් **Update Date** කළ හැකිය. Incomplete Job වල මේ වෙනසටත් Password අවශ්‍ය වේ.
5. වැරදි ලෙස Paid කළ Status **Undo** කළ හැකිය; Undo සඳහා Offline Password අනිවාර්යයි. Auto-generated PAID Seal ඉවත් කර, අදාළ document එකේ පෙර තිබූ Status Seal එක තිබුණේ නම් එය නැවත තබයි. මෙය Worker Bank Payment transaction reversal එකක් නොවේ.
6. Job Tracker එකේ Paid checkbox ඉවත් කර **Paid/Unpaid** තත්ත්වය පමණක් පෙන්වයි. Paid වූ Job මුදලේ `Rs ...` Text එක රතු පැහැයෙන් දිස්වේ.
7. Dark Mode shortcut එක WORKSPACE එකේ **Logout / Lock** බොත්තමට කෙලින්ම ඉහළින් තබා ඇත.
8. තෝරාගත් Orders සඳහා A4 Landscape, පිටුවකට RD rows 35, Order Year headings, Paid Date, Paid/Complete/Pending colors, Preview සහ Print පහසුකම් රැකගෙන ඇත.

## භාවිතය

1. මුලින් **Export Backup File** සහ, භාවිත කර ඇත්නම්, **Backup Payments** ලබාගන්න.
2. ZIP Extract කර සියලු Files ඔබගේ පවතින Web App repository root වෙත Replace කරන්න. GitHub Pages වෙත deploy කරන්න.
3. Browser Refresh / Reload කර Login වෙන්න.
4. WORKSPACE → **Payment Details** වෙත යන්න.
5. RD අංකය සොයා **Received date** දමා **Confirm Paid** කරන්න. Incomplete Orders සඳහා Warning සහ Offline Password තහවුරු කරන්න.
6. දකුණුපස A4 Preview එකෙන් Paid Date සහ Row Status පරීක්ෂා කර **Print A4 / Save PDF** කරන්න.
7. අදාළ Saved Quotation/Invoice නැවත විවෘත කළ විට PAID Seal, Job Tracker එකේ Paid label සහ රතු Rs amount පරීක්ෂා කරන්න.

## දත්ත ආරක්ෂාව හා සීමාවන්

- Paid Confirm කිරීම **පාරිභෝගික Order එකේ සම්පූර්ණ මුදල ලැබුණු බවට තහවුරු කිරීමකි**. මෙය Worker Payments module එකේ Bank Transactions හෝ Worker Personal Payments ලෙස සටහන් නොවේ. ඒවා වෙනම Ledger එකක් වන නිසා වෙනස් නොකරන ලදී.
- ප්‍රධාන Offline PIN ක්‍රමය Browser-local password check එකකි. මෙය server-side financial authorization එකක් නොවේ.
- එකම RD අංකය යටතේ ඇති Saved Quotation/Invoice දෙකටම Paid Date හා auto PAID Seal යොදයි. RD අංකය අර්ථවත් ලෙස එකම Order එකකට පමණක් භාවිත කරන බව උපකල්පනය කර ඇත.
- Cloud Sync භාවිත කරන්නේ නම් Browser එකේ තහවුරු කළ වෙනස Cloud වෙත යාමට online connection සහ සක්‍රිය/සාර්ථක sync අවශ්‍යයි; Local Confirm සාර්ථක වූ බව Cloud Confirm වූ බවක් නොවේ.
- A4 Print එකේ Rows 35ක් ගැළපෙන නිසා දිගු Item Descriptions කෙටි වී පෙනෙන්න පුළුවන්.
- Print Preview පරීක්ෂණය සඳහා synthetic/test jobs භාවිත විය. ඔබගේ Live GitHub Pages/Google Sheets account එක තුළ end-to-end පරීක්ෂාව තවම සිදු කර නැත.

## තාක්ෂණික පරීක්ෂණ

- JavaScript syntax check: Passed (external JS + main embedded JS).
- Simulated browser UI: Paid / Incomplete Password denied / Correct Password confirmed / Update Date / Undo Paid / A4 Paid Date / Tracker read-only status: Passed.
- Quotation සහ Invoice දෙකට seal/paid metadata saved වන බව තහවුරු කර ඇත.
- කලින් තිබූ අනෙකුත් Main App, Worker Payments සහ Cloud code වෙනස් නොකළා.
