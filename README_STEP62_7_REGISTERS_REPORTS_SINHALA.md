# SFW 2.0 — Step 62.7 (Sinhala Update Guide)

## මූලික වෙනස්කම්

### Main WORKSPACE → Payment Details
- PR No + Job description (screen එකේ උපරිම අකුරු 60; hover කිරීමෙන් සම්පූර්ණ නම) සහ Payment Received Date + Confirm Paid / Undo එකම desktop row එකක පෙන්වයි.
- Status filters: All Status, Pending Job, Complete Job, Paid, Nonpaid.
- Year picker එකෙන් වසර කිහිපයක් තෝරාගන්න. තෝරාගත් Orders කාලානුක්‍රමයෙන් යොදා, වසර සීමාවකින් A4 පිටු වෙන වෙනම නොකරයි.
- වසර 2025 සහ 2026 දෙකම තිබේ නම් heading එක `2025 - 2026`; 35 RD rows per A4 landscape page.
- Incomplete Job එක Paid කරන විට Offline Password/Warning සහ Document PAID Seal නීති පෙර ආකාරයෙන්ම තබා ඇත.

### Main WORKSPACE → Quotation & Invoice Sheets
- Register දැන් Main App එක තුළම විවෘත වේ (නව browser tab එකක් නැහැ).
- Preview එක Register එක තුළම read-only A4 overlay එකක් ලෙස ක්‍රියා කරයි. Cloud refresh අවසන් වන තුරු බලා නොසිට Local Saved Document පළමුව හඳුනාගනී.
- Payment Details button එකෙන් අදාළ RD Payment Details dialog එක Main App තුළ විවෘත කරයි.
- Edit button එකේ පරණ ක්‍රමය සහ Document Save/Delete ක්‍රම වෙනස් කර නැහැ.

### Main WORKSPACE → Production & Worker Payments
- A4 Reports → `Selected RD Jobs (multiple)` තුළ checkbox මඟින් Jobs කිහිපයක් තෝරා Preview/Print කළ හැකියි.
- Month to month → `Bank payment date` හෝ `Quotation order date` අනුව From/To month තෝරාගත හැකියි.
- Job, Bank සහ Monthly A4 reports තුළ Order Date පෙන්වයි.
- Former & Mould Items newest Order Date පළමුව පෙන්වයි.
- Close button එකට Same-origin direct Main App fallback එකක් එක් කළා.
- Saved Worker Payments/Allocations/Reversals data schema හෝ value කිසිවක් පරිවර්තනය කර නැහැ.

## Update කිරීම
1. පරණ App එකෙන් `Export Backup File` සහ Worker Payments → `Backup Payments` ගන්න.
2. මෙම ZIP එක Extract කර **සියලු** files (subfolders ඇතුළුව) ඔබගේ GitHub Pages repository එකේ අදාල ස්ථානවල Replace කරන්න.
3. GitHub Pages deploy වූ පසු Ctrl+Shift+R කර නැවත විවෘත කරන්න. PWA එකට SW cache version `step62-7` යාවත්කාලීන කර ඇත.
4. Workspace → Payment Details, Quotation & Invoice Sheets, Worker Payments A4 Reports විවෘත කර ඔබගේ සැබෑ orders 2-3ක් සමඟ verify කරන්න.
5. Cloud upload/restore වේලාවේ browser එක වසන්න එපා. Google Sheets backend මේ update එකෙන් වෙනස් නොකර ඇත.

## Validation / සීමාව
- Syntax tests (Main, Documents, Worker inline scripts + Order Sheet code): PASS.
- Synthetic data RD 41 → A4 pages 2, mixed year heading `2025 - 2026`: PASS.
- Synthetic worker data multiple RD selection, bank receipt association and two monthly filtering bases: PASS.
- ZIP CRC සහ file inventory: verify before publishing.
- Automated real-browser end-to-end navigation **මෙම runtime එකේ browser policies මගින් අවහිර විය**. Live GitHub Pages/PWA functional testing තවම අවශ්‍යයි.
- Windows EXE සහ Android APK මෙහි rebuild කර නැහැ.
