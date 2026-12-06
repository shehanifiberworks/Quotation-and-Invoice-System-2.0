SFW 2.0 — Step 47: App Icon Visibility Fix

- Icon එක opaque white background සහ navy-blue outline සමඟ සකසා ඇත.
- SFW / 2.0 ලාංඡනය හා එහි මුල් වර්ණ වෙනස් කර නැත.
- PWA icon, maskable icon, favicon, iOS touch icon, Electron .ico, Android launcher icon වෙනස් කර ඇත.
- Web icon cache වෙනස් කිරීමට Service Worker cache name සහ icon URLs යාවත්කාලීන කර ඇත.
- Web UI තුළ භාවිත වන transparent sfw-logo-2.0.png එක වෙනස් කර නැත (dark/colored header compatibility).
- Web App යළි load කර icon update නොපෙනේ නම්, පැරණි installed shortcut Remove කර අලුතින් Install කරන්න. Important: browser storage/data clear නොකරන්න.
- Windows portable executable icon Windows Explorer හි පෙනීමට පමණක් නව executable resource එකක් අවශ්‍ය විය හැක; rebuilt Electron EXE uses new assets/sfw.ico.
- Android/Windows native apps වෙනුවෙන් projects අලුතින් build කිරීම අවශ්‍යයි.
