# SFW 2.0 — Step 62.5: Worker Quotation Sync Repair

මෙය Step 62.4 **සම්පූර්ණ Web/PWA App** එකේ Worker Production & Payments Sync ගැටලුව පමණක් නිවැරදි කළ නව සංස්කරණයයි.

## සිදු කළ නිවැරදි කිරීම්

1. Worker Payments පිටුව දැන් Main SFW App එකෙන්ම Saved Quotations සහ Auto Drafts දත්ත ආරක්ෂිත same-origin message එකකින් ලබාගනී. Worker iframe එකේ localStorage පමණක් කියවා පරණ/හිස් Jobs පෙන්වීම වැළැක්වෙයි.
2. `↻ Sync Quotations` ක්‍රියා කළ විට Main App වෙතින් නැවත අලුත්ම Jobs ලබාගනී. ප්‍රතිචාරය නොලැබේ නම් දත්ත වෙනස් නොකර පැහැදිලි Error එකක් පෙන්වයි.
3. කලින් මකා දැමූ Job key එකක් නැවත Save කළ විට පරණ deletion marker නිසා එය Worker Payments වලින් සැඟවීම නවතී.
4. Main App එකේ Save කරන අලුත් Saved Job එක Worker Payments වෙත යාවත්කාලීන වීමට පණිවිඩයක් යවයි. තවම autosave වෙමින් තිබූ edit draft එකක් ඇත්නම් ලබාගැනීමට පෙර එය auto-draft store එකට Save කරයි; manual Saved Job ලෙස promote නොකරයි.
5. කලින් Archived වූ Paid Item එකක් නිසා එකම Confirmation එක නැවත නැවත පැමිණීම වැළැක්වෙයි.
6. Main App එකෙන් සියලු Jobs මකා දැමූ විට Worker list එක Active 0 ලෙස පෙන්වයි. **Bank Payment / Allocation History සහ Worker Records මැකෙන්නේ නැත.** ඒවා Archived පවතී.
7. Source තුළ documents තිබුණත් valid Former/Mould item lines (`Description` සහ `Qty > 0`) නැත්නම්, පැරණි Payments/Items අවදානමට පත් නොකර Warning පෙන්වයි.

## Install / Update

1. පරණ Web App එකේ **Export Backup File** සහ Worker Payments පිටුවේ **Backup Payments** දෙකම ලබාගන්න.
2. ZIP එක extract කර GitHub Repository එකේ Web App ගොනු සියල්ල Replace කරන්න. වෙනත් දත්ත/Cloud සැකසුම් මකන්න එපා.
3. Deploy වූ පසු Browser එකේ **Hard Refresh** කරන්න (Windows: `Ctrl + Shift + R`; mobile: App එක වසා නැවත විවෘත කරන්න). පරණ PWA cache එක තවම පෙන්වුණොත් නැවත Reload කරන්න.
4. Main SFW එකට Login වෙලා අවම වශයෙන් එක් Quotation එකක RD, Description, Qty නිවැරදිද බලන්න; **Save** ක්ලික් කරන්න.
5. `WORKSPACE → Production & Worker Payments → ↻ Sync Quotations` ක්ලික් කරන්න. `Source: Main SFW · ... saved/auto quotation documents` ලෙස පෙන්වී, Jobs ලැයිස්තුවට ඇතුළත් විය යුතුයි.
6. කලින් Archived Records සහ Bank Payment History පරීක්ෂා කර බලන්න. **Reset Demo** හෝ browser storage clear කිරීම නොකරන්න.

**සීමාව:** මෙහි `↻ Sync Quotations` කියන්නේ **දැනට විවෘතව තිබෙන Main SFW App එකේ Local Saved Jobs** Worker Payments වෙත ලබාගැනීමයි; Google Sheets වෙතින් Cloud Download කිරීම වෙනම Cloud Sync ක්‍රියාවකි.

## තහවුරු කිරීම

Syntax checks, ZIP check සහ isolated in-browser parent→iframe integration simulation පරීක්ෂා කරන ලදී: Saved Quote import, re-used deleted key, Auto Draft import, delete-all, new-job-after-delete, Archived Payment History retention සහ iframe data view එක නොමැති වුණත් Parent snapshot ලබාගැනීම. ඔබගේ සැබෑ Github Pages deployment එකට හෝ සැබෑ දත්තවලට ප්‍රවේශ නොවූ නිසා live production end-to-end පරීක්ෂා කර නොමැත.
