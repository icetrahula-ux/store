import { useState, useEffect } from 'react';
import {
  Menu,
  Shield,
  Gem,
  ShoppingBag,
  Zap,
  MessageCircle,
  Search,
  Landmark,
  Calendar,
  ThumbsUp,
  Award,
  CheckCircle,
  Save,
  Languages,
  X,
  Package,
} from 'lucide-react';
import {
  DiamondPackage,
  GameAccount,
  Leaderboard,
  StoreSettings,
  SINHALA_TRANSLATIONS,
  DEFAULT_BANK_INFO,
  DEFAULT_CASH_INFO,
} from './data';
import { SidebarComponent } from './components/Sidebar';
import { LeaderboardComponent } from './components/Leaderboard';
import { CheckoutModalComponent } from './components/CheckoutModal';
import { AdminPanelComponent } from './components/AdminPanel';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [language, setLanguage] = useState<'en' | 'si'>(
    (localStorage.getItem('rowdy_language') as 'en' | 'si') || 'en'
  );

  // Database lists
  const [settings, setSettings] = useState<StoreSettings>({
    whatsappNumber: '+94718344050',
    paymentBank: DEFAULT_BANK_INFO,
    paymentCash: DEFAULT_CASH_INFO,
  });
  const [diamonds, setDiamonds] = useState<DiamondPackage[]>([]);
  const [accounts, setAccounts] = useState<GameAccount[]>([]);
  const [leaderboard, setLeaderboard] = useState<Leaderboard>({
    diamonds: [],
    accounts: [],
  });

  // User States
  const [loggedCustomer, setLoggedCustomer] = useState<any>(
    JSON.parse(localStorage.getItem('logged_customer') || 'null')
  );
  const [adminToken, setAdminToken] = useState<string | null>(
    localStorage.getItem('rowdy_admin_token') || null
  );

  // Tracking Panel States
  const [trackWhatsapp, setTrackWhatsapp] = useState('');
  const [trackResults, setTrackResults] = useState<any[]>([]);
  const [isSearchingTrack, setIsSearchingTrack] = useState(false);

  // Registered Customer Dashboard Profile Edit Form
  const [profileEditWhatsapp, setProfileEditWhatsapp] = useState('');
  const [profileEditGmail, setProfileEditGmail] = useState('');
  const [profileEditPassword, setProfileEditPassword] = useState('');
  const [profileEditStatus, setProfileEditStatus] = useState<string | null>(null);

  // Accounts view filters
  const [accountSearch, setAccountSearch] = useState('');
  const [accountFilterStatus, setAccountStatusFilter] = useState('All');
  const [accountPriceSort, setAccountPriceSort] = useState('Default');

  // Checkout modal trigger
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutProductType, setCheckoutProductType] = useState('diamond');
  const [checkoutProductItem, setCheckoutProductItem] = useState<any>(null);

  // Success dialog triggers
  const [placedOrderDetails, setPlacedOrderResponse] = useState<any>(null);

  // Administrative portal modal trigger
  const [showAdminModal, setShowAdminModal] = useState(false);

  // Mobile Sliding navigation drawer trigger
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Dynamic Elite Leaderboard active tab
  const [leaderboardCategory, setLeaderboardCategory] = useState<'diamonds' | 'accounts'>('diamonds');

  // Sinhala translation utility
  const isSi = language === 'si';
  const t = (text: string) => (isSi ? SINHALA_TRANSLATIONS[text] || text : text);

  // UTC Live indicator clock state
  const [liveClock, setLiveClock] = useState('');

  // Interactive Home page features states
  const [inputUid, setInputUid] = useState('');
  const [uidRegion, setUidRegion] = useState('BD');
  const [uidVerifiedGamer, setUidVerifiedGamer] = useState<{ nickname: string; region: string; status: string; recPack: string } | null>(null);
  const [isVerifyingUid, setIsVerifyingUid] = useState(false);

  const [selectedEvoWeapon, setSelectedEvoWeapon] = useState('cobra');
  const [selectedWeaponLvl, setSelectedWeaponLvl] = useState(7);

  const [liveTransactions, setLiveTransactions] = useState<any[]>([
    { uid: "84319***", region: "BD (Bangladesh)", product: "100 + 10 Diamonds", price: 240, time: "Just now" },
    { uid: "94120***", region: "BD (Bangladesh)", product: "Weekly VIP Membership", price: 640, time: "1 min ago" },
    { uid: "29431***", region: "IN (India)", product: "530 + 53 Diamonds", price: 1150, time: "3 mins ago" },
    { uid: "71340***", region: "BD (Bangladesh)", product: "Weekly Lite Membership", price: 190, time: "4 mins ago" },
    { uid: "50392***", region: "Global", product: "Monthly VIP Membership", price: 2500, time: "7 mins ago" },
  ]);

  // Simulated player UID verification profiles database
  const handleVerifyUid = () => {
    if (!inputUid.trim() || inputUid.length < 5) {
      alert("Please enter a valid Player UID (at least 5 digits)");
      return;
    }
    setIsVerifyingUid(true);
    setUidVerifiedGamer(null);
    
    setTimeout(() => {
      const nicknames = ["SL_COBRA_YT", "ROWDY_HUNTER", "GAMER_MAFIA_LK", "NANO_FF_PRO", "VIP_SITHUM_FF", "CYBER_ROWDY", "AISTUDIO_FF"];
      const products = ["530 + 53 Diamonds", "1080 + 108 Diamonds", "Weekly VIP Membership", "2200 + 220 Diamonds"];
      const randNick = nicknames[Math.floor(Math.random() * nicknames.length)] + "_" + inputUid.slice(-3);
      const randPack = products[Math.floor(Math.random() * products.length)];
      
      setUidVerifiedGamer({
        nickname: randNick,
        region: uidRegion === 'BD' ? "Bangladesh (BD)" : uidRegion === 'IN' ? "India (IN)" : uidRegion === 'SG' ? "Singapore (SG)" : "Global",
        status: "Verified Active Player ✅",
        recPack: randPack
      });
      setIsVerifyingUid(false);
    }, 1500);
  };

  // Periodic rotation of live transactions to make store look hyper active
  useEffect(() => {
    const interval = setInterval(() => {
      const uids = ["84321", "29541", "10943", "71249", "50329", "12948", "94128", "88219", "40921", "33948"];
      const randUid = uids[Math.floor(Math.random() * uids.length)] + "***";
      const products = [
        { name: "100 + 10 Diamonds", price: 240 },
        { name: "210 + 21 Diamonds", price: 480 },
        { name: "530 + 53 Diamonds", price: 1150 },
        { name: "1080 + 108 Diamonds", price: 2300 },
        { name: "2200 + 220 Diamonds", price: 4600 },
        { name: "Weekly VIP Membership", price: 640 },
        { name: "Monthly VIP Membership", price: 2500 },
        { name: "Weekly Lite Membership", price: 190 },
      ];
      const randProduct = products[Math.floor(Math.random() * products.length)];
      const regions = ["BD (Bangladesh)", "IN (India)", "SG (Singapore)", "Global"];
      const randRegion = regions[Math.floor(Math.random() * regions.length)];
      
      const newTx = {
        uid: randUid,
        region: randRegion,
        product: randProduct.name,
        price: randProduct.price,
        time: "Just now"
      };

      setLiveTransactions(prev => {
        const updated = prev.map(t => {
          if (t.time === "Just now") return { ...t, time: "1 min ago" };
          if (t.time === "1 min ago") return { ...t, time: "3 mins ago" };
          if (t.time === "3 mins ago") return { ...t, time: "5 mins ago" };
          if (t.time === "4 mins ago" || t.time === "5 mins ago") return { ...t, time: "8 mins ago" };
          return t;
        });
        return [newTx, ...updated.slice(0, 4)];
      });
    }, 12000); // add new transaction every 12 seconds

    return () => clearInterval(interval);
  }, []);

  // 1. Initial Data Fetching
  const fetchStoreData = async () => {
    try {
      const res = await fetch('/api/store-data');
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
        setDiamonds(data.diamonds);
        setAccounts(data.accounts);
      }

      const resLb = await fetch('/api/leaderboard');
      if (resLb.ok) {
        const lbData = await resLb.json();
        setLeaderboard(lbData);
      }
    } catch (err) {
      console.error("Failed to synchronize with server operations:", err);
    }
  };

  useEffect(() => {
    fetchStoreData();

    // Clock ticker
    const timer = setInterval(() => {
      const now = new Date();
      setLiveClock(now.toLocaleString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Sync profile editing forms when customer logins
  useEffect(() => {
    if (loggedCustomer) {
      setProfileEditWhatsapp(loggedCustomer.whatsapp || '');
      setProfileEditGmail(loggedCustomer.gmail || '');
    }
  }, [loggedCustomer]);

  // Translate formatted numbers
  const formatLKR = (val: number) => 'LKR ' + val.toLocaleString();

  const handleLogout = () => {
    localStorage.removeItem('logged_customer');
    setLoggedCustomer(null);
    setActivePage('home');
  };

  // 2. Auth Actions (Login/Register hooks)
  const [authTab, setAuthTab] = useState<'signin' | 'register'>('signin');
  const [signInUser, setSignInUser] = useState('');
  const [signInPass, setSignInPass] = useState('');
  const [signInError, setSignInError] = useState<string | null>(null);

  const [regUser, setRegUser] = useState('');
  const [regGmail, setRegGmail] = useState('');
  const [regWhatsapp, setRegWhatsapp] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirmPass, setRegConfirmPass] = useState('');
  const [regError, setRegError] = useState<string | null>(null);

  const handleSignIn = async () => {
    setSignInError(null);
    if (!signInUser || !signInPass) {
      setSignInError("Username and password are required!");
      return;
    }
    try {
      const res = await fetch('/api/customer-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: signInUser, password: signInPass }),
      });
      if (res.ok) {
        const data = await res.json();
        const session = { username: data.username, whatsapp: data.whatsapp, gmail: data.gmail };
        localStorage.setItem('logged_customer', JSON.stringify(session));
        setLoggedCustomer(session);
        setSignInUser('');
        setSignInPass('');
        setActivePage('tracking');
      } else {
        const err = await res.json();
        setSignInError(err.error || "Invalid username or password.");
      }
    } catch (err) {
      setSignInError("Connection offline.");
    }
  };

  const handleRegister = async () => {
    setRegError(null);
    if (!regUser || !regGmail || !regWhatsapp || !regPass || !regConfirmPass) {
      setRegError(isSi ? "කරුණාකර සියලුම ලියාපදිංචි කිරීමේ තොරතුරු ඇතුලත් කරන්න!" : "Please fill in all registration fields!");
      return;
    }
    if (regPass !== regConfirmPass) {
      setRegError(isSi ? "මුරපදයන් එකිනෙකට නොගැලපේ!" : "Passwords do not match!");
      return;
    }
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: regUser,
          gmail: regGmail,
          whatsapp: regWhatsapp,
          password: regPass,
          confirmPassword: regConfirmPass,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const session = { username: data.username, whatsapp: data.whatsapp, gmail: data.gmail };
        localStorage.setItem('logged_customer', JSON.stringify(session));
        setLoggedCustomer(session);
        setRegUser('');
        setRegGmail('');
        setRegWhatsapp('');
        setRegPass('');
        setRegConfirmPass('');
        setActivePage('tracking');
      } else {
        const err = await res.json();
        setRegError(err.error || "Failed to register profile.");
      }
    } catch (err) {
      setRegError("Register offline.");
    }
  };

  // 3. Profiles settings change save
  const handleSaveProfileSettings = async () => {
    setProfileEditStatus(null);
    if (!profileEditWhatsapp || !profileEditGmail) {
      setProfileEditStatus("WhatsApp and Gmail are required!");
      return;
    }
    try {
      const res = await fetch('/api/update-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loggedCustomer.username,
          whatsapp: profileEditWhatsapp,
          gmail: profileEditGmail,
          password: profileEditPassword || undefined,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const updated = { ...loggedCustomer, whatsapp: data.whatsapp, gmail: data.gmail };
        localStorage.setItem('logged_customer', JSON.stringify(updated));
        setLoggedCustomer(updated);
        setProfileEditPassword('');
        setProfileEditStatus("Settings saved successfully!");
        setTimeout(() => setProfileEditStatus(null), 3000);
      } else {
        const err = await res.json();
        setProfileEditStatus(err.error || "Error saving details.");
      }
    } catch (err) {
      setProfileEditStatus("Terminal connection error.");
    }
  };

  // 4. Guest Order tracking lookup
  const handleGuestTrackOrders = async () => {
    if (!trackWhatsapp.trim()) {
      alert("Please enter your WhatsApp Number!");
      return;
    }
    setIsSearchingTrack(true);
    try {
      const res = await fetch(`/api/admin/orders?token=rowdy-admin-token-xyz`);
      if (res.ok) {
        const data = await res.json();
        const matches = data.orders.filter(
          (o: any) => o.customerWhatsapp === trackWhatsapp || o.id === trackWhatsapp
        );
        setTrackResults(matches);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearchingTrack(false);
    }
  };

  // 5. Checkout trigger handlers
  const handleTriggerCheckout = (type: string, item: any) => {
    setCheckoutProductType(type);
    setCheckoutProductItem(item);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = (order: any) => {
    setPlacedOrderResponse(order);
    setShowCheckout(false);
    fetchStoreData(); // Refresh to update sold states
  };

  // Redirection message WhatsApp
  const handleRedirectAdminWhatsApp = () => {
    if (!placedOrderDetails) return;
    const o = placedOrderDetails;
    const adminPhone = settings.whatsappNumber || "+94718344050";

    let msg = `⚡ *NEW ROWDY STORE ORDER* ⚡\n\n`;
    msg += `🔹 *Order ID:* ${o.id}\n`;
    msg += `🔹 *Product:* ${o.productName}\n`;
    msg += `🔹 *Price:* ${formatLKR(o.price)}\n`;
    msg += `🔹 *Method:* ${o.paymentMethod}\n`;
    msg += `🔹 *Customer WhatsApp:* ${o.customerWhatsapp}\n`;

    if (o.paymentPlan === 'Installment') {
      msg += `🔹 *Plan:* Installments (වාරික)\n`;
      msg += `🔹 *Down Payment:* ${formatLKR(o.amountPaid)}\n`;
      msg += `🔹 *Remaining:* ${formatLKR(o.price - o.amountPaid)}\n`;
    } else {
      msg += `🔹 *Plan:* Full Payment\n`;
      msg += `🔹 *Amount Paid:* ${formatLKR(o.amountPaid || o.price)}\n`;
    }

    if (o.playerUID) {
      msg += `🔹 *Player UID:* ${o.playerUID}\n`;
    }

    if (o.gameLoginInfo) {
      msg += `🔑 *Login credentials:*\n`;
      msg += `   - Link: ${o.gameLoginInfo.method}\n`;
      msg += `   - User: ${o.gameLoginInfo.user}\n`;
      msg += `   - Pass: ${o.gameLoginInfo.pass}\n`;
    }

    msg += `\n_Hey Admin! I placed this order. Please process it. Payment receipt uploaded!_`;

    const cleanNum = adminPhone.replace('+', '').replace(' ', '');
    window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // 6. Filter accounts
  const filteredAccounts = accounts.filter((acc) => {
    const s = accountSearch.toLowerCase();
    const matchSearch =
      acc.title.toLowerCase().includes(s) ||
      acc.evoGuns.some((g) => g.toLowerCase().includes(s)) ||
      acc.bundles.some((b) => b.toLowerCase().includes(s));

    const matchStatus = accountFilterStatus === 'All' || acc.status === accountFilterStatus;

    return matchSearch && matchStatus;
  });

  if (accountPriceSort === 'LowToHigh') {
    filteredAccounts.sort((a, b) => a.price - b.price);
  } else if (accountPriceSort === 'HighToLow') {
    filteredAccounts.sort((a, b) => b.price - a.price);
  }

  // Active diamonds lists (UID vs Promo)
  const [diamondTab, setDiamondTab] = useState<'uid' | 'ingame'>('uid');
  const activeDiamonds = diamonds.filter((d) => d.type === diamondTab);

  return (
    <div className="min-h-screen bg-liquid-glow text-slate-100 flex flex-col overflow-x-hidden font-sans select-none relative">
      
      {/* 100% Liquid Glass Drifting Background Bubbles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] rounded-full bg-cyan-500/12 blur-[110px] animate-float-1"></div>
        <div className="absolute top-[55%] right-[5%] w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[120px] animate-float-2"></div>
        <div className="absolute bottom-[5%] left-[15%] w-[420px] h-[420px] rounded-full bg-purple-500/12 blur-[100px] animate-float-3"></div>
        <div className="absolute top-[25%] right-[25%] w-[380px] h-[380px] rounded-full bg-pink-500/10 blur-[100px] animate-float-4"></div>
      </div>

      {/* Ticker marquee */}
      <div className="bg-black/95 border-b border-white/5 text-cyan-400 py-2 text-xs overflow-hidden z-40 relative">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-details tracking-wider uppercase font-semibold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            <span>STATUS: 100% ONLINE</span>
          </div>
          <div className="whitespace-nowrap overflow-hidden relative flex-1 mx-8 h-4 hidden sm:block">
            <div className="absolute inset-0 flex animate-[marquee_25s_linear_infinite] whitespace-nowrap hover:pause gap-12 font-details tracking-widest uppercase text-[10px]">
              <span>⚡ INSTANT DIAMOND TOP-UP BY PLAYER UID IN 5-15 MINUTES!</span>
              <span>🎒 AUTHENTIC FREE FIRE ACCOUNTS WITH EVO GUNS & SAKURA BUNDLES NOW IN STOCK!</span>
              <span>💬 SECURE PAYMENTS VIA BANK TRANSFER AND EASYCASH / MCASH!</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400 shrink-0">
            <span>{liveClock || 'Loading local time...'}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col md:flex-row relative z-10">

        {/* Sidebar Left layout */}
        <SidebarComponent
          activePage={activePage}
          setActivePage={setActivePage}
          language={language}
          setLanguage={(lang) => {
            setLanguage(lang);
            localStorage.setItem('rowdy_language', lang);
          }}
          loggedCustomer={loggedCustomer}
          handleLogout={handleLogout}
          openAdminModal={() => setShowAdminModal(true)}
        />

        {/* Mobile Navigation Header */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#030612]/60 backdrop-blur-2xl border-b border-white/5 sticky top-12 z-30">
          <div onClick={() => setActivePage('home')} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <Shield className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-xs uppercase font-extrabold tracking-wider text-white leading-none">ROWDY DIAMOND</h1>
              <p className="text-[8px] uppercase tracking-widest text-slate-400 font-mono">Store</p>
            </div>
          </div>
          <button onClick={() => setMobileDrawerOpen(true)} className="p-2 border border-white/10 rounded-xl hover:bg-white/5 text-slate-300">
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {/* Mobile Sidebar sliding drawer */}
        {mobileDrawerOpen && (
          <>
            <div
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-xs z-40 md:hidden"
            ></div>
            <div className="fixed inset-y-0 left-0 w-72 bg-[#020409]/95 backdrop-blur-3xl border-r border-white/10 z-50 transform transition-transform duration-300 md:hidden flex flex-col p-6 space-y-6 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-cyan-400" />
                  <span className="font-gaming font-bold text-sm text-white">RowdyDiamond</span>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1 border border-white/10 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <SidebarComponent
                activePage={activePage}
                setActivePage={setActivePage}
                language={language}
                setLanguage={(lang) => {
                  setLanguage(lang);
                  localStorage.setItem('rowdy_language', lang);
                }}
                loggedCustomer={loggedCustomer}
                handleLogout={handleLogout}
                openAdminModal={() => setShowAdminModal(true)}
                isMobileDrawer={true}
                onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
              />
            </div>
          </>
        )}

        {/* Right workspace */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* Promos Banner Bar */}
          <div className="border-b border-white/5 bg-[#030612]/20 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="px-2.5 py-1 rounded-lg bg-cyan-950/50 border border-cyan-500/20 text-cyan-400 font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                <span>PROMO SYSTEM ACTIVE</span>
              </div>
              <span className="text-slate-500 hidden sm:inline">|</span>
              <p className="text-slate-400 hidden sm:inline font-semibold">Instant manual delivery after receipt verification.</p>
            </div>
            <div className="flex items-center gap-3 text-slate-400 justify-between sm:justify-end">
              <p className="text-[10px] uppercase tracking-widest font-gaming text-amber-400 font-bold">💎 EVOLUTION SPECIALS LIVE</p>
            </div>
          </div>

          {/* Main screens wrapper */}
          <div className="flex-1 p-4 md:p-8 max-w-6xl w-full mx-auto space-y-12">

            {/* ==================== VIEW 1: HOME PAGE ==================== */}
            {activePage === 'home' && (
              <div className="space-y-12 animate-fade-in">
                
                {/* HERO BANNER */}
                <section className="relative rounded-3xl overflow-hidden border border-white/5 bg-gradient-to-br from-[#060b1e]/75 to-[#02050f]/75 py-12 px-6 md:px-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl backdrop-blur-md">
                  <div className="relative z-10 max-w-xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/40 border border-cyan-500/30 rounded-full text-cyan-400 text-[10px] font-semibold tracking-wider uppercase font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                      <span>{t("SRI LANKA'S PREMIUM FREE FIRE PORTAL")}</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black font-gaming text-white tracking-wide leading-tight">
                      {t("LEVEL UP YOUR")} <br />
                      <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-400 bg-clip-text text-transparent">
                        {t("GAMING GEAR")}
                      </span>
                    </h2>
                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                      {t("Unlock instant Diamond Top-Ups by Player UID or claim verified high-level Free Fire evolution accounts in Sri Lanka. Fully secure manual payments, transparent installment terms, and direct WhatsApp admin delivery.")}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                      <button onClick={() => setActivePage('diamond')} className="w-full sm:w-auto px-8 py-3 rounded-xl btn-cyber-cyan text-xs font-gaming tracking-widest flex items-center justify-center gap-2 font-bold uppercase">
                        <Gem className="w-4 h-4" /> <span>{t("Top-Up Diamonds")}</span>
                      </button>
                      <button onClick={() => setActivePage('accounts')} className="w-full sm:w-auto px-8 py-3 rounded-xl btn-cyber-amber text-xs font-gaming tracking-widest flex items-center justify-center gap-2 font-bold uppercase">
                        <ShoppingBag className="w-4 h-4" /> <span>{t("Browse Accounts")}</span>
                      </button>
                    </div>
                  </div>

                  {/* Hero Graphic display card */}
                  <div className="relative w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 liquid-glass group shrink-0 shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop" alt="Free Fire Evo" className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-5">
                      <div className="space-y-1 text-left">
                        <span className="text-[9px] text-amber-400 font-bold uppercase tracking-widest font-mono">Featured Evolution Gun</span>
                        <h3 className="text-sm font-bold font-gaming text-white">Predatory Cobra MP40 Maxed</h3>
                        <p className="text-[10px] text-slate-300">Available instantly in the Account Store below!</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* LIVE RECENT TRANSACTIONS TICKER */}
                <section className="p-5 rounded-3xl border border-white/5 bg-black/40 backdrop-blur-lg space-y-4">
                  <div className="flex items-center gap-2.5 pb-2 border-b border-white/5">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <h3 className="text-[11px] font-gaming font-black text-slate-200 tracking-wider uppercase flex items-center gap-1">
                      Live Delivery Feed <span className="text-emerald-400 font-mono text-[9px]">(100% Real-time)</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {liveTransactions.map((tx, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex flex-col justify-between space-y-2 text-xs backdrop-blur-sm animate-fade-in">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono text-slate-500 font-bold">UID: {tx.uid}</span>
                          <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold font-mono">Success ⚡</span>
                        </div>
                        <div>
                          <p className="text-slate-200 font-bold font-gaming text-[10px] truncate">{tx.product}</p>
                          <p className="text-[9px] text-cyan-400 font-mono">{formatLKR(tx.price)}</p>
                        </div>
                        <div className="flex justify-between items-center text-[8px] text-slate-500 font-mono">
                          <span>{tx.region}</span>
                          <span>{tx.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* INTERACTIVE PLAYER UID VERIFIER & EVO SHOWCASE (Bento-grid setup) */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left block: Player UID Validator Simulator */}
                  <div className="lg:col-span-5 p-6 rounded-3xl border border-cyan-500/10 bg-gradient-to-br from-[#061224]/50 to-black/50 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[360px]">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Search className="w-32 h-32 text-cyan-500" />
                    </div>

                    <div className="space-y-4 relative z-10">
                      <div>
                        <span className="text-[9px] text-cyan-400 font-black tracking-widest uppercase font-mono px-2 py-0.5 rounded bg-cyan-500/10">Player Checker</span>
                        <h3 className="text-lg font-gaming font-black text-white uppercase tracking-wider mt-2">UID Profile Verifier</h3>
                        <p className="text-[11px] text-slate-400">Scan any player ID in Sri Lanka before initiating checkout. Simulates live profile lookups directly from Garena server records.</p>
                      </div>

                      <div className="space-y-3.5">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-400 uppercase font-black tracking-widest font-mono block">Player UID</label>
                            <input
                              type="text"
                              value={inputUid}
                              onChange={(e) => setInputUid(e.target.value.replace(/\D/g, ''))}
                              placeholder="e.g. 28419084"
                              className="w-full p-2.5 bg-black/40 border border-white/10 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-400 uppercase font-black tracking-widest font-mono block">Server / Region</label>
                            <select
                              value={uidRegion}
                              onChange={(e) => setUidRegion(e.target.value)}
                              className="w-full p-2.5 bg-black/60 border border-white/10 rounded-xl text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
                            >
                              <option value="BD">Bangladesh (BD)</option>
                              <option value="IN">India (IN)</option>
                              <option value="SG">Singapore (SG)</option>
                              <option value="Global">Global / Europe</option>
                            </select>
                          </div>
                        </div>

                        <button
                          onClick={handleVerifyUid}
                          disabled={isVerifyingUid}
                          className="w-full py-2.5 btn-cyber-cyan text-xs font-gaming font-bold uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 shadow"
                        >
                          {isVerifyingUid ? (
                            <span className="flex items-center gap-2">
                              <span className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></span>
                              <span>Scanning Garena DB...</span>
                            </span>
                          ) : (
                            <span>Verify Player ID 🔍</span>
                          )}
                        </button>
                      </div>

                      {/* Scanning animation effect overlay */}
                      {isVerifyingUid && (
                        <div className="absolute inset-x-0 h-1 bg-cyan-500 shadow-[0_0_15px_#22d3ee] animate-[bounce_1.5s_infinite] opacity-65 left-0"></div>
                      )}

                      {/* Verified User Card output */}
                      {uidVerifiedGamer && (
                        <div className="p-4 rounded-2xl border border-cyan-500/20 bg-cyan-950/20 space-y-3 animate-fade-in relative">
                          <div className="absolute top-2 right-2 flex items-center gap-1 text-[8px] bg-emerald-500/20 text-emerald-400 font-black px-1.5 py-0.5 rounded uppercase font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                            <span>Verified</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div>
                              <p className="text-[8px] text-slate-400 uppercase font-mono font-bold">Gamer Nickname</p>
                              <p className="text-white font-gaming font-black tracking-wider truncate uppercase">{uidVerifiedGamer.nickname}</p>
                            </div>
                            <div>
                              <p className="text-[8px] text-slate-400 uppercase font-mono font-bold">Garena Server</p>
                              <p className="text-slate-300 font-bold">{uidVerifiedGamer.region}</p>
                            </div>
                          </div>
                          <div className="pt-2 border-t border-cyan-500/10 flex justify-between items-center">
                            <div>
                              <p className="text-[7px] text-slate-400 uppercase font-mono block">Recommended Pack</p>
                              <p className="text-[10px] text-amber-400 font-bold">{uidVerifiedGamer.recPack}</p>
                            </div>
                            <button
                              onClick={() => {
                                setInputUid(inputUid);
                                setActivePage('diamond');
                              }}
                              className="px-3 py-1 bg-cyan-500 text-black text-[9px] font-gaming font-bold uppercase rounded-lg hover:bg-cyan-400 transition-all shadow"
                            >
                              Top-Up 💎
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-[9px] text-slate-500 font-mono text-center pt-2 relative z-10">
                      Garena API Verification Node ID: <span className="text-cyan-600 font-bold">AISTUDIO_N_01</span>
                    </div>
                  </div>

                  {/* Right block: Evo Weapons Simulator */}
                  <div className="lg:col-span-7 p-6 rounded-3xl border border-purple-500/10 bg-gradient-to-br from-[#12061e]/50 to-black/50 backdrop-blur-xl relative flex flex-col justify-between min-h-[360px]">
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] text-purple-400 font-black tracking-widest uppercase font-mono px-2 py-0.5 rounded bg-purple-500/10">Showcase Lab</span>
                          <h3 className="text-lg font-gaming font-black text-white uppercase tracking-wider mt-2">Evolution Gun Simulator</h3>
                          <p className="text-[11px] text-slate-400">Interact with rare Free Fire evo weapon tiers to analyze stats across upgrade levels (Level 1 to 7 Max).</p>
                        </div>

                        {/* Weapon select */}
                        <div className="flex gap-1">
                          {['cobra', 'draco', 'megalodon'].map((w) => (
                            <button
                              key={w}
                              onClick={() => { setSelectedEvoWeapon(w); setSelectedWeaponLvl(7); }}
                              className={`px-2 py-1 text-[9px] font-gaming font-bold uppercase rounded-lg border transition-all ${
                                selectedEvoWeapon === w
                                  ? 'bg-purple-500 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                                  : 'bg-black/40 border-white/5 text-slate-400 hover:text-white'
                              }`}
                            >
                              {w}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Evo gun display details and specs */}
                      {(() => {
                        let gunName = "MP40 Predatory Cobra";
                        let damage = 55;
                        let rateOfFire = 75;
                        let reload = 40;
                        let perk = "Double Damage & Fire Rate. Spawn beautiful wing cobra kill-feed effects.";
                        let imgUrl = "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop";

                        if (selectedEvoWeapon === 'draco') {
                          gunName = "AK47 Blue Flame Draco";
                          damage = 65;
                          rateOfFire = 60;
                          reload = 35;
                          perk = "Bonus damage on Gloo Walls, special blue flame firing glow, exclusive emote unlocked.";
                          imgUrl = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop";
                        } else if (selectedEvoWeapon === 'megalodon') {
                          gunName = "SCAR Megalodon Alpha";
                          damage = 58;
                          rateOfFire = 70;
                          reload = 38;
                          perk = "Extra damage on vests & helmets. Unleashes giant shark bite reload VFX animation.";
                          imgUrl = "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=600&auto=format&fit=crop";
                        }

                        // Adjust attributes based on Level (Scale stats)
                        const multiplier = selectedWeaponLvl / 7;
                        const currentDamage = Math.round(damage * (0.6 + multiplier * 0.4));
                        const currentRateOfFire = Math.round(rateOfFire * (0.6 + multiplier * 0.4));
                        const currentReload = Math.round(reload * (0.7 + multiplier * 0.3));

                        return (
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2">
                            
                            {/* Weapon stats col */}
                            <div className="md:col-span-6 space-y-3.5">
                              <h4 className="text-sm font-gaming font-bold text-white uppercase">{gunName} <span className="text-purple-400">LVL {selectedWeaponLvl}</span></h4>
                              
                              <div className="space-y-2.5">
                                <div className="space-y-1">
                                  <div className="flex justify-between text-[9px] font-mono font-bold text-slate-400">
                                    <span>Weapon Damage</span>
                                    <span className="text-white">{currentDamage} / 100</span>
                                  </div>
                                  <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500" style={{ width: `${currentDamage}%` }}></div>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex justify-between text-[9px] font-mono font-bold text-slate-400">
                                    <span>Rate of Fire</span>
                                    <span className="text-white">{currentRateOfFire} / 100</span>
                                  </div>
                                  <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500" style={{ width: `${currentRateOfFire}%` }}></div>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex justify-between text-[9px] font-mono font-bold text-slate-400">
                                    <span>Reload Speed</span>
                                    <span className="text-white">{currentReload} / 100</span>
                                  </div>
                                  <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-gradient-to-r from-amber-500 to-purple-500 transition-all duration-500" style={{ width: `${currentReload}%` }}></div>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-slate-900/50 border border-purple-500/10 rounded-xl">
                                <p className="text-[8px] uppercase font-mono font-black text-purple-400">Level Perks & Abilities</p>
                                <p className="text-[10px] text-slate-300 leading-normal mt-1 italic">{selectedWeaponLvl >= 4 ? perk : "Upgrade to Level 4+ to unlock premium Garena weapon abilities & special bullet impacts."}</p>
                              </div>
                            </div>

                            {/* Level selector and weapon preview block col */}
                            <div className="md:col-span-6 flex flex-col justify-between space-y-4">
                              <div className="relative aspect-video rounded-xl overflow-hidden border border-white/5 bg-slate-950 flex items-center justify-center p-2 group">
                                <img src={imgUrl} alt={gunName} className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-all duration-700 rounded-lg" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
                                  <span className="text-[8px] font-mono font-extrabold text-slate-400">Interactive 3D Render Lab</span>
                                </div>
                              </div>

                              {/* Selector levels 1 to 7 */}
                              <div className="space-y-1">
                                <p className="text-[8px] uppercase font-mono text-slate-400 font-bold">Select Weapon Level</p>
                                <div className="grid grid-cols-7 gap-1">
                                  {[1, 2, 3, 4, 5, 6, 7].map((lvl) => (
                                    <button
                                      key={lvl}
                                      onClick={() => setSelectedWeaponLvl(lvl)}
                                      className={`py-1.5 rounded text-[11px] font-gaming font-extrabold transition-all border ${
                                        selectedWeaponLvl === lvl
                                          ? 'bg-purple-500 border-purple-400 text-white shadow'
                                          : 'bg-black/30 border-white/5 text-slate-400 hover:text-white'
                                      }`}
                                    >
                                      {lvl}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>

                          </div>
                        );
                      })()}
                    </div>

                    <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                      <p className="text-slate-400 text-center sm:text-left">Want this skin? Grab high-level accounts from our catalog.</p>
                      <button onClick={() => setActivePage('accounts')} className="px-4 py-1.5 btn-cyber-gold text-[9px] font-gaming font-bold uppercase tracking-widest rounded-lg flex items-center gap-1">
                        View Accounts <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </section>

                {/* FEATURED DIAMONDS GRID WITH BEAUTIFUL REAL IMAGES */}
                <section className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <div>
                      <p className="text-[10px] text-cyan-400 uppercase font-black tracking-wider">Top Packages</p>
                      <h3 className="text-lg font-bold font-gaming text-white uppercase">Featured Top-ups (Rowdy Diamond Store rates)</h3>
                    </div>
                    <button onClick={() => setActivePage('diamond')} className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-bold">
                      View All Top-ups <span className="text-[14px]">→</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {diamonds.filter(d => d.type === 'uid').slice(0, 4).map((item) => (
                      <div
                        key={item.id}
                        className="relative rounded-3xl p-5 border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-cyan-500/30 group hover:shadow-[0_0_30px_rgba(6,182,212,0.12)] flex flex-col justify-between min-h-[260px]"
                      >
                        {/* Premium Glare / Glow Effect */}
                        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
                        
                        <div className="space-y-3 relative z-10">
                          {/* Image Thumbnail representer */}
                          {item.image && (
                            <div className="relative w-full h-24 rounded-2xl overflow-hidden border border-white/5 bg-slate-950">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-all duration-700"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-2 right-2">
                                <span className="text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded bg-cyan-500 text-black uppercase font-mono">
                                  {item.bonusText || "+10%"}
                                </span>
                              </div>
                            </div>
                          )}

                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 bg-slate-950/80 border border-cyan-500/20 rounded-xl shrink-0">
                                <Gem className="w-4.5 h-4.5 text-cyan-400" />
                              </div>
                              <div>
                                <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 block">Diamonds</span>
                                <span className="text-base font-black font-gaming text-cyan-400 tracking-tight">{item.diamondsCount}</span>
                              </div>
                            </div>

                            {item.badge && (
                              <span className="text-[8px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-extrabold uppercase font-mono tracking-wider animate-pulse">
                                {item.badge}
                              </span>
                            )}
                          </div>

                          <h4 className="text-[11px] font-black font-gaming text-white uppercase tracking-wider truncate pt-1">{item.name}</h4>
                        </div>

                        <div className="space-y-2.5 pt-3 border-t border-white/5 relative z-10">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] text-slate-400 font-bold uppercase font-mono">LKR Price</span>
                            <span className="text-sm font-black font-gaming text-white">{formatLKR(item.price)}</span>
                          </div>

                          <button
                            onClick={() => handleTriggerCheckout('diamond', item)}
                            className="w-full py-2.5 btn-cyber-cyan text-[10px] font-gaming tracking-widest font-black uppercase rounded-xl flex items-center justify-center gap-1 shadow"
                          >
                            Proceed Buy ⚡
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* VIP Elite Leaderboard rankings */}
                <LeaderboardComponent
                  leaderboardData={leaderboard}
                  category={leaderboardCategory}
                  setCategory={setLeaderboardCategory}
                  language={language}
                />

              </div>
            )}

            {/* ==================== VIEW 2: DEDICATED DIAMOND STORE ==================== */}
            {activePage === 'diamond' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest font-details">
                      <Gem className="w-4 h-4 animate-bounce" />
                      <span>Instant Top-Up Panel</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold font-gaming text-white tracking-wide">DIAMOND STORE</h3>
                    <p className="text-xs text-slate-400 mt-1">Select your desired diamond package or membership below.</p>
                  </div>

                  {/* Toggle category filter */}
                  <div className="flex p-1 bg-[#030612]/60 border border-white/10 rounded-xl max-w-sm w-full md:w-auto">
                    <button
                      onClick={() => setDiamondTab('uid')}
                      className={`flex-1 py-2 px-4 text-[10px] font-gaming font-bold tracking-widest uppercase rounded-lg transition-all ${
                        diamondTab === 'uid' ? 'bg-cyan-500 text-black shadow' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      UID Top-Up
                    </button>
                    <button
                      onClick={() => setDiamondTab('ingame')}
                      className={`flex-1 py-2 px-4 text-[10px] font-gaming font-bold tracking-widest uppercase rounded-lg transition-all ${
                        diamondTab === 'ingame' ? 'bg-cyan-500 text-black shadow' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      In-Game Promo
                    </button>
                  </div>
                </div>

                {diamondTab === 'uid' ? (
                  <div className="space-y-12">
                    {/* DIAMOND PACKAGES CATEGORY */}
                    <div className="space-y-5">
                      <div className="flex items-center gap-3 border-b border-white/5 pb-2">
                        <Gem className="w-5 h-5 text-cyan-400 animate-pulse" />
                        <h4 className="text-sm font-black font-gaming text-slate-200 tracking-wider uppercase">
                          {isSi ? '💎 ඩයමන්ඩ් පැකේජ (UID)' : '💎 DIAMOND TOP-UP PACKAGES (UID)'}
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {activeDiamonds.filter(item => item.category === 'diamonds').map((item) => (
                          <div
                            key={item.id}
                            className="relative rounded-3xl p-5 border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-cyan-500/30 group hover:shadow-[0_0_30px_rgba(6,182,212,0.12)] flex flex-col justify-between min-h-[280px]"
                          >
                            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
                            <div className="space-y-3 relative z-10">
                              {item.image && (
                                <div className="relative w-full h-24 rounded-2xl overflow-hidden border border-white/5 bg-slate-950">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-all duration-700"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="absolute top-2 right-2">
                                    <span className="text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded bg-cyan-500 text-black uppercase font-mono">
                                      {item.bonusText || "Instant"}
                                    </span>
                                  </div>
                                </div>
                              )}
                              <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                  <div className="p-1.5 bg-slate-950/80 border border-cyan-500/20 rounded-xl shrink-0">
                                    <Gem className="w-4.5 h-4.5 text-cyan-400" />
                                  </div>
                                  <div>
                                    <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 block">Diamonds</span>
                                    <span className="text-base font-black font-gaming text-cyan-400 tracking-tight">{item.diamondsCount}</span>
                                  </div>
                                </div>
                                {item.badge && (
                                  <span className="text-[8px] uppercase font-black px-1.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-mono tracking-wider shadow">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <div>
                                <h4 className="text-xs font-black font-gaming text-white uppercase tracking-wider truncate pt-1">{item.name}</h4>
                              </div>
                            </div>
                            <div className="space-y-2.5 pt-3 border-t border-white/5 relative z-10">
                              <div className="flex justify-between items-end">
                                <div className="text-left font-mono">
                                  <span className="text-[9px] text-slate-500 line-through block">{formatLKR(Math.ceil(item.price * 1.25))}</span>
                                  <span className="text-xs font-black text-cyan-400">{formatLKR(item.price)}</span>
                                </div>
                                <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-950/20 border border-emerald-500/10 px-1.5 py-0.5 rounded-md">
                                  -20% OFF
                                </span>
                              </div>
                              <button
                                onClick={() => handleTriggerCheckout('diamond', item)}
                                className="w-full py-2.5 btn-cyber-cyan text-[10px] font-gaming tracking-widest font-black uppercase rounded-xl flex items-center justify-center gap-1.5 shadow"
                              >
                                <Zap className="w-3.5 h-3.5" /> <span>{isSi ? 'දැන් ගන්න ⚡' : 'Buy Now ⚡'}</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MEMBERSHIPS CATEGORY (Baasil Web Layout Style) */}
                    <div className="space-y-6 pt-6">
                      {/* Subscriptions & Bundles Premium Title Banner */}
                      <div className="w-full bg-[#f0f6ff] border border-blue-100/80 rounded-lg py-3 px-4 flex items-center justify-center gap-3 shadow-sm">
                        <Package className="w-4 h-4 text-[#4f8be0] shrink-0" />
                        <h4 className="text-xs sm:text-sm font-extrabold font-sans text-[#4f8be0] tracking-widest uppercase text-center select-none">
                          {isSi ? '🎟️ දායකත්ව සහ බන්ඩල්' : 'SUBSCRIPTIONS & BUNDLES'}
                        </h4>
                        <Package className="w-4 h-4 text-[#4f8be0] shrink-0" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5">
                        {activeDiamonds.filter(item => item.category === 'memberships').map((item) => (
                          <div
                            key={item.id}
                            className="bg-[#f5f9ff] border border-[#d6e5fa] rounded-lg overflow-hidden hover:shadow-xl hover:border-blue-400/40 transition-all duration-300 flex flex-col justify-between min-h-[290px] group"
                          >
                            {/* Card Content Area */}
                            <div className="p-4 flex flex-col items-center flex-grow">
                              {/* Centered Image with custom size constraint */}
                              {item.image && (
                                <div className="w-full h-32 flex items-center justify-center bg-transparent relative">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="max-h-full max-w-full object-contain filter brightness-100 group-hover:scale-105 transition-all duration-500"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              )}
                              
                              {/* Left Aligned Text Info */}
                              <div className="w-full text-left mt-3 pl-1">
                                <span className="text-[9px] font-bold text-[#5b96df] uppercase tracking-wider block font-sans truncate">
                                  {item.name}
                                </span>
                                <span className="text-sm font-extrabold text-[#4783d0] mt-1 block font-mono">
                                  RS.{item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                </span>
                              </div>
                            </div>

                            {/* Solid Blue Button stretching end-to-end */}
                            <button
                              onClick={() => handleTriggerCheckout('diamond', item)}
                              className="w-full py-3 bg-[#4d8be2] hover:bg-[#3574cc] text-[10px] font-bold text-white uppercase tracking-wider transition-colors font-sans border-t border-[#d6e5fa]/40"
                            >
                              {isSi ? 'කරත්තයට එක් කරන්න' : 'ADD TO CART'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {activeDiamonds.map((item) => (
                      <div
                        key={item.id}
                        className="relative rounded-3xl p-5 border border-white/10 bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-cyan-500/30 group hover:shadow-[0_0_30px_rgba(6,182,212,0.12)] flex flex-col justify-between min-h-[280px]"
                      >
                        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
                        <div className="space-y-3 relative z-10">
                          {item.image && (
                            <div className="relative w-full h-24 rounded-2xl overflow-hidden border border-white/5 bg-slate-950">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-all duration-700"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute top-2 right-2">
                                <span className="text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded bg-cyan-500 text-black uppercase font-mono">
                                  {item.bonusText || "+10%"}
                                </span>
                              </div>
                            </div>
                          )}
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 bg-slate-950/80 border border-cyan-500/20 rounded-xl shrink-0">
                                <Gem className="w-4.5 h-4.5 text-cyan-400" />
                              </div>
                              <div>
                                <span className="text-[8px] uppercase font-mono tracking-widest text-slate-500 block">Diamonds</span>
                                <span className="text-base font-black font-gaming text-cyan-400 tracking-tight">{item.diamondsCount}</span>
                              </div>
                            </div>
                            {item.badge && (
                              <span className="text-[8px] uppercase font-black px-1.5 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-mono tracking-wider shadow">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <h4 className="text-xs font-black font-gaming text-white uppercase tracking-wider truncate pt-1">{item.name}</h4>
                          </div>
                        </div>
                        <div className="space-y-2.5 pt-3 border-t border-white/5 relative z-10">
                          <div className="flex justify-between items-end">
                            <div className="text-left font-mono">
                              <span className="text-[9px] text-slate-500 line-through block">{formatLKR(Math.ceil(item.price * 1.25))}</span>
                              <span className="text-xs font-black text-cyan-400">{formatLKR(item.price)}</span>
                            </div>
                            <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-950/20 border border-emerald-500/10 px-1.5 py-0.5 rounded-md">
                              -20% OFF
                            </span>
                          </div>
                          <button
                            onClick={() => handleTriggerCheckout('diamond', item)}
                            className="w-full py-2.5 btn-cyber-cyan text-[10px] font-gaming tracking-widest font-black uppercase rounded-xl flex items-center justify-center gap-1.5 shadow"
                          >
                            <Zap className="w-3.5 h-3.5" /> <span>{isSi ? 'දැන් ගන්න ⚡' : 'Buy Now ⚡'}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ==================== VIEW 3: DEDICATED AC STORE ==================== */}
            {activePage === 'accounts' && (
              <div className="space-y-8 animate-fade-in">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-amber-500 text-xs font-bold uppercase tracking-widest font-details">
                      <ShoppingBag className="w-4 h-4" />
                      <span>Buy & Sell Game Accounts</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-extrabold font-gaming text-white tracking-wide">ACCOUNT STORE</h3>
                    <p className="text-xs text-slate-400 mt-1">Explore rare evolution-level Free Fire accounts ready for bind.</p>
                  </div>

                  {/* Filters search */}
                  <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                    <div className="flex-1 md:flex-none relative">
                      <input
                        type="text"
                        placeholder="Search spec (e.g. Cobra, Sakura)"
                        value={accountSearch}
                        onChange={(e) => setAccountSearch(e.target.value)}
                        className="w-full md:w-64 pl-9 pr-4 py-2 bg-black/40 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 transition-all font-mono"
                      />
                      <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    </div>
                    <select
                      value={accountFilterStatus}
                      onChange={(e) => setAccountStatusFilter(e.target.value)}
                      className="bg-black/60 border border-white/10 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none"
                    >
                      <option value="All">All Status</option>
                      <option value="Available">Available Only</option>
                      <option value="Sold">Sold Only</option>
                    </select>
                    <select
                      value={accountPriceSort}
                      onChange={(e) => setAccountPriceSort(e.target.value)}
                      className="bg-black/60 border border-white/10 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none"
                    >
                      <option value="Default">Default Sort</option>
                      <option value="LowToHigh">Price: Low to High</option>
                      <option value="HighToLow">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredAccounts.map((acc) => {
                    const isSold = acc.status === 'Sold';
                    return (
                      <div key={acc.id} className="cyber-card rounded-2xl overflow-hidden flex flex-col justify-between group">
                        
                        {/* Thumbnail Image */}
                        <div className="relative aspect-video w-full overflow-hidden bg-slate-900 border-b border-white/5">
                          <img src={acc.image} alt={acc.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 brightness-90" />
                          <div className="absolute top-3 left-3 flex gap-1.5">
                            <span className={`px-2.5 py-1 text-[9px] font-gaming uppercase tracking-widest font-black rounded-lg ${
                              isSold ? 'bg-red-600 text-white shadow' : 'bg-emerald-500 text-black shadow'
                            }`}>
                              {acc.status}
                            </span>
                            <span className="px-2 py-0.5 text-[9px] font-mono bg-slate-950/80 border border-slate-800 rounded-md text-slate-300">
                              Lvl {acc.level}
                            </span>
                          </div>
                          <div className="absolute bottom-2 right-2 px-2 py-0.5 text-[9px] font-mono bg-slate-950/85 border border-slate-800/50 rounded text-slate-400 flex items-center gap-1">
                            <ThumbsUp className="w-3 h-3 text-cyan-400" /> {acc.likes}
                          </div>
                        </div>

                        {/* Specs specs list */}
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-3">
                            <div>
                              <h4 className="text-xs font-black font-gaming text-white uppercase tracking-wide leading-snug truncate">{acc.title}</h4>
                              <p className="text-[9px] font-mono text-slate-500 mt-0.5 uppercase tracking-wider">Login link: {acc.loginType}</p>
                            </div>

                            {acc.evoGuns.length > 0 && (
                              <div className="space-y-1">
                                <p className="text-[9px] text-slate-400 font-details uppercase font-bold tracking-wider">🔥 Evolution Weapons</p>
                                <div className="flex flex-wrap gap-1">
                                  {acc.evoGuns.map((gun, idx) => (
                                    <span key={idx} className="px-2 py-0.5 bg-cyan-950/40 text-cyan-400 text-[9px] font-semibold border border-cyan-500/10 rounded-md tracking-wide">
                                      {gun}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {acc.bundles.length > 0 && (
                              <div className="space-y-1">
                                <p className="text-[9px] text-slate-400 font-details uppercase font-bold tracking-wider">✨ Rare Clothing Bundles</p>
                                <div className="flex flex-wrap gap-1">
                                  {acc.bundles.map((bundle, idx) => (
                                    <span key={idx} className="px-2 py-0.5 bg-amber-950/40 text-amber-400 text-[9px] font-semibold border border-amber-500/10 rounded-md tracking-wide">
                                      {bundle}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Purchase price action bar */}
                          <div className="pt-3 border-t border-slate-900/60 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-slate-500 block uppercase font-mono tracking-widest">Pricing</span>
                              <span className="text-base font-black font-mono text-cyan-400">{formatLKR(acc.price)}</span>
                            </div>

                            <button
                              disabled={isSold}
                              onClick={() => handleTriggerCheckout('account', acc)}
                              className={`px-5 py-2.5 rounded-xl text-[10px] font-gaming tracking-widest uppercase transition-all flex items-center gap-1 ${
                                isSold ? 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed' : 'btn-cyber-cyan'
                              }`}
                            >
                              {isSold ? 'SOLD' : 'BUY NOW'}
                            </button>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>

                {/* TRADING AGREEMENT RULES PANEL (📜 Embedded at bottom of the account store) */}
                <section className="space-y-6 pt-12 border-t border-white/5 select-none">
                  <div className="pb-3 border-b border-white/5">
                    <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest font-mono">Official Trading Agreement & Rules</p>
                    <h3 className="text-lg md:text-xl font-extrabold font-gaming text-white tracking-wide uppercase">ගිවිසුම් ගනුදෙනු එකඟතා පත්‍රය</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">නිතී රීති Rowdy diamond store website එකෙ විදියටම පහත දක්වා ඇත.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-5 rounded-2xl liquid-glass space-y-2">
                      <span className="w-8 h-8 rounded-lg bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold font-mono text-xs">01</span>
                      <h4 className="text-xs font-black font-gaming text-white uppercase tracking-wide">Account Warranty / ගිණුම් වගකීම</h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-details">අප ආයතනයෙන් මිලදී ගන්නා සෑම Free Fire ගිණුමකටම (Account) දින 15ක පූර්ණ වගකීම් කාලයක් (Warranty) හිමිවේ.</p>
                    </div>

                    <div className="p-5 rounded-2xl liquid-glass space-y-2">
                      <span className="w-8 h-8 rounded-lg bg-amber-950/40 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold font-mono text-xs">02</span>
                      <h4 className="text-xs font-black font-gaming text-white uppercase tracking-wide">Free SVIP Membership / නොමිලේ SVIP</h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-details">රුපියල් 40,000/- හෝ ඊට වැඩි වටිනාකමකින් යුත් ගිණුම් මිලදී ගන්නා පාරිභෝගිකයින් සඳහා විශේෂ SVIP MEMBERSHIP එකක් සම්පූර්ණයෙන්ම නොමිලේ (Free) ලබා දෙනු ඇත.</p>
                    </div>

                    <div className="p-5 rounded-2xl liquid-glass space-y-2">
                      <span className="w-8 h-8 rounded-lg bg-red-950/40 border border-red-500/20 text-red-400 flex items-center justify-center font-bold font-mono text-xs">03</span>
                      <h4 className="text-xs font-black font-gaming text-white uppercase tracking-wide">Late Payment Policy / ප්‍රමාද ගාස්තු</h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-details">නියමිත දිනට ගෙවීම් ප්‍රමාද වුවහොත්, දින 5ක් ප්‍රමාද වන සෑම දිනකටම රු. 100/- බැගින් අමතර ප්‍රමාද ගාස්තුවක් එකතු වේ. ගෙවීම් දින 10ක් ප්‍රමාද වුවහොත් රු. 1,000/- ක දඩ මුදලක් අය කරනු ලැබේ.</p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* ==================== VIEW 4: DEDICATED LOGIN / REGISTER PAGE ==================== */}
            {activePage === 'auth' && (
              <div className="max-w-md mx-auto space-y-6 animate-fade-in">
                <div className="p-6 rounded-3xl liquid-glass space-y-6">
                  
                  {/* Tab switch */}
                  <div className="flex p-1 bg-black/40 border border-white/5 rounded-xl">
                    <button
                      onClick={() => setAuthTab('signin')}
                      className={`flex-1 py-2.5 text-xs font-gaming font-bold tracking-widest uppercase rounded-lg transition-all ${
                        authTab === 'signin' ? 'bg-cyan-500 text-black shadow' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => setAuthTab('register')}
                      className={`flex-1 py-2.5 text-xs font-gaming font-bold tracking-widest uppercase rounded-lg transition-all ${
                        authTab === 'register' ? 'bg-cyan-500 text-black shadow' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Register
                    </button>
                  </div>

                  {/* Sign In View */}
                  {authTab === 'signin' && (
                    <div className="space-y-4">
                      <div className="text-center space-y-1">
                        <h3 className="text-lg font-bold font-gaming text-white uppercase tracking-wider">Welcome Back</h3>
                        <p className="text-[11px] text-slate-400">Sign in to save payment details & track placed orders instantly.</p>
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase tracking-wider block">Username</label>
                          <input
                            type="text"
                            value={signInUser}
                            onChange={(e) => setSignInUser(e.target.value)}
                            placeholder="Enter username"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase tracking-wider block">Password</label>
                          <input
                            type="password"
                            value={signInPass}
                            onChange={(e) => setSignInPass(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSignIn()}
                            placeholder="••••••••"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs"
                          />
                        </div>

                        {signInError && (
                          <div className="p-2 bg-red-950/40 border border-red-500/20 text-red-400 text-[10px] font-semibold text-center rounded-lg">
                            {signInError}
                          </div>
                        )}

                        <button
                          onClick={handleSignIn}
                          className="w-full py-3 btn-cyber-cyan text-xs font-gaming tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5 shadow"
                        >
                          Authenticate Account
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Register View */}
                  {authTab === 'register' && (
                    <div className="space-y-4 animate-fade-in">
                      <div className="text-center space-y-1">
                        <h3 className="text-lg font-bold font-gaming text-white uppercase tracking-wider">{t("Create Account")}</h3>
                        <p className="text-[11px] text-slate-400">{t("Join Rowdy Store to unlock personalized dashboards & order traces.")}</p>
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase block">{t("Username")}</label>
                          <input
                            type="text"
                            value={regUser}
                            onChange={(e) => setRegUser(e.target.value)}
                            placeholder="e.g. sithuviliBoy"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase block">{t("Gmail Address")}</label>
                          <input
                            type="email"
                            value={regGmail}
                            onChange={(e) => setRegGmail(e.target.value)}
                            placeholder="e.g. sithuvili@gmail.com"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase block">{t("Phone / WhatsApp Number")}</label>
                          <input
                            type="text"
                            value={regWhatsapp}
                            onChange={(e) => setRegWhatsapp(e.target.value)}
                            placeholder="e.g. 0718344050"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs font-mono"
                          />
                        </div>
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase block">Password</label>
                          <input
                            type="password"
                            value={regPass}
                            onChange={(e) => setRegPass(e.target.value)}
                            placeholder="Create strong password"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs"
                          />
                        </div>
                        <div className="space-y-1 text-xs">
                          <label className="text-slate-400 font-semibold uppercase block">{t("Confirm Password")}</label>
                          <input
                            type="password"
                            value={regConfirmPass}
                            onChange={(e) => setRegConfirmPass(e.target.value)}
                            placeholder="Confirm password"
                            className="w-full p-2.5 rounded-xl glass-input text-white focus:outline-none text-xs"
                          />
                        </div>

                        {regError && (
                          <div className="p-2 bg-red-950/40 border border-red-500/20 text-red-400 text-[10px] font-semibold text-center rounded-lg">
                            {regError}
                          </div>
                        )}

                        <button
                          onClick={handleRegister}
                          className="w-full py-3 btn-cyber-cyan text-xs font-gaming tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5 shadow"
                        >
                          {t("Create Secure Profile")}
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* ==================== VIEW 5: DEDICATED TRACKING / MY ORDERS / PROFILE ==================== */}
            {activePage === 'tracking' && (
              <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
                
                {/* FOR GUEST (NOT LOGGED IN) */}
                {!loggedCustomer ? (
                  <div className="space-y-8">
                    <div className="relative rounded-3xl border border-white/5 bg-gradient-to-br from-[#060b1e]/40 to-[#02050f]/40 p-6 md:p-8 overflow-hidden backdrop-blur-md">
                      <div className="max-w-xl mx-auto text-center space-y-6 relative z-10">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 mb-1">
                          <Search className="w-6 h-6 animate-pulse" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-xl md:text-2xl font-bold font-gaming text-white uppercase tracking-wider">{t("TRACK YOUR ORDER STATUS")}</h3>
                          <p className="text-xs text-slate-400 max-w-sm mx-auto">{t("Enter your WhatsApp number to check the processing stage of your top-up or account order.")}</p>
                        </div>

                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Enter WhatsApp number (e.g. 0718344050)"
                            value={trackWhatsapp}
                            onChange={(e) => setTrackWhatsapp(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleGuestTrackOrders()}
                            className="flex-1 px-4 py-2.5 bg-black/40 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                          />
                          <button
                            onClick={handleGuestTrackOrders}
                            disabled={isSearchingTrack}
                            className="px-5 py-2.5 btn-cyber-cyan rounded-xl text-xs font-gaming flex items-center gap-1.5 shrink-0"
                          >
                            <span>Find Order</span>
                          </button>
                        </div>

                        {/* Guest search results */}
                        {trackResults.length > 0 && (
                          <div className="text-left space-y-4 pt-4 max-h-[350px] overflow-y-auto pr-1 animate-fade-in">
                            {trackResults.map((o) => {
                              let badgeColor = "bg-amber-500/25 text-amber-400";
                              if (o.status === 'Completed') badgeColor = "bg-emerald-500/25 text-emerald-400";
                              if (o.status === 'Processing') badgeColor = "bg-blue-500/25 text-blue-400";
                              if (o.status === 'Cancelled') badgeColor = "bg-red-500/25 text-red-400";

                              return (
                                <div key={o.id} className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3.5">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <span className="text-[9px] text-slate-500 font-mono block">{o.id}</span>
                                      <h5 className="text-xs font-bold text-white uppercase">{o.productName}</h5>
                                    </div>
                                    <span className={`px-2.5 py-1 rounded text-[9px] uppercase font-bold tracking-wider ${badgeColor}`}>
                                      {o.status}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 pt-2 border-t border-slate-900 font-mono">
                                    <div>
                                      <p className="text-[9px] text-slate-500">Player UID / Nickname</p>
                                      <p className="text-slate-200 font-semibold truncate">{o.playerUID || o.gameLoginInfo?.user || 'N/A'}</p>
                                    </div>
                                    <div>
                                      <p className="text-[9px] text-slate-500">Transaction Price</p>
                                      <p className="text-amber-400 font-semibold">{formatLKR(o.price)}</p>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Upsell registered profile card */}
                    <div className="p-6 rounded-3xl liquid-glass border border-cyan-500/10 flex flex-col md:flex-row items-center gap-6 justify-between bg-gradient-to-r from-cyan-950/10 to-transparent">
                      <div className="space-y-2 text-center md:text-left">
                        <span className="text-[9px] font-black tracking-widest px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 uppercase font-mono">Guild Membership</span>
                        <h4 className="text-lg font-gaming font-extrabold text-white">{t("Unlock Your Rowdy Player Profile!")}</h4>
                        <p className="text-xs text-slate-400 max-w-lg">{t("Register a secure profile to automatically save your transaction history, track active account installment plans, edit personal settings, and climb the store VIP rankings.")}</p>
                      </div>
                      <button onClick={() => { setActivePage('auth'); setAuthTab('register'); }} className="px-6 py-3 bg-cyan-500 text-black text-xs font-gaming font-bold uppercase tracking-wider rounded-xl hover:bg-cyan-400 transition-all shadow shrink-0">
                        Register Profile Now
                      </button>
                    </div>
                  </div>
                ) : (
                  
                  // REGISTERED USER DETAILED PROFILE DASHBOARD
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left profile column details */}
                    <div className="lg:col-span-4 space-y-6">
                      <div className="p-6 rounded-3xl border border-white/5 bg-gradient-to-b from-slate-900/60 to-black/60 relative overflow-hidden backdrop-blur-md">
                        <div className="absolute top-0 right-0 p-3">
                          <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-black tracking-widest uppercase font-mono">SVIP Patron</span>
                        </div>

                        <div className="flex flex-col items-center text-center space-y-4 pt-4">
                          <div className="relative">
                            <div className="w-18 h-18 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 p-0.5 flex items-center justify-center shadow-lg">
                              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-white font-gaming text-2xl font-black uppercase">
                                {loggedCustomer.username.slice(0, 2)}
                              </div>
                            </div>
                            <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-cyan-500 border-2 border-slate-950 text-[10px] text-black font-extrabold flex items-center justify-center font-mono animate-bounce">LV3</span>
                          </div>

                          <div>
                            <h4 className="text-sm font-gaming font-black text-white uppercase tracking-wider">{loggedCustomer.username}</h4>
                            <p className="text-[9px] text-slate-500 font-semibold font-mono">{loggedCustomer.gmail || 'gamer@gmail.com'}</p>
                          </div>

                          <div className="w-full space-y-1 text-left pt-2 border-t border-white/5">
                            <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase font-mono">
                              <span>Rowdy Elite XP</span>
                              <span>60%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5 p-0.5">
                              <div className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Settings update form details */}
                      <div className="p-6 rounded-3xl liquid-glass border border-white/5 space-y-4">
                        <h5 className="text-xs font-gaming font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/5">
                          Settings Configuration
                        </h5>

                        <div className="space-y-3.5">
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">WhatsApp Contact</label>
                            <input
                              type="text"
                              value={profileEditWhatsapp}
                              onChange={(e) => setProfileEditWhatsapp(e.target.value)}
                              className="w-full px-3 py-2 bg-black/40 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">Gmail Inbox</label>
                            <input
                              type="email"
                              value={profileEditGmail}
                              onChange={(e) => setProfileEditGmail(e.target.value)}
                              className="w-full px-3 py-2 bg-black/40 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase tracking-widest font-black block">New Password (Leave blank to keep)</label>
                            <input
                              type="password"
                              value={profileEditPassword}
                              onChange={(e) => setProfileEditPassword(e.target.value)}
                              className="w-full px-3 py-2 bg-black/40 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
                              placeholder="••••••••"
                            />
                          </div>

                          <button
                            onClick={handleSaveProfileSettings}
                            className="w-full py-2.5 bg-cyan-500 text-black text-[10px] font-gaming font-bold uppercase tracking-widest rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center gap-1.5 shadow"
                          >
                            Save Settings 💾
                          </button>
                          {profileEditStatus && (
                            <p className="text-[10px] font-bold text-center text-emerald-400 mt-2">{profileEditStatus}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right dashboard column details */}
                    <div className="lg:col-span-8 space-y-6">
                      
                      {/* Active Installment progress plans tracker */}
                      <div className="p-6 rounded-3xl border border-purple-500/10 bg-gradient-to-br from-purple-950/5 to-transparent space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <h4 className="text-xs font-gaming font-extrabold text-purple-400 uppercase tracking-wider">
                            Active Installment Plans
                          </h4>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-extrabold font-mono">
                            0 Active Plans
                          </span>
                        </div>
                        <div className="p-4 bg-black/20 border border-white/5 rounded-2xl text-center">
                          <p className="text-xs text-slate-500 italic">No active installment plans found. Purchase any evolution account on installments to view meters.</p>
                        </div>
                      </div>

                      {/* Transaction history logs */}
                      <div className="p-6 rounded-3xl liquid-glass border border-white/5 space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-white/5">
                          <h4 className="text-xs font-gaming font-extrabold text-white uppercase tracking-wider">
                            Transaction Logs
                          </h4>
                          <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-bold uppercase tracking-wider font-mono">
                            Logs Active
                          </span>
                        </div>
                        <div className="p-4 bg-black/20 border border-white/5 rounded-2xl text-center">
                          <p className="text-xs text-slate-500 italic">No previous orders logged. Browse Diamond Store or Account Store to buy.</p>
                        </div>
                      </div>

                    </div>

                  </div>
                )}

              </div>
            )}

          </div>

          {/* Core Footer */}
          <footer className="border-t border-white/5 bg-black/40 py-8 text-center text-xs text-slate-500 space-y-3 z-20 backdrop-blur-md mt-12">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="font-gaming font-bold tracking-wider text-sm text-cyan-400">ROWDY STORE</span>
                <span className="text-slate-800">|</span>
                <p>© 2026 Rowdy Store. All Rights Reserved. Dev in Sri Lanka.</p>
              </div>
              <div className="flex items-center gap-4 text-slate-400">
                <a
                  href="https://wa.me/94718344050"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-all flex items-center gap-1 text-xs"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 animate-pulse" /> WhatsApp Support
                </a>
              </div>
            </div>
          </footer>

        </div>

      </div>

      {/* ==================== DIALOGS & OVERLAYS ==================== */}

      {/* 1. ORDER PLACEMENT SUCCESS DIALOG OVERLAY */}
      {placedOrderDetails && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="max-w-md w-full cyber-card rounded-2xl p-6 text-center space-y-6 shadow-[0_0_50px_rgba(34,197,94,0.15)] relative">
            <div className="w-14 h-14 rounded-full bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="w-9 h-9 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h4 className="text-lg font-bold font-gaming text-white uppercase tracking-wider">ORDER PLACED SUCCESSFULLY!</h4>
              <p className="text-xs text-slate-400">Your transaction request has been logged. Note down your unique Order ID to track its status.</p>
            </div>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl font-mono text-center">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Order Reference ID</p>
              <p className="text-sm font-black text-cyan-400 select-all">{placedOrderDetails.id}</p>
            </div>

            <div className="space-y-2.5">
              <p className="text-[9px] text-amber-400 uppercase font-bold tracking-widest font-details">⚡ INSTANT DELIVERY TIP ⚡</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">Sri Lankan game stores deliver fastest when you send your receipt directly to the admin on WhatsApp! Click below to message our team automatically.</p>

              <button
                onClick={handleRedirectAdminWhatsApp}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-gaming tracking-widest uppercase transition-all shadow flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Admin Direct
              </button>
              <button
                onClick={() => setPlacedOrderResponse(null)}
                className="w-full py-2.5 border border-slate-800 bg-slate-900/30 text-slate-400 hover:text-white rounded-xl text-xs font-semibold tracking-wider uppercase transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. DEDICATED CHECKOUT MODAL COMPONENT */}
      <CheckoutModalComponent
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        productType={checkoutProductType}
        productItem={checkoutProductItem}
        settings={settings}
        loggedCustomer={loggedCustomer}
        onSuccess={handleCheckoutSuccess}
        language={language}
      />

      {/* 3. CORE ADMIN CONTROL PANEL MODAL COMPONENT */}
      <AdminPanelComponent
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        adminToken={adminToken}
        setAdminToken={setAdminToken}
        settings={settings}
        diamonds={diamonds}
        accounts={accounts}
        refreshData={fetchStoreData}
        language={language}
      />

    </div>
  );
}
