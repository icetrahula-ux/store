# 💎 Rowdy Diamond Store — FF Top-Up & Account Store
### 🇱🇰 ශ්‍රී ලංකාවේ ප්‍රමුඛතම Free Fire Top-Up සහ ගිණුම් අලෙවි සැල

Rowdy Diamond Store යනු Free Fire ක්‍රීඩකයින් සඳහාම විශේෂයෙන් නිර්මාණය කරන ලද, 100% ආරක්ෂිත සහ පූර්ණ ක්‍රියාකාරී, full-stack වෙබ් අඩවියකි. මෙහි පාරිභෝගිකයින්ට ප්ලේයර් UID මඟින් ක්ෂණික ඩයමන්ඩ් ටොප්-අප් ලබා ගැනීමටත්, EVO ගිණුම් වාරික ක්‍රමයට (Installments) මිලදී ගැනීමටත් හැකි අතර, ඇඩ්මින්වරුන් සඳහා ගනුදෙනු පාලනය කිරීමට ප්‍රබල **Admin Control Room** එකක්ද ඇතුළත් වේ.

---

## 🚀 VS Code එකෙන් ඔබේ පරිගණකයේ Run කරගන්නා ආකාරය (Local Setup)

මෙම වෙබ් අඩවිය ඉතාම පහසුවෙන් ඔබේ පරිගණකයේ VS Code මඟින් Run කරගත හැක. කිසිදු බාහිර database එකක් (Postgres/MySQL) අවශ්‍ය නොවන අතර, සියලුම දත්ත **/data/db.json** ගොනුවේ ස්වයංක්‍රීයව සුරැකේ.

### පියවර 1: අවශ්‍ය පරිගණක මෘදුකාංග (Prerequisites)
ඔබේ පරිගණකයේ **Node.js** ස්ථාපනය කර තිබිය යුතුය. නැතහොත් [nodejs.org](https://nodejs.org) වෙබ් අඩවියෙන් එය බාගත කර ස්ථාපනය කරගන්න.

### පියවර 2: VS Code එකෙන් Folder එක Open කරගන්න
1. මෙම Project Folder එක VS Code මඟින් Open කරන්න.
2. VS Code හි Terminal එක විවෘත කරන්න (`Ctrl + ~` හෝ `View -> Terminal` මඟින්).

### පියවර 3: Dependencies ස්ථාපනය කිරීම
Terminal එකෙහි පහත විධානය (command) ඇතුලත් කර `Enter` ඔබන්න:
```bash
npm install
```

### පියවර 4: වෙබ් අඩවිය Run කිරීම
දැන් වෙබ් අඩවිය ක්‍රියාත්මක කිරීමට Terminal එකෙහි පහත විධානය ඇතුලත් කරන්න:
```bash
npm run dev
```
ක්‍රියාත්මක වූ පසු, Terminal එකෙහි **`Server running on http://localhost:3000`** ලෙස පෙන්වනු ඇත. දැන් ඔබේ Browser එකෙන් `http://localhost:3000` ලිපිනයට ගොස් වෙබ් අඩවිය නැරඹිය හැක!

---

## 🛠️ ඇඩ්මින් පැනලය ක්‍රියාත්මක කරන ආකාරය (Seller Portal Guide)

වෙබ් අඩවියේ ඇති මිල ගණන් වෙනස් කිරීමට සහ ඕඩර්ස් පරික්ෂා කිරීමට ඇඩ්මින් පැනලයට පිවිසිය යුතුය:
1. වෙබ් අඩවියේ වම්පස ඇති **`Seller Portal`** බොත්තම ක්ලික් කරන්න.
2. පහත විස්තර ඇතුලත් කර **`Authenticate Portal`** ක්ලික් කරන්න:
   - **Gmail Address:** `rowdydiamondstore@gmail.com` (ස්වයංක්‍රීයව ඇතුලත් වේ)
   - **Default Password:** `rowdy123`
3. දැන් ඔබට ලැබුණු සියලුම ඕඩර්ස්, බැංකු රිසිට්පත් බැලීමටත්, ඩයමන්ඩ් මිල ගණන් සහ ගිණුම් විස්තර වෙනස් කිරීමටත් හැකි වේ!
4. ඔබට අවශ්‍ය නම් **`Store Settings`** ටැබ් එකෙන් නව ඇඩ්මින් මුරපදයක් සාදාගත හැක.

---

## 🌐 GitHub සහ වෙනත් සේවාවන් මඟින් නොමිලේ අන්තර්ජාලයට දමන ආකාරය (Free Cloud Hosting)

මෙම වෙබ් අඩවිය Node.js (Express) පසුබිම් සේවා (backend) සහ React පෙරමුණ සේවා (frontend) දෙකෙන්ම සමන්විත නිසා, එය සම්පූර්ණයෙන්ම නොමිලේ අන්තර්ජාලයට එක් කිරීමට පහත ක්‍රම භාවිතා කල හැක.

### ක්‍රමය 1: Render.com මඟින් නොමිලේ Host කිරීම (Highly Recommended)
Render යනු Full-Stack Node.js ඇප්ස් නොමිලයේම Host කිරීමට ඇති හොඳම සහ පහසුම ක්‍රමයකි. මෙහිදී ඔබේ දත්ත (db.json) ද පරිපූර්ණව සුරැකේ.

1. ඔබේ කේත (code) ටික **GitHub Repository** එකකට Upload (Push) කරන්න.
2. [Render.com](https://render.com) හි නොමිලේ ගිණුමක් සාදා, **`New -> Web Service`** ක්ලික් කරන්න.
3. ඔබේ GitHub ගිණුම Render සමඟ සම්බන්ධ කර මෙම Repository එක තෝරන්න.
4. Render හි Settings වලට පහත විස්තර ලබා දෙන්න:
   - **Language:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run start`
5. **`Create Web Service`** ක්ලික් කරන්න. විනාඩි කිහිපයකින් Render විසින් ඔබට නොමිලේම සජීවී සබැඳියක් (e.g. `https://rowdy-diamond-store.onrender.com`) ලබා දෙනු ඇත!

### ක්‍රමය 2: Vercel මඟින් නොමිලේ Host කිරීම
Vercel යනු React වෙබ් අඩවි ඉතාම වේගයෙන් සජීවී කිරීමට ඇති ප්‍රමුඛතම සේවාවකි.
1. [Vercel.com](https://vercel.com) හි ගිණුමක් සාදන්න.
2. GitHub Repository එක සම්බන්ධ කර **`Import`** ක්ලික් කරන්න.
3. Vercel විසින් වෙබ් අඩවිය ස්වයංක්‍රීයව හඳුනාගෙන Build කරනු ඇත.

---

## 🎨 Rowdy Store හි ප්‍රධාන අංග සහ නිමාව (Premium Features)

- **Liquid Glass Theme:** iOS 27 ආකාරයේ අති නවීන frosted glass සහ dynamic radial glow backdrops අලංකාර නිමාව.
- **Bilingual Support (සිංහල / English):** එකම ක්ලික් එකකින් මුළු වෙබ් අඩවියම සිංහල භාෂාවට පරිවර්තනය කිරීමේ හැකියාව.
- **Interactive Checkout:** ප්ලේයර් UID, ක්‍රීඩා ලොගින් විස්තර (Facebook/Google), eZcash/mCash සඳහා රු. 25 සේවා ගාස්තු අනතුරු ඇඟවීම් සහ බැංකු විස්තර එක් ක්ලික් එකකින් Copy කරගැනීමේ පහසුකම.
- **Interactive Installments Calculator:** 50%ක මූලික ගෙවීමක් කර ඉතිරිය මාසිකව ගෙවීමේදී, ඉතිරි ශේෂය සහ මාසික වාරිකය සජීවීව ගණනය කරන කැල්කියුලේටරය.
- **Drag & Drop Receipt Uploader:** ගෙවීම් කල පසු බැංකු රිසිට්පතෙහි ඡායාරූපය ඇද දමා (Drag & Drop) හෝ පරිගණකයෙන් තෝරා Upload කිරීමේ පහසුකම.
- **Live Leaderboard VIP rankings:** වැඩිපුරම මිලදී ගැනීම් සිදුකල ක්‍රීඩකයින් 10 දෙනා "Grandmaster", "Titan Lord" වැනි විශේෂ ගිල්ඩ් පදක්කම් සහිතව ප්‍රදර්ශනය කිරීම.
- **Direct WhatsApp Redirect:** ඕඩර් එක දැමූ සැනින් ඇණවුමේ සියලුම විස්තර ඇතුලත් කර ඇඩ්මින්ට සෘජුවම WhatsApp පණිවිඩයක් යැවීමේ පහසුකම.
- **Customer Account Tracking:** තමාගේ WhatsApp අංකය හෝ ඕඩර් අංකය ඇතුලත් කර ඕනෑම මොහොතක ඇණවුමේ තත්ත්වය (Status) පරීක්ෂා කිරීමේ හැකියාව.

---

### Developed with 💙 in Sri Lanka for the FreeFire Gaming Community. Happy Gaming!
