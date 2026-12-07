SFW 2.0 — STEP 53 WEB / PWA UPDATE
Developer: VibeX App Solutions

IMPORTANT — BEFORE DEPLOYING
1. Current GitHub Pages website ZIP / repository and browser Saved Drafts BACK UP කරන්න.
2. Saved Drafts Manager > Export Backup File මගින් JSON backup එකක් ගන්න.
3. ZIP ගොනුව Extract කර එහි ඇතුළත තිබෙන files + folders GitHub Pages repository root එකට upload/replace කරන්න.
4. Upload කිරීමෙන් පසු browser reload කරන්න. PWA icon/JS cache පරණ නම් installed PWA එක restart කරන්න.
5. මුලින් test quotation එකක් (RD 30+) මත අලුත් numbering නීති පරීක්ෂා කරන්න.

WHAT'S NEW
- Job Tracker මුල් screenshot format එකට ගැළපෙයි: RD No, Customer, Job Date, PO/PR, Quot No, Order Qty, Delivery Qty, Complete Date, Advance, Paid, Complete, Price.
- Job Tracker read-only. Paid සහ Complete ticks පමණක් වෙනස් කළ හැකියි.
- Advance field filled නම් percentage එක 'requested' ලෙස පෙන්වයි. එය Paid Rs ලෙස ගණන් නොගනී. Paid checkbox එක true නම් අදාළ Quotation එක Paid ලෙස සලකයි.
- Former Delivered status: D.O. button ACTIVE වෙන්න අවශ්‍ය Delivery Date + D.O. No තිබෙන saved item එක Delivered ලෙස ගනී. 'Delivery Sheet OK' අමතර acknowledgement එකකි.
- Former summary Delivery Qty වලට වෙනම non-deliverable Mould items ගණන් නොවේ.
- RD 30ට අඩු Quotations සහ Step53ට පෙර Save කළ සියලුම Quotations D.O. automatic renumber කිරීමෙන් නිදහස්. ඒවායේ D.O. No වෙනස් කරන්නේ manual editing හරහා පමණි.
- RD 30 හෝ ඉහළ අංකයකින් Step53 තුළ අලුතින් සාදන Quotations සඳහා item D.O. numbers reserve + sequential/group-by-date assignment, manual override, cross-quotation conflict guard, held numbers are never reissued automatically.
- Same-day same-quotation items can share one D.O. number. Other pending items are compacted within that quotation only. Unused numbers remain on held ledger.
- Mould Items editor below Items & Pricing: description, size, L/R side, qty, price, separate Add/Delete, no delivery date, no D.O., no Original Former qty.
- Mould items appear as normal priced sheet lines beneath a small 'Mould' heading on Quotation/Invoice A4 and add to total.
- WORKSPACE > Mould Items shortcut; matched sidebar colors and chevron-style collapse arrows.
- Mobile WORKSPACE and Quotation Job Tracker bottom buttons have matching height and aligned row.

HOW TO USE MOULD
- Items & Pricing: ordinary formers / deliverable items.
- Mould Items: only for items that do not need a delivery order. Add/Delete as needed.
- Save the quotation. Mould rows return when you open that quotation again.
- Mould items count towards financial Total, but do not change Former Delivery Qty.

DATA PROTECTION / LIMITATIONS
- No existing quotation is rewritten by uploading the static web app. Migration of existing saved records is not performed.
- The version flag 'sfwDoAutoV53' is stored only in NEW Step53 job records. Older records without it are protected from automatic renumbering.
- Delivery numbers and ledger use browser/localStorage + saved drafts. Multiple simultaneous devices do NOT have a transactional global reservation. Backup and sync records before switching devices.
- Older duplicate numbers entered manually may still trigger existing duplicate-document warnings when saving.
- Changing a confirmed D.O. remains restricted: undo acknowledgement before changing it in newly-created auto-numbered jobs.
- Advance percentages are requested amounts, not confirmed payment. Paid Rs is calculated from Paid checkboxes, as before.
- Cloud features and live GitHub Pages require further end-to-end device tests.

TESTS: JS syntax, synthetic RD29/legacy RD45/manual edit, RD30 auto/group/held/manual non-first, mould totals/sheet/save/re-open, tracker advance/active D.O., mobile button geometry 320-768 px, ZIP integrity.
