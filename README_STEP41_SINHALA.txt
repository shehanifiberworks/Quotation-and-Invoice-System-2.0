SFW QUOTATION & INVOICE SYSTEM - STEP 41
=======================================
Based on Step 40. The existing quotation/invoice/DO core, original logo files,
cloud connector, templates and existing passwords remain in place.

NEW FEATURES
------------
1. Main Company Seal: a saved image, width 3.0 to 6.0 cm.
2. Sub / Status Seal: separate from company seal, default width 4.5 cm
   (approximately 40% larger than the Step 40 default of 3.2 cm).
   Presets: COMPLETE, REJECT, PENDING, IN PROGRESS, HOLD, PAID.
   Status text automatically shrinks to fit inside its border.
3. The two seals appear in the centre footer area between QR and Signature.
   A new document clears the status seal but preserves the saved company seal.
4. Theme -> Colours / Text Style / Branding: updates the A4 sheet live.
   Changing a colour or text style auto-enables custom styling.
   Description and Terms/Notice typography are independent; customer and
   reference details retain their original text appearance.
5. A separate Seals tab and a separate Stamps tab in Settings.
6. Existing 'Upload stamp' remains a separate document image, not a seal.
   Uploaded stamps can be named, reused, renamed and removed from the saved
   local Stamp Library; applying a saved stamp updates the active sheet.
7. The Quotation Details Settings window is docked to the existing editor
   column so the A4 sheet on the right remains visible. General settings and
   Theme settings use compact sub-tabs rather than one tall scrolling menu.
8. Preview next to Clear All opens the full current A4 sheet in a focused
   overlay without needing to save first.
9. Template picker and document register/dashboard dialogs paginate records
   rather than requiring scrolling inside these popups.

HOW TO USE
----------
- Sign in with your current offline password or configured email account.
- WORKSPACE -> Quotation Details Settings opens the settings dock.
- Theme Design -> Colours: pick a colour to see the A4 change instantly.
- Theme Design -> Text Style: edit Description and Terms/Notice typography.
- Seals: select/upload a Main Company Seal, resize it (3-6cm), select a
  separate status preset or image, and change position if needed.
- Stamps: choose a stored stamp, edit its name, Use selected, or add a new
  document stamp through the original Upload stamp control.
- WORKSPACE bottom -> Preview: view just the full current sheet.
- Close Preview returns to the editor without losing your work.

IMPORTANT
---------
- Keep a backup of the previous website and exported Saved Drafts before
  replacing your existing GitHub Pages files.
- The stamp image library and default company seal are stored in this
  browser. Clearing browser storage removes these local saved images.
- Saved document snapshots include the selected design, where supported by
  the existing save/cloud process. Do not assume cross-device cloud upload
  succeeded without using Test Connection and Sync.
- The existing Google Apps Script Cloud Sync and Firebase production email
  login have not been tested against live services as part of Step 41.
- Settings, galleries and record dialogs use tabs/pagination to avoid
  vertical scrolling on typical desktop displays. Very small device
  screens may still impose physical height restrictions.
