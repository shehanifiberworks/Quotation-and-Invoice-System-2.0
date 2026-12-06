SFW 2.0 · Step 51 WEB/PWA
Developer: VibeX App Solutions

1. JOB TRACKER: always starts CLOSED. Click right edge vertical QUOTATION JOB TRACKER to open; heading remains the full title when open.
2. Compact rows: approx 2 cm high, with Job Date, PO/PR No, RD No, Order Qty, Delivery Qty, Complete Date, Price.
3. READ-ONLY: all displayed values cannot be edited in the tracker. "Open" opens the original quotation. Only Job complete and Paid checkboxes are editable and saved locally.
4. DELIVERY QTY: calculated as SUM(qty) of each saved quotation item which has a valid Delivery Date, D.O. Number, description and positive Qty. This is based on existing saved item Delivery Order fields, not external delivery confirmations. Changes are reflected after saving quotation to Saved Drafts.
5. TOTALS: Total Rs, Paid Rs, Pending Rs; Total Jobs, Pending Jobs, Complete Jobs. Paid checked means full quotation price paid. Totals include all saved quotations independent of filter.
6. MOBILE: additional viewport width guards, responsive preview and tracker full width. Real mobile browsers should be checked after deployment; device accessibility zoom remains allowed.
7. ICON/WHATSAPP: Your new no-border white SFW 2.0 icon applied to web favicon, PWA launcher and Apple icon. WhatsApp link thumbnail now uses sfw-whatsapp-preview-v51.jpg in OG meta tags (1200x630). This requires GitHub Pages deployment at https://shehanifiberworks.github.io/ and public image accessibility; external WhatsApp scraping/cache cannot be guaranteed by a ZIP update. Share a fresh URL (for example ?v=51) after upload to force new preview cache lookup where supported.
8. OLD DRAFTS: preserved. Quote fields and invoice/quotation A4 print code not rewritten. Your existing Backup Export/Import still includes tracker checkboxes and payment status.
9. NOTE: "Job complete" is a manually selected status or derived from saved Complete Date; it is not automatically inferred solely from delivered qty. "Paid" checkbox indicates full paid, not partial payments.
10. DEPLOY: Backup existing project/data; unzip; upload ALL files to the web root. Refresh twice if old service worker persists. Confirm URL in OG tags if your domain/repository URL is different.
