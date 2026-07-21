export interface DiamondPackage {
  id: string;
  name: string;
  price: number;
  diamondsCount: string;
  badge?: string;
  bonusText?: string;
  type: 'uid' | 'ingame';
  category: 'diamonds' | 'memberships';
  image?: string;
}

export interface GameAccount {
  id: string;
  title: string;
  price: number;
  level: number;
  likes: string;
  loginType: 'Facebook' | 'Google' | 'VK' | string;
  image: string;
  evoGuns: string[];
  bundles: string[];
  status: 'Available' | 'Sold' | string;
}

export interface Order {
  id: string;
  productType: string;
  productId: string;
  productName: string;
  price: number;
  playerUID?: string;
  gameLoginInfo?: {
    method: string;
    nick?: string;
    user: string;
    pass: string;
    backup?: string;
  } | null;
  customerWhatsapp: string;
  paymentMethod: 'Bank' | 'Cash' | string;
  paymentPlan: 'Full' | 'Installment' | string;
  installmentMonths?: number;
  amountPaid: number;
  slipBase64: string;
  status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled' | string;
  createdAt: string;
  customerUsername?: string | null;
}

export interface LeaderboardPlayer {
  name: string;
  badge: string;
  value: number;
}

export interface Leaderboard {
  diamonds: LeaderboardPlayer[];
  accounts: LeaderboardPlayer[];
}

export interface StoreSettings {
  whatsappNumber: string;
  paymentBank: string;
  paymentCash: string;
  adminPassword?: string;
}

export const SINHALA_TRANSLATIONS: Record<string, string> = {
  "SRI LANKA'S PREMIUM FREE FIRE PORTAL": "ශ්‍රී ලංකාවේ ප්‍රමුඛතම FREE FIRE සේවාව",
  "LEVEL UP YOUR <br>": "ඔබේ ක්‍රීඩාව <br>",
  "GAMING GEAR": "ඉහළටම ගන්න",
  "Unlock instant Diamond Top-Ups by Player UID or claim verified high-level Free Fire evolution accounts in Sri Lanka. Fully secure manual payments, transparent installment terms, and direct WhatsApp admin delivery.": "ප්ලේයර් UID එකෙන් ක්ෂණික ඩයමන්ඩ් ටොප්-අප් ලබා ගන්න, නැතහොත් ලංකාවේ විශ්වාසවන්තම Free Fire ගිණුම් මිලදී ගන්න. 100% සුරක්ෂිත ගෙවීම් ක්‍රම, සරල වාරික ගෙවීමේ කොන්දේසි සහ සෘජු WhatsApp සහාය.",
  "Top-Up Diamonds": "ඩයමන්ඩ් ටොප්-අප් කරන්න",
  "Browse Accounts": "ගිණුම් පරීක්ෂා කරන්න",
  "Instant Top-Up": "ක්ෂණික ටොප්-අප්",
  "UID top-up processed instantly in 5-15 minutes. Purely in-game, completely secure, legal top-up routes.": "විනාඩි 5-15ක් වැනි කෙටි කාලයක් තුළ ඩයමන්ඩ් ඔබේ ගිණුමටම ලැබෙනු ඇත. 100% විශ්වාසවන්තයි.",
  "Installments Support": "වාරික ක්‍රමයට ගෙවීම්",
  "Claim rare Evo Gun accounts with only a 50% downpayment. Flexible 6 or 12 month installment plans available.": "මුළු මුදලින් 50%ක් මුලින් ගෙවා දුර්ලභ ගිණුම් ලබා ගන්න. ඉතිරිය මාස 6ක් හෝ 12ක් ඇතුලත පහසුවෙන් ගෙවන්න.",
  "100% Secured Guarantee": "100% සුරක්ෂිතභාවය",
  "All account trades include our certified 15-day warranty against any security claims. Buy with total peace of mind.": "අපෙන් මිලදී ගන්නා සෑම ගිණුමක් සඳහාම දින 15ක පූර්ණ වගකීමක් හිමිවේ. කිසිදු බියකින් තොරව මිලදී ගන්න.",
  "ROWDY ELITE RANKINGS": "රවුඩි සුපිරි ක්‍රීඩක ශ්‍රේණිගත කිරීම්",
  "Top 10 Buyers Leaderboard": "ප්‍රමුඛතම ගැනුම්කරුවන් 10 දෙනා",
  "⚡ Buy more to claim your spot in the TOP 10!": "⚡ ඉහළටම එන්න වැඩි වැඩියෙන් මිලදී ගන්න!",
  "Diamond Top-up": "ඩයමන්ඩ් ටොප්-අප්",
  "Buy Accounts": "ගිණුම් මිලදී ගන්න",
  "Sign In": "ලොග් වන්න",
  "Register": "ලියාපදිංචි වන්න",
  "My Orders": "මගේ ඇණවුම්",
  "Seller Portal": "විකුණුම්කරුගේ පෝටලය",
  "Contact Us": "අපව අමතන්න",
  "Privacy Policy": "පෞද්ගලිකත්ව ප්‍රතිපත්තිය",
  "Terms of Service": "සේවා කොන්දේසි",
  "Welcome, Guest": "සාදරයෙන් පිළිගනිමු, අමුත්තා",
  "Sign In / Register": "ලොග් වන්න / ලියාපදිංචි වන්න",
  "Language": "භාෂාව තෝරන්න",
  "Services": "සේවාවන්",
  "Account": "පරිශීලක ගිණුම",
  "Support": "සහාය සේවාවන්",
  "TRACK YOUR ORDER STATUS": "ඇණවුම් තත්ත්වය පරීක්ෂා කරන්න",
  "Enter your WhatsApp number to check the processing stage of your top-up or account order.": "ඔබගේ ඇණවුමේ තත්ත්වය බැලීමට WhatsApp අංකය ඇතුළත් කරන්න.",
  "Create Account": "ගිණුමක් සාදන්න",
  "Join Rowdy Store to unlock personalized dashboards & order traces.": "ඔබේම ගිණුමක් සාදාගෙන ඕඩර්ස් ලෙහෙසියෙන්ම ට්‍රැක් කරන්න.",
  "Username": "පරිශීලක නාමය (Username)",
  "Gmail Address": "ජීමේල් ලිපිනය (Gmail)",
  "Phone / WhatsApp Number": "දුරකථන / WhatsApp අංකය",
  "Confirm Password": "මුරපදය තහවුරු කරන්න (Confirm)",
  "Create Secure Profile": "ගිණුම සාදන්න",
  "Unlock Your Rowdy Player Profile!": "ඔබගේ රවුඩි ක්‍රීඩක ගිණුම සාදාගන්න!",
  "Register a secure profile to automatically save your transaction history, track active account installment plans, edit personal settings, and climb the store VIP rankings.": "රවුඩි ගිණුමක් සාදාගැනීමෙන් ඔබගේ ඇණවුම් ඉතිහාසය, සක්‍රීය වාරික ගෙවීම් ආදිය ස්වයංක්‍රීයව බලාගත හැක.",
  "Payment Plan": "ගෙවීම් සැලැස්ම",
  "Choose full payment or equal monthly installment plan.": "සම්පූර්ණ ගෙවීම හෝ වාරික ක්‍රමය තෝරන්න.",
  "Full Payment": "සම්පූර්ණ ගෙවීම",
  "Installments": "වාරික වශයෙන්",
  "Pay down payment now": "පළමු වාරිකය දැන් ගෙවන්න",
  "Installment Calculator": "වාරික ගණක යන්ත්‍රය",
  "Down Payment (LKR)": "මුලික ගෙවීම (LKR)",
  "Installment Duration": "වාරික කාලය",
  "Remaining Balance": "ඉතිරි ශේෂය",
  "Monthly Payment": "මාසික වාරිකය",
  "Exact Amount Paid (LKR) / ගෙවූ මුදල": "ගෙවූ නිවැරදි මුදල (LKR)",
  "Weekly Lite Membership": "සතිපතා ලයිට් සාමාජිකත්වය",
  "Weekly Membership": "සතිපතා සාමාජිකත්වය",
  "Weekly Lite 1, Weekly 1": "සතිපතා ලයිට් 1, සාමාන්‍ය 1",
  "Monthly Membership": "මාසික සාමාජිකත්වය",
  "Weekly 1, Monthly 1": "සතිපතා 1, මාසික 1",
  "Weekly Lite 4, Weekly 3, Monthly 1": "ලයිට් 4, සාමාන්‍ය 3, මාසික 1"
};

export const DEFAULT_BANK_INFO = "Bank: Bank of Ceylon (BOC)\nAccount Name: Rowdy Diamond Store\nAccount Number: 84319844201\nBranch: Colombo Fort";
export const DEFAULT_CASH_INFO = "eZcash / mCash / EasyCash: 0718344050";
