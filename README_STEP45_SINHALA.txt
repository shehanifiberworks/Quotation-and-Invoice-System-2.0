SFW Quotation and Invoice System — Step 45
============================================
Based on the complete Step 44 website.

Specific changes only:
1. Company Seal Library now uses browser IndexedDB for image storage.
   Save Current Seal verifies that the saved image can be read back.
   Existing localStorage library entries remain accessible.
   Saved assets are local to this browser/device, NOT automatically synced to Google.
2. QR code moved slightly lower toward the SHEHANI FIBER WORKS signature baseline.
3. Quotation numbering now uses the highest available local saved number,
   current sequence, configured number, and legacy number. When configured,
   Google Sheets next-number is checked asynchronously on first open.
   A remote number may require an internet connection and an active connector.
4. Clear All preserves the QR visibility on the new/cleared sheet.
5. An ordinary website visit begins with a blank New Quotation sheet;
   explicit edit/view links still open the requested saved document.
   Saved drafts/register files are not deleted.
6. New SFW 2.0 logo/favicon/mobile icons and Open Graph share image.
   Original Quotation/Invoice document header images are unchanged.

WhatsApp / Facebook link preview:
- sfw-social-preview.jpg is a public Open Graph image (1200x630).
- The current HTML expects it at:
  https://shehanifiberworks.github.io/sfw-social-preview.jpg
- Upload the image to the WEBSITE ROOT beside index.html.
- If you publish under a repository subpath or different domain, update
  the og:image, twitter:image and og:url meta values in both HTML files.
- Link preview caches may retain the old image until re-crawled.
- This remains a public static resource; a browser-side PIN cannot protect
  files hosted publicly. The site has not gained server-side authentication.

Install / Deploy:
- Back up your Step 44 website and Saved Drafts first.
- Upload ALL ZIP contents (including new images) to the GitHub Pages site root.
- Test Seal Library Save, Clear All / QR, and number sequence on your own device.
- Reload and re-add bookmarks if their cached icon has not updated.

QA Notes:
- JavaScript syntax and ZIP integrity verified.
- Isolated browser tests verified fresh page, sequence example, QR behavior.
- Seal save/read verified under a simulated IndexedDB interface; a live browser
  IndexedDB storage test is still required after hosting.
- Real-world cloud sync, WhatsApp scraping, and Android/iOS are not yet tested.
