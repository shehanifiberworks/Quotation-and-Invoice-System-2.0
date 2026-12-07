# SFW Step 62.3 — Main Quotation Sync / Worker Date Fix

1. Main SFW හි සියලු Saved/Auto Draft Former/Mould Items මකා දැමූ විට Worker Payments active list එකද හිස් වෙයි. පැරණි paid items සහ bank receipts `Archived records` තුළ සුරැකේ. Unlinked old records ද read-only archive හි රැඳේ.
2. `↻ Sync Quotations` බොත්තම දැන් Main SFW හි දැනට තිබෙන items 0ක් වුණත් සංහිඳියා කරයි. Active count 0 ලෙස පෙන්වයි. ස්වයංක්‍රීය iframe storage sync, reopen sync සහ focus sync රැකගනී.
3. Worker Payments table එකට RD No, Quotation No, Order Date (වෙන් වෙන් columns) එකතු කළා. Date පෙන්වන්නේ saved quotation එකේ `date` field එකෙන්, අනුමාන කරන්නේ නැහැ.
4. Main Workspace A4 Order Sheet: `Order Date` සහ `Quotation No` columns. එක RD එකට row එකක්, A4 Landscape එකක rows 35ක්, වසර අනුව heading සහ print selection යන නියමිත දේවල් රැකගෙන ඇත.
5. Main Invoice/Quotation, Worker payment calculations, authentication, cloud sync logic වෙනස් කර නැහැ. Main deletion action එකෙන් Worker frame එකට sync notification එකක් පමණක් එක් කර ඇත.

**Update:** මුලින් SFW `Export Backup File` සහ `Backup Payments` ගන්න. ZIP සම්පූර්ණයෙන් upload කරන්න. පරණ service-worker cache තිබේ නම් reload කරන්න.

**වැදගත්:** Main app එකේ quotation මැකීමෙන් Worker Payment ඉතිහාසය කිසිවිටෙක මකා නොදමයි. Cloud එකේ කලින් මකා නොදැමූ quotation තවම තිබේ නම් cloud restore එකෙන් නැවත යා හැකියි. ඒ නිසා cloud deletion තත්ත්වය පරීක්ෂා කළ යුතුයි.
