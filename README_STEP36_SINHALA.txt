SFW Quotation and Invoice System — Step 36
Original Step 24 + Right-side Workspace (2026-12-06)

මෙහි මුල් Step 24 වෙබ් අඩවිය පදනම් කරගෙන අමතර WORKSPACE Panel එකක් පමණක් එක් කර ඇත.

එක් කළ දේ:
1. Desktop එකේ දකුණට WORKSPACE Panel එක.
2. Workspace links: Quotation Details, Items & Delivery, Saved Drafts & Recovery.
3. Tools: Quotation Details Settings, Quotation & Invoice Register, Document Dashboard.
4. Quick Actions: Cloud Setup Status, Dark Mode, Dashboard, New, Save.
5. Clear Details (confirmation සහිත): Order Date, Complete Date, Customer, Address, PR No, RD No, Quotation/Invoice No සහ Subject පමණක් හිස් වේ.
   එයින් Items, Delivery Orders, Terms, Stamp සහ Saved Drafts List Delete නොවේ.
6. Mobile: පහළ Workspace බොත්තම මගින් Panel එක විවෘත කළ හැකියි.

වෙනස් නොකළ දේ:
- පවතින Quotation/Invoice Header රූප සහ මුල් A4 Print Layout.
- මුල් Form Input Labels, Item fields, Delivery Order, pricing/tax සහ signature.
- docs register (documents.html) සහ Cloud Sync (cloud/cloud-client.js) ගොනු.
- දැනට තිබූ Save, Draft, Undo/Redo, PDF/JPG Export ලොජික්.

Update කර ඇති එකම පැරණි ගොනුව: index.html (sidebar assets සම්බන්ධ කිරීම, anchors සහ markup එකතු කිරීම පමණයි).
අලුත් ගොනු: sfw-workspace.css, sfw-workspace.js.

Install/Hosting:
- ZIP එක Extract කරන්න.
- index.html, sfw-workspace.css, sfw-workspace.js සහ අනෙකුත් සියලුම ගොනු එකම directory hierarchy එකෙන් තබන්න.
- පළමුව වෙනම Browser එකේ / test Hosting එකක පරීක්ෂා කරන්න.
- GitHub Pages වෙත පළ කිරීමට පෙර පැරණි වෙබ් අඩවිය සහ Saved Drafts Backup තබාගන්න.

TESTS:
- Desktop 1440/1920, Mobile 390 rendering: tested in headless Chromium using inline assets.
- Clear Details input reset + Items retained: tested.
- Dark Mode class toggle: tested.
- A4 print page count mock: 1 page.
- Live Google Cloud and actual mobile device: NOT tested.
