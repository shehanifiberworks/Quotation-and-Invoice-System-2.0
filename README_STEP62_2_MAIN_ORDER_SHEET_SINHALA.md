# SFW 2.0 Step 62.2 — Main Workspace Order Sheet Print

## වෙනස් කළ දේ

- **WORKSPACE → Company & Status Seals** shortcut එක **WORKSPACE → Order Sheet Print** ලෙස වෙනස් කර ඇත.
- Company & Status Seals සංස්කරණ/පුස්තකාලයේ මුල් Settings පහසුකම ඉවත් කර නැත; Settings තුළින් ඒ වෙත ප්‍රවේශ විය හැක.
- Worker Production & Payments page හි පැරණි **Order Sheet Print** button සහ එයට පමණක් අදාළ rendering logic ඉවත් කර ඇත. Worker A4 Payment Reports අනෙකුත් සියලු පහසුකම් නොවෙනස්ය.
- **එක් RD No = එක් print row**. එකම RD හි පරණ/වර්තමාන Quotation versions කිහිපයක් තිබේ නම් නවතම Saved Job එකම report සඳහා භාවිත කරයි (ඇස්තමේන්තු මුදල් දෙවරක් එකතු නොකිරීමට).
- **A4 Landscape / පිටුවකට rows 35**. Year අනුව පිටු වෙන වෙනම කණ්ඩායම් කර heading හි ඒ වසර පෙන්වයි.
- Excel ගොනුව **layout reference** එකක් පමණි. වාර්තාව ඇත්තේ SFW හි දැනට Saved Quotation/Invoice, D.O., Price, Payment status/Advance සහ Mould completion data ඇසුරෙනි.
- **Order Selection + A4 Preview:** RD checkbox තෝරාගැනීම, search, year/status filter, Only filtered, Add filtered, Clear all, Select all.
- **වර්ණ:** Paid = ලා කොළ, Job Complete (not paid) = ලා නිල්, Pending = ලා කහ; completed size (item-level) = කොළ, not confirmed = රතු. යටින් කුඩා legend එකක්.
- Print / Save PDF browser print dialog එකෙන්. Chrome හි Paper Size A4, Orientation Landscape, Background Graphics ON තෝරා ගන්න.

## භාවිතය

1. ප්‍රධාන Web App එක විවෘත කර Login වන්න.
2. **WORKSPACE → Order Sheet Print** තෝරන්න.
3. මුලින් සියලුම RD orders selected. අවශ්‍ය Year/Status පෙරහන් කර **Only filtered** හෝ කැමති checkbox භාවිත කර Select කරන්න.
4. දකුණුපස Print Preview පරීක්ෂා කරන්න.
5. **Print A4 / Save PDF** ඔබන්න.

## දත්ත ආරක්ෂාව සහ වාර්තාවේ සීමාවන්

- මෙම report පහසුකම **read-only** යි. මුල් Quotation, Invoice, Worker Payments, Backup, Google Sheets/Live Sync, Seal Library දත්ත කිසිවක් සංස්කරණය නොකරයි.
- RD අංකයක් නැති Saved Draft/Invoice එකට ස්ථිර RD row එකක් ලබාගත නොහැකි නිසා Order Sheet list එකට එක් නොවේ.
- Mould completion සඳහා matching Worker Payments record හි manually confirmed status තිබේ නම් එය කියවයි; නොමැති නම් Complete ලෙස උපකල්පනය නොකරයි.
- Size අංක වෙන වෙනම complete කළ බව SFW data model හි සුරැකෙන්නේ නැති නම් එක් Item එකේ සියලු Size අංක සඳහා එම Item එකේ D.O./Production status පෙන්වයි.
- Paid amount = Job Tracker එකේ Paid flag එකට අනුව සම්පූර්ණ order amount, එසේ නොමැති නම් recorded advance amount (පවතින fields අනුව). තහවුරු නොකළ ගෙවීම්වලට මුදල් අනුමාන නොකරයි.
- එකම RD අංකය අඩංගු එකිනෙකට වෙනස් බහුවිධ Quotations තිබේ නම් නවතම Saved Version එක භාවිත කරයි; versions දෙකේ මිල එකතු නොකරයි.
- Rows 35ක් එක් A4 පිටුවකට සැකසීම සඳහා අකුරු compact කර තිබේ; දිගු Description/Size සටහන් printed cell පළලට සීමා විය හැක. සම්පූර්ණ Original Document එකේ එම තොරතුරු නොවෙනස්ව තිබේ.
- Cloud behavior ඇතුළු පවතින පහසුකම් මෙම Step එකෙන් වෙනස් කර නැත.

## Update

Update කිරීමට පෙර පවතින App එකේ **Export Backup File** ලබාගන්න. ZIP එක Extract කර GitHub Pages repository හි root එකට සියලු files upload/replace කරන්න. Cache update (service worker) සඳහා reload කිරීම හෝ browser tab close/open කිරීම කරන්න.

## පරීක්ෂණ

- Synthetic Browser test: 40 saved jobs, RD duplicate collapse, year filters, select/clear, 35-row pages.
- Chromium A4 Landscape PDF: 35+2+3 year-wise rows across 3 pages; no extra page.
- JavaScript syntax + ZIP integrity checks; සැබෑ user cloud data සමඟ production end-to-end තහවුරු කිරීම තවම අවශ්‍යයි.
