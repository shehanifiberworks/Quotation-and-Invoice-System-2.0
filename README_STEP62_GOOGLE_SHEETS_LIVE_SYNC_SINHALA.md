# SFW 2.0 — Step 62 | Secure Google Sheets Live Sync

## මෙය කරන්නේ කුමක්ද?

Step 61 Web App එකට වෙනම, Firebase Email/Password මඟින් ආරක්ෂා කළ Google Sheets sync ක්‍රමයක් එක් කර ඇත.

- Quotation / Invoice Saved Documents (එකිනෙකට වෙනම records)
- Auto Drafts
- Job Tracker, Paid/Delivery statuses
- D.O. Number reservations ledger
- Document payment metadata සහ soft-deleted document markers
- Worker / Personal Payments, Allocations, Payment Reversals සහ Workers
- Quotation Settings, Themes, Named Styles සහ Stamp/Seal Libraries

**අන්තර්ජාලයට ගොස් password/session token, offline PIN hash, Cloud Access Key හෝ Firebase refresh token Backup වන්නේ නැහැ.**

## ඉතා වැදගත් — දෙපියවරක Deployment එකක්

* ZIP එක GitHub Pages වෙත Upload කළ පමණින් Live Sync ක්‍රියා නොකරයි.
* Google Apps Script backend එක ඔබගේ Google Spreadsheet එකට සම්බන්ධ කර **වෙනම deploy** කළ යුතුයි.
* මෙය පෙර තිබූ Apps Script එක වෙනස් නොකරන **නව Sync Bridge** එකකි. පැරණි Google Sheets Cloud connection එකත් පෙර පරිදි තිබෙනවා.

### 0 — පළමුව Backup ගන්න

1. වැඩිපුරම සම්පූර්ණ දත්ත තිබෙන **ප්‍රධාන උපාංගය** තෝරන්න.
2. SFW → Saved Drafts Manager → Export Backup File සහ Worker Payments → Backup Payments ලබාගන්න.
3. Google Spreadsheet එකේ File → Make a copy කරන්න.
4. වෙනත් උපාංගවල තිබෙන වෙනස් Local Records තවම මකා/clear කරන්න එපා.

### 1 — Google Spreadsheet එකේ ID එක ලබාගන්න

1. දැනට භාවිත කරන Google Sheet එක විවෘත කරන්න.
2. URL එකේ `/d/` සහ `/edit` අතර අකුරු කොටස copy කරන්න. ඒ තමයි **SPREADSHEET_ID**.
3. ID එක public GitHub source එකට ඇතුළත් නොකර Apps Script Script Properties තුළ තබන්න.

### 2 — නව Google Apps Script Project එකක් සාදන්න

1. https://script.google.com/home/projects/create වෙත යන්න.
2. `Code.gs` ගොනුවේ content එක වෙනුවට මෙම ZIP එකේ `cloud/live-sync-backend/Code.gs` සම්පූර්ණයෙන් paste කරන්න.
3. Editor එකේ + → HTML තෝරලා `Bridge` යන නමෙන් HTML file එකක් සාදන්න.
4. `cloud/live-sync-backend/Bridge.html` content එක එයට paste කරන්න.
5. Save කරන්න.

**පැරණි Apps Script එකේ `doGet()` / `doPost()` overwrite නොකරන්න. නව project එකක්ම යොදන්න.**

### 3 — Script Properties හතර සකස් කරන්න

Apps Script editor → Project Settings → Script properties → Add script property.

| Property | Value |
|---|---|
| `SPREADSHEET_ID` | පියවර 1 හි Google Sheet ID |
| `FIREBASE_WEB_API_KEY` | SFW App එකට යොදන Firebase Project Web API Key |
| `ALLOWED_EMAILS` | Firebase Authentication තුළ ඇති, Sync භාවිත කිරීමට අවසර දෙන Email ලිපින. Email කිහිපයක් නම් comma (`,`) වලින් වෙන් කරන්න |
| `ALLOWED_ORIGIN` | `https://shehanifiberworks.github.io` |

`ALLOWED_EMAILS` හි ඉන්න Firebase user කෙනෙකුට පමණක් Sheet දත්ත වෙත RPC access ලැබෙනවා. මෙම allowlist හි ලියා නැති ඊමේල් වලට access නැහැ.

**මේ තැනට ඔබේ Firebase Email Password, Google Account Password, Cloud Access Password හෝ Offline PIN කිසිවක් දාන්න එපා.**

### 4 — Deploy Web App

1. `Deploy → New deployment`.
2. Type: **Web app**.
3. Execute as: **Me** (Spreadsheet owner).
4. Who has access: **Anyone** (public URL එකක් වුණත් server-side Firebase token සහ ALLOWED_EMAILS සෑම request එකකදීම පරීක්ෂා කරයි).
5. Deploy කර Google authorization අනුමත කරන්න.
6. ලැබෙන `/exec` URL එක copy කරන්න.
7. URL එක හරහා තනිව විවෘත කළාම `SFW Google Sheets secure sync bridge` වැනි සටහනක් පෙන්වෙනවා.

### 5 — SFW Web App එකට සම්බන්ධ කරන්න

1. Step 62 Web ZIP එක Extract කර GitHub Pages root එකට Upload/Replace කරන්න.
2. GitHub Pages/PWA cache reload කරගන්න. Browser localStorage clear කරන්න එපා.
3. **Firebase Email & Password** මඟින් Login වෙන්න. **Offline Password login එකෙන් Live Sync නොවේ.**
4. `General → Cloud → Google Sheets Live Sync` වෙත යන්න.
5. අලුත් Apps Script `/exec` URL paste කර `Save & Activate` Click කරන්න.
6. `Cloud synchronized` යන්න පෙනේද බලන්න. Google Sheet එකේ `_SFW_SYNC_META_V62`, `_SFW_SYNC_CHUNKS_V62`, `_SFW_SYNC_AUDIT_V62` tabs අලුතින් සෑදේ.

### 6 — හැම උපාංගයකම URL ටයිප් කරන්න අවශ්‍ය නැති ක්‍රමය

ඔබගේ Deployment URL එක සාර්ථක බව තහවුරු කළ පසු ZIP එකේ
`cloud/live-sync.js` file එක විවෘත කර:

```javascript
const DEFAULT_BRIDGE_URL='';
```

යන තැන ඔබගේ **නව** `/exec` URL එක දමන්න (old Apps Script URL එක නොවේ). මේ file එක GitHub Pages වෙත නැවත Upload කරන්න. එවිට අනෙක් Devices වලත් ඒ URL එක default ලෙස හඳුනාගන්නවා.

*අනෙක් උපාංග වලත් Firebase Email/Password Login කිරීම අවශ්‍යයි. URL එක authentication credential එකක් නොවේ.*

### 7 — දෙවැනි උපාංගය Sync කරන්න

1. පළමු උපාංගයේ Full Backup සහ Google Sheets sync සාර්ථක බව තහවුරු කරන්න.
2. දෙවැනි උපාංගයෙන් GitHub Pages App එක විවෘත කර Firebase Email Login කරන්න.
3. `General → Cloud → Sync Now` දීමෙන් හෝ අවධිගත sync එකෙන් remote records ලබාගන්න.
4. Quotation Jobs/Worker Payments හා Bank Receipt ගණන් පරීක්ෂා කරන්න.
5. උපාංග දෙකෙහිම වෙනස් වූ එකම Job/Worker Payment ledger සඳහා `Review conflicts` පෙන්වුණොත්, මුලින්ම Recovery JSON download කර version එකක් තෝරන්න.

## Sync හැසිරීම

- App එක foreground/online තත්ත්වයේ තිබෙන විට දළ වශයෙන් **තත්පර 20කට වරක්** වෙනස්කම් පරීක්ෂා කරනවා.
- Email Login / online නැවත පැමිණීම / window foreground වීම / `Sync Now` මඟින් තවත් පරීක්ෂණ සිදු වෙනවා.
- Network නැති විට දත්ත Local Browser එකේ රැඳෙනවා. නැවත Online වූ විට ඒවා Sync වීමට උත්සාහ කරනවා.
- **එකම record එක device දෙකකින් වෙනස් වූ විට** overwrite නොකර Conflict ලෙස සලකයි. Worker Payments ledger එකේ විශේෂයෙන් auto-merge නොකරනවා.
- `Review conflicts` → **Keep this device** හෝ **Use Google Sheets** තෝරාගන්න. තෝරන්න පෙර දෙපැත්තේම snapshot එක Recovery JSON ලෙස ස්වයංක්‍රීයව Download වෙනවා.
- Mobile browser එක background/suspended වෙද්දී timers නැවතිය හැකි නිසා ඇත්තටම continuous realtime/push-sync නොවේ. App නැවත foreground වූ විට refresh කරයි.

## සීමාවන් / ආරක්ෂාව

- එක් record එකක් සඳහා Apps Script backend size limit **4,000,000 JSON characters**. වැඩි වුණොත් එය upload නොකර Error පෙන්වයි; local version රැඳෙනවා. විශාල images සහ stamps සදහා manual backup එකත් තබන්න.
- Apps Script / Sheets quota සහ internet latency අනුව initial backup upload එකට වැඩි කාලයක් යා හැකියි.
- එකම Quotation No හෝ D.O. No **එකවර උපාංග දෙකකින් වෙන් කිරීම** සඳහා දැනට server-atomic allocator එකක් එකතු කර නැහැ. Conflict warnings පරීක්ෂා කර, අංක වෙන්කිරීම ප්‍රධාන උපාංගයකින් කිරීම සුදුසුයි.
- Google Sheet එකේ Sync metadata/chunks tabs අතින් edit/delete නොකරන්න.
- Firebase Login user කෙනෙකුට allowed email එකක් තිබිය යුතුයි. Google Sheets තොරතුරු Spreadsheet owner ගේ access අනුව ගබඩා වෙනවා; client-side PIN පමණක් server ආරක්ෂාවක් නොවේ.
- Google Apps Script Web App එකේ `Execute as Me` සහ `Anyone` deployment එක authenticated token checks නිවැරදිව පවත්වාගෙන යාම මත ආරක්ෂිත වේ.
- පැරණි Cloud connector එක compatibility සඳහා තබා තිබුණත්, **Step 62 Google Sheets Live Sync Bridge** එකම cross-device live-sync authoritative source එක ලෙස භාවිත කරන්න.

## මේ ZIP එකේ අඩංගුයි

- Main SFW Quotation + Invoice + Worker Production & Payments complete website
- `cloud/live-sync.js`: Firebase-authenticated client and conflict handling
- `cloud/live-sync-backend/Code.gs`: Apps Script Google Sheets sync engine
- `cloud/live-sync-backend/Bridge.html`: Google Apps Script iframe bridge
- Existing `cloud/cloud-client.js` (legacy connector retained)
- This README, technical test notes

**සැලකිය යුතුයි:** Backend එක ඔබගේ Google Account/Spreadsheet තුළ deploy කිරීමට මෙහි සිට හැකියාවක් නැහැ. ඒ නිසා packaged source එකේ tests සාර්ථක වුණත් ඔබගේ actual Google Sheets/Firebase/GitHub Pages end-to-end test එක ඔබ deploy කළ පසු කළ යුතුයි.
