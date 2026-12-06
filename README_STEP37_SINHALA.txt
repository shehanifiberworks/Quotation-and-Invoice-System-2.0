SFW Quotation and Invoice System — STEP 37
================================================
Basis: Original Step 36 / Step 24 document engine.

WHAT CHANGED
1. The WORKSPACE panel is now on the LEFT side (not the right).
2. The redundant Quotation Details link was removed from Workspace navigation.
3. The original Save, Print, Save JPG, Open PDF, Editable PDF, New, Dashboard
   and Sheets/Register buttons are the same DOM buttons, moved to the BOTTOM
   of the sidebar. No duplicate save handlers were created.
4. Desktop sidebar may collapse to icon-only width. The editor and A4 preview
   keep their original positions — the sidebar's full width remains reserved.
5. Clear All: centered confirmation with Cancel, Clear without saving, and
   Save & Clear. It clears the currently open editor completely, including
   item rows, delivery info, stamp, dates, terms, notes, tax and templates.
   It DOES NOT delete previously saved files in the Dashboard/Register.
   If Save fails validation, Save & Clear will not clear the editor.
6. The New confirmation and new quotation/invoice number popup now use matching
   centered theme styles. Existing delete alerts also match the theme.
7. Added 10 additional document styles for both QUOTATION and INVOICE,
   PLUS the unchanged Original SFW template. Different choices can be stored
   for quotation vs invoice. Choices are stored in current document draft
   fields and restored on reload/open when available.

PRINT/PDF
- Original SFW template is unchanged (no template class applied).
- The ten optional themes are lightweight print styles (layout/table/colour/
  hierarchy variations), keeping the original SFW header images and data.
- Print paths for Delivery Orders were kept separate.

HOW TO USE
- Extract the ZIP and upload ALL FILES (including sfw-workspace.css,
  sfw-workspace.js and sfw-templates.css) to the same site root as index.html.
- Click the arrow button at the top of WORKSPACE to collapse/expand it on desktop.
- Open Tools > Quotation / Invoice Templates to choose an optional style.
- The QUOTATION / INVOICE toggle determines which type's style is changed.
- The first option is the original unmodified document template.
- Click Clear All at the very bottom for the three-way warning.
- On mobile, press Workspace to open the left sliding panel.

SAFETY / LIMITS
- Back up your existing Saved Drafts before replacing a live site.
- Browser 'leave this site' / tab-close system prompts cannot be restyled by a
  website. Application-owned New / Clear / Number / Delete popups are styled.
- This ZIP is a WEBSITE project, not a compiled Windows EXE or Android APK.
- Google Sheets production Sync was not directly tested using your account.
- Browser screenshots and A4 rendering were tested using local synthetic data.
