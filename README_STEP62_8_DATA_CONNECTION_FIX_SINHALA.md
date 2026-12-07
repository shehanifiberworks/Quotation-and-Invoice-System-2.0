# SFW 2.0 — Step 62.8 — Saved Jobs Data Connection Fix

මෙය Step 62.7 මත **සීමිත දෝෂ නිවැරදි කිරීමක්** පමණි. නව UI, Payment/Invoice logic, Cloud backend හෝ Worker Payment schema එකක් නිර්මාණය කර නැත.

## නිවැරදි කළ දෝෂය

- Main App → Job Tracker තුළ Saved Jobs පෙන්වද්දී, `Quotation & Invoice Sheets` හෝ `Worker Production & Payments` තුළ `0 Jobs`/`0 Items` පෙන්වීම.
- පෙර මකා දැමූ Jobs සඳහා ඇති පැරණි `sfg_documents_hidden_v1` entries, ඇත්තටම වර්තමාන `sfg_all_drafts` / `sfg_auto_drafts_v1` තුළ තිබෙන Jobs සැඟවීමට යොදා තිබුණා.
- Register iframe තුළ Main App එකේ දත්ත වෙනුවට iframe storage මත පමණක් රඳා සිටීම.

## මෙම Update එක ක්‍රියා කරන ආකාරය

- Main Saved Job storage එකම Register සහ Worker Sync සඳහා authoritative source ලෙස භාවිත වේ.
- Register iframe එක Main App එක සමඟ same-origin වූ විට එහි registry/storage කියවයි.
- පැරණි hidden/deleted marker එකක්, **තවම Main Saved Store එකේ තිබෙන** Job එකක් අවහිර නොකරයි.
- Cloud වෙතින් delete කළ පැරණි records නැවත ඇතුළත් වීම වැළැක්වීම සඳහා පවතින cloud merge tombstone check එක ඉවත් කර නැත.
- Main Saved Store එකෙන් සැබෑවටම Job එක මකා දමා තිබේ නම් එය Worker Active Items වලින් ඉවත්වෙන අතර පැරණි paid/receipt references Archived records ලෙස රැකේ.

## වෙනස් වූ App Files 5 පමණි

1. `documents.html` — Register load + same-origin main storage.
2. `sfw-worker-panel.js` — Main-to-Worker quotation snapshot.
3. `worker-payments.html` — fallback Main quotation reader.
4. `index.html` — changed iframe/script version URLs only.
5. `sw.js` — PWA shell cache revision only.

අනෙක් Step 62.7 App files සියල්ල byte-for-byte නොවෙනස් වේ.

## පරීක්ෂණ

- Synthetic main Saved Jobs 13 + stale hidden markers 13 → Register Jobs 13, Worker Active Former Items 18.
- Main saved jobs zero → Register 0, Worker active 0, previous archived payment receipt retained.
- Previously deleted key නැවත save කළ RD 23 (6 Formers) → Register 1, Worker Items 6.
- Worker parent snapshot bridge → Jobs 13 පැමිණේ.
- JavaScript syntax and ZIP integrity checks passed.

**සීමාව:** ඔබගේ සැබෑ GitHub Pages සහ Google Sheets ගිණුම භාවිත කර end-to-end පරීක්ෂණය සිදු කර නැත. Browser HTTP navigation මෙම පරිසරයේ අවහිර නිසා iframe integration සම්පූර්ණ click-through පරීක්ෂණය කළ නොහැකි විය. පරීක්ෂණය actual browser engine එකක isolated HTML/JS සහ source bridge tests ලෙස සිදු කර ඇත.

## Update කිරීම

1. ප්‍රධාන App එකෙන් **Export Backup File** ගන්න. Worker Payments → **Backup Payments** ද ලබාගන්න.
2. පළමුව පවතින GitHub Repository එකේ copy/backup එකක් තබාගන්න.
3. **Minimal Patch ZIP** භාවිත කරනවා නම් එහි `index.html`, `documents.html`, `sfw-worker-panel.js`, `worker-payments.html`, `sw.js` පමණක් repository root එකේ Replace කරන්න.
4. සම්පූර්ණ ZIP භාවිත කරන්නේ නම් සියලු folders/files එකම තැන්වලට Replace කරන්න. එහි Step 62.7 අනෙකුත් files වෙනස් වී නැත.
5. GitHub Pages Deploy වූ පසු `Ctrl+Shift+R` හෝ site storage නොමකා App refresh කරන්න; PWA එක නැවත open කරන්න.
6. Job Tracker count, Quotation & Invoice Sheets count සහ Worker Active Items ගණන සසඳා පරීක්ෂා කරන්න. Worker Items ගණන Job count එකට සමාන නොවේ (එක් Job එකක Items කිහිපයක් තිබිය හැකියි).

**කරන්න එපා:** Reset Demo, browser/site data clear, worker data delete, old imported payments overwrite. අලුත් version එක පරීක්ෂා කිරීමට පෙර data මකා දැමීම අවශ්‍ය නැත.
