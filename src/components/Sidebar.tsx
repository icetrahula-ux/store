import React from 'react';
import {
  Gem,
  ShoppingBag,
  LogIn,
  UserPlus,
  FileText,
  Lock,
  MessageCircle,
  ShieldAlert,
  BookOpen,
  Languages,
  Shield,
  LogOut,
} from 'lucide-react';
import { SINHALA_TRANSLATIONS } from '../data';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  language: 'en' | 'si';
  setLanguage: (lang: 'en' | 'si') => void;
  loggedCustomer: any;
  handleLogout: () => void;
  openAdminModal: () => void;
  isMobileDrawer?: boolean;
  onCloseMobileDrawer?: () => void;
}

export const SidebarComponent: React.FC<SidebarProps> = ({
  activePage,
  setActivePage,
  language,
  setLanguage,
  loggedCustomer,
  handleLogout,
  openAdminModal,
  isMobileDrawer = false,
  onCloseMobileDrawer,
}) => {
  const isSi = language === 'si';
  const t = (text: string) => (isSi ? SINHALA_TRANSLATIONS[text] || text : text);

  const navigate = (page: string) => {
    setActivePage(page);
    if (onCloseMobileDrawer) onCloseMobileDrawer();
  };

  const getBtnClass = (page: string) => {
    const isActive = activePage === page || (page === 'auth' && (activePage === 'auth'));
    return `w-full text-left py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 ${
      isActive
        ? 'bg-white/10 text-cyan-400 shadow-md shadow-cyan-500/5'
        : 'text-slate-300 hover:text-cyan-400 hover:bg-white/5'
    }`;
  };

  const sidebarContent = (
    <>
      {/* Brand logo */}
      <div className="p-4 rounded-2xl liquid-glass flex flex-col items-center text-center space-y-3">
        <div className="w-14 h-14 rounded-full border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.1)]">
          <Shield className="w-7 h-7 text-cyan-400 animate-pulse" />
        </div>
        <div>
          <h2 className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400">ROWDY DIAMOND</h2>
          <h1 className="text-sm font-black font-gaming bg-gradient-to-r from-cyan-400 to-amber-400 bg-clip-text text-transparent">STORE</h1>
        </div>

        {/* User Session Quick Profile */}
        <div className="w-full pt-2 border-t border-white/5 text-left flex flex-col items-center">
          {loggedCustomer ? (
            <div className="w-full text-center">
              <p className="text-[10px] text-emerald-400 font-extrabold uppercase font-gaming truncate max-w-[150px] mx-auto">
                🟢 {loggedCustomer.username}
              </p>
              <button
                onClick={handleLogout}
                className="text-[9px] text-red-400 font-bold hover:underline flex items-center justify-center gap-1 mx-auto mt-0.5"
              >
                <LogOut className="w-2.5 h-2.5" /> {isSi ? 'නික්ම යන්න' : 'Sign Out'}
              </button>
            </div>
          ) : (
            <div className="w-full text-center">
              <span className="text-[10px] text-slate-400 block">{t("Welcome, Guest")}</span>
              <button
                onClick={() => navigate('auth')}
                className="mt-1 text-[10px] font-bold text-cyan-400 hover:underline"
              >
                {t("Sign In / Register")}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Language Switcher */}
      <div className="p-3 rounded-2xl liquid-glass space-y-2">
        <p className="text-[9px] uppercase font-black tracking-widest text-slate-400 flex items-center gap-1.5 justify-center">
          <Languages className="w-3.5 h-3.5 text-cyan-400" />
          <span>{t("Language")}</span>
        </p>
        <div className="flex p-0.5 bg-black/40 border border-white/5 rounded-xl gap-1">
          <button
            onClick={() => setLanguage('en')}
            className={`flex-1 py-1.5 text-[10px] font-bold tracking-wider uppercase rounded-lg transition-all ${
              language === 'en' ? 'bg-cyan-500 text-black shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('si')}
            className={`flex-1 py-1.5 text-[10px] font-bold tracking-wider uppercase rounded-lg transition-all ${
              language === 'si' ? 'bg-cyan-500 text-black shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            සිංහල
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6">
        {/* Services Group */}
        <div className="space-y-1">
          <p className="text-[9px] uppercase font-black tracking-widest text-slate-500 px-3">
            {t("Services")}
          </p>
          <button onClick={() => navigate('diamond')} className={getBtnClass('diamond')}>
            <Gem className="w-4 h-4 text-cyan-400" />
            <span>{t("Diamond Top-up")}</span>
          </button>
          <button onClick={() => navigate('accounts')} className={getBtnClass('accounts')}>
            <ShoppingBag className="w-4 h-4 text-cyan-400" />
            <span>{t("Buy Accounts")}</span>
          </button>
        </div>

        {/* Account Group */}
        <div className="space-y-1">
          <p className="text-[9px] uppercase font-black tracking-widest text-slate-500 px-3">
            {t("Account")}
          </p>
          {!loggedCustomer && (
            <>
              <button onClick={() => navigate('auth')} className={getBtnClass('auth')}>
                <LogIn className="w-4 h-4 text-slate-400" />
                <span>{t("Sign In")}</span>
              </button>
            </>
          )}
          <button onClick={() => navigate('tracking')} className={getBtnClass('tracking')}>
            <FileText className="w-4 h-4 text-slate-400" />
            <span>{t("My Orders")}</span>
          </button>
          <button
            onClick={() => {
              openAdminModal();
              if (onCloseMobileDrawer) onCloseMobileDrawer();
            }}
            className="w-full text-left py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 hover:bg-amber-400/5 flex items-center gap-3 transition-all border border-amber-500/10"
          >
            <Lock className="w-4 h-4 text-amber-400" />
            <span>{t("Seller Portal")}</span>
          </button>
        </div>

        {/* Support Group */}
        <div className="space-y-1">
          <p className="text-[9px] uppercase font-black tracking-widest text-slate-500 px-3">
            {t("Support")}
          </p>
          <a
            href="https://wa.me/94718344050"
            target="_blank"
            rel="noreferrer"
            className="w-full text-left py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-emerald-400 hover:bg-white/5 flex items-center gap-3 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>{t("Contact Us")}</span>
          </a>
          <button onClick={() => navigate('tracking')} className={getBtnClass('rules')}>
            <ShieldAlert className="w-4 h-4 text-slate-400" />
            <span>{t("Privacy Policy")}</span>
          </button>
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="pt-4 border-t border-white/5 text-[9px] text-slate-500 space-y-2 text-center md:text-left">
        <p>© 2026 Rowdy Store. All rights reserved.</p>
        <div className="py-1 px-3 bg-white/5 rounded-full text-center border border-white/5 font-mono text-[9px] text-slate-400 select-all">
          rowdydiamond.store
        </div>
      </div>
    </>
  );

  if (isMobileDrawer) {
    return sidebarContent;
  }

  return (
    <aside className="hidden md:flex flex-col w-72 border-r border-white/10 bg-[#070b1a]/45 backdrop-blur-3xl shrink-0 p-6 space-y-8 sticky top-0 h-screen overflow-y-auto z-20 shadow-[8px_0_32px_rgba(0,0,0,0.45)]">
      {sidebarContent}
    </aside>
  );
};
