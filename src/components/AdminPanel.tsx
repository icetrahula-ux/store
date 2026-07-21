import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  LayoutDashboard,
  ShoppingCart,
  Gem,
  ShoppingBag,
  Settings,
  RefreshCw,
  Eye,
  Trash2,
  Edit,
  Plus,
  Save,
  MessageCircle,
} from 'lucide-react';
import { StoreSettings, DiamondPackage, GameAccount, Order } from '../data';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  settings: StoreSettings;
  diamonds: DiamondPackage[];
  accounts: GameAccount[];
  refreshData: () => Promise<void>;
  language: 'en' | 'si';
}

export const AdminPanelComponent: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  adminToken,
  setAdminToken,
  settings,
  diamonds,
  accounts,
  refreshData,
  language,
}) => {
  const isSi = language === 'si';
  const t = (en: string, si: string) => (isSi ? si : en);

  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActivePage] = useState<'orders' | 'diamonds' | 'accounts' | 'settings'>('orders');

  // Core Data Lists
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);

  // Prices States
  const [diamondPrices, setDiamondPrices] = useState<number[]>([]);

  // Accounts spec form drawer
  const [showAccForm, setShowAccForm] = useState(false);
  const [editAccId, setEditAccId] = useState<string | null>(null);
  const [accTitle, setAccTitle] = useState('');
  const [accPrice, setAccPrice] = useState(0);
  const [accLevel, setAccLevel] = useState(0);
  const [accLikes, setAccLikes] = useState('0');
  const [accLoginType, setAccLoginType] = useState('Facebook');
  const [accImage, setAccImage] = useState('');
  const [accEvoGuns, setAccEvoGuns] = useState('');
  const [accBundles, setAccBundles] = useState('');
  const [accStatus, setAccStatus] = useState('Available');

  // System settings editing form
  const [settWhatsapp, setSettWhatsapp] = useState('');
  const [settBank, setSettBank] = useState('');
  const [settCash, setSettCash] = useState('');
  const [settPassword, setSettPassword] = useState('');

  // Slip zoom state
  const [enlargedSlipUrl, setEnlargedSlipUrl] = useState<string | null>(null);

  // Sync settings & pricing values when tab or token changes
  useEffect(() => {
    if (adminToken && isOpen) {
      setSettWhatsapp(settings.whatsappNumber || '');
      setSettBank(settings.paymentBank || '');
      setSettCash(settings.paymentCash || '');
      setSettPassword('');

      setDiamondPrices(diamonds.map((d) => d.price));
      fetchOrders();
    }
  }, [adminToken, isOpen, settings, diamonds]);

  if (!isOpen) return null;

  const fetchOrders = async () => {
    if (!adminToken) return;
    setIsLoadingOrders(true);
    try {
      const res = await fetch(`/api/admin/orders?token=${adminToken}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingOrders(false);
    }
  };

  const handleAdminLogin = async () => {
    setLoginError(false);
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: "rowdydiamondstore@gmail.com", password: passwordInput })
      });

      if (res.ok) {
        const data = await res.json();
        setAdminToken(data.token);
        localStorage.setItem('rowdy_admin_token', data.token);
      } else {
        setLoginError(true);
      }
    } catch (err) {
      alert("Terminal authentication offline.");
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/admin/order/update-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: adminToken, id, status })
      });
      if (res.ok) {
        await refreshData();
        fetchOrders();
      }
    } catch (err) {
      alert("Error saving status.");
    }
  };

  const deleteOrder = async (id: string) => {
    if (!confirm("Are you sure you want to delete this transaction record?")) return;
    try {
      const res = await fetch('/api/admin/order/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: adminToken, id })
      });
      if (res.ok) {
        fetchOrders();
      }
    } catch (err) {
      alert("Error.");
    }
  };

  const handleSavePrices = async () => {
    const updatedDiamonds = diamonds.map((item, idx) => ({
      ...item,
      price: Number(diamondPrices[idx] || item.price)
    }));

    try {
      const res = await fetch('/api/admin/update-prices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: adminToken, diamonds: updatedDiamonds })
      });
      if (res.ok) {
        alert("Prices updated successfully!");
        await refreshData();
      }
    } catch (err) {
      alert("Failed to save.");
    }
  };

  const handleOpenAddAcc = () => {
    setEditAccId(null);
    setAccTitle('');
    setAccPrice(0);
    setAccLevel(0);
    setAccLikes('0');
    setAccLoginType('Facebook');
    setAccImage('');
    setAccEvoGuns('');
    setAccBundles('');
    setAccStatus('Available');
    setShowAccForm(true);
  };

  const handleOpenEditAcc = (acc: GameAccount) => {
    setEditAccId(acc.id);
    setAccTitle(acc.title);
    setAccPrice(acc.price);
    setAccLevel(acc.level);
    setAccLikes(acc.likes);
    setAccLoginType(acc.loginType);
    setAccImage(acc.image);
    setAccEvoGuns(acc.evoGuns.join(', '));
    setAccBundles(acc.bundles.join(', '));
    setAccStatus(acc.status);
    setShowAccForm(true);
  };

  const handleSaveAccount = async () => {
    if (!accTitle || !accPrice) {
      alert("Title and Price are required fields!");
      return;
    }

    const payload = {
      id: editAccId,
      title: accTitle,
      price: Number(accPrice),
      level: Number(accLevel),
      likes: accLikes || "0",
      loginType: accLoginType,
      image: accImage || "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop",
      evoGuns: accEvoGuns ? accEvoGuns.split(',').map((g) => g.trim()).filter((g) => g) : [],
      bundles: accBundles ? accBundles.split(',').map((b) => b.trim()).filter((b) => b) : [],
      status: accStatus
    };

    try {
      const res = await fetch('/api/admin/account/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: adminToken, account: payload })
      });
      if (res.ok) {
        alert("Account specs saved!");
        setShowAccForm(false);
        await refreshData();
      }
    } catch (err) {
      alert("Error.");
    }
  };

  const handleDeleteAccount = async (id: string) => {
    if (!confirm("Delete this listing permanently?")) return;
    try {
      const res = await fetch('/api/admin/account/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: adminToken, id })
      });
      if (res.ok) {
        await refreshData();
      }
    } catch (err) {
      alert("Error.");
    }
  };

  const handleSaveSettings = async () => {
    const payload: any = {
      token: adminToken,
      whatsappNumber: settWhatsapp,
      paymentBank: settBank,
      paymentCash: settCash,
    };
    if (settPassword) {
      payload.adminPassword = settPassword;
    }

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert("Operational parameters committed!");
        setSettPassword('');
        await refreshData();
      }
    } catch (err) {
      alert("Failed.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50">
      
      {/* 1. LOGIN SCREEN */}
      {!adminToken ? (
        <div className="w-full max-w-sm liquid-glass-premium rounded-3xl overflow-hidden shadow-2xl animate-fade-in liquid-glow-amber">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02] backdrop-blur-md">
            <h4 className="text-xs font-bold font-gaming text-white uppercase tracking-wider flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Seller Portal Login</span>
            </h4>
            <button onClick={onClose} className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-400 block font-details tracking-wide uppercase">Admin Gmail</label>
              <input
                type="text"
                value="rowdydiamondstore@gmail.com"
                className="w-full p-2.5 liquid-glass-input rounded-lg font-mono"
                readOnly
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-400 block font-details tracking-wide uppercase">Secret Code Key</label>
              <input
                type="password"
                placeholder="Enter password (default: rowdy123)"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()}
                className="w-full p-2.5 liquid-glass-input rounded-lg text-white"
              />
            </div>

            {loginError && (
              <p className="p-2.5 bg-rose-950/40 border border-rose-500/20 text-rose-400 font-semibold rounded text-center animate-shake">
                Invalid secret password! Try again.
              </p>
            )}

            <button
              onClick={handleAdminLogin}
              className="w-full py-3 liquid-glass-button-amber text-xs font-gaming tracking-widest uppercase rounded-xl flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Authenticate Portal</span>
            </button>
          </div>
        </div>
      ) : (
        
        // 2. DASHBOARD VIEW
        <div className="w-full max-w-5xl liquid-glass-premium rounded-3xl overflow-hidden flex flex-col max-h-[90vh] liquid-glow-amber animate-fade-in">
          
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex flex-col md:flex-row justify-between md:items-center gap-3 bg-white/[0.02] backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 text-black flex items-center justify-center">
                <LayoutDashboard className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold font-gaming text-white uppercase tracking-widest">
                  Rowdy Store Control Room
                </h4>
                <p className="text-[9px] text-slate-500 font-mono">Rowdy Store Operations Terminal</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono">
                Admin: rowdydiamondstore
              </span>
              <button
                onClick={() => {
                  setAdminToken(null);
                  localStorage.removeItem('rowdy_admin_token');
                }}
                className="px-3 py-1 bg-red-950/20 border border-red-500/10 hover:bg-red-500 text-red-400 hover:text-black text-[10px] font-bold uppercase rounded-lg transition-all"
              >
                Logout
              </button>
              <button onClick={onClose} className="text-slate-500 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Grid Layout Body */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden min-h-[400px]">
            
            {/* Sidebar navigation */}
            <div className="w-full md:w-52 border-b md:border-b-0 md:border-r border-white/10 bg-white/[0.01] backdrop-blur-md flex md:flex-col p-2 gap-1.5 shrink-0 overflow-x-auto md:overflow-x-visible">
              <button
                onClick={() => setActivePage('orders')}
                className={`flex-1 md:flex-none py-2.5 px-4 text-xs font-gaming font-bold tracking-wider uppercase rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'orders' ? 'active-glass-tab-amber shadow-md shadow-amber-500/10' : 'liquid-glass text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <ShoppingCart className="w-4 h-4" /> Placed Orders
              </button>
              <button
                onClick={() => setActivePage('diamonds')}
                className={`flex-1 md:flex-none py-2.5 px-4 text-xs font-gaming font-bold tracking-wider uppercase rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'diamonds' ? 'active-glass-tab-amber shadow-md shadow-amber-500/10' : 'liquid-glass text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Gem className="w-4 h-4" /> Diamond Prices
              </button>
              <button
                onClick={() => setActivePage('accounts')}
                className={`flex-1 md:flex-none py-2.5 px-4 text-xs font-gaming font-bold tracking-wider uppercase rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'accounts' ? 'active-glass-tab-amber shadow-md shadow-amber-500/10' : 'liquid-glass text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <ShoppingBag className="w-4 h-4" /> acStore Accounts
              </button>
              <button
                onClick={() => setActivePage('settings')}
                className={`flex-1 md:flex-none py-2.5 px-4 text-xs font-gaming font-bold tracking-wider uppercase rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'settings' ? 'active-glass-tab-amber shadow-md shadow-amber-500/10' : 'liquid-glass text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Settings className="w-4 h-4" /> Store Settings
              </button>
            </div>

            {/* Tab Working panels */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 text-xs bg-transparent">
              
              {/* TAB 1: PLACED ORDERS PANEL */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <h5 className="text-xs font-bold font-gaming text-white uppercase tracking-wider">
                      Pending Transaction Requests
                    </h5>
                    <button
                      onClick={fetchOrders}
                      disabled={isLoadingOrders}
                      className="py-1.5 px-3 liquid-glass-button text-cyan-400 text-[10px] transition-all flex items-center gap-1 font-semibold"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingOrders ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto border border-white/10 rounded-2xl liquid-glass shadow-lg">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-white/[0.02] border-b border-white/10 text-[9px] text-slate-400 uppercase tracking-widest font-mono">
                          <th className="py-3 px-4">Order details</th>
                          <th className="py-3 px-4">Player ID / Login</th>
                          <th className="py-3 px-4">Customer WhatsApp</th>
                          <th className="py-3 px-4">Payment receipt</th>
                          <th className="py-3 px-4 text-center">Status</th>
                          <th className="py-3 px-4 text-right">Delete</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-300 font-semibold">
                        {orders.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="text-center py-8 text-slate-500 italic">
                              No buy orders found in database.
                            </td>
                          </tr>
                        ) : (
                          [...orders].reverse().map((o) => (
                            <tr key={o.id} className="hover:bg-white/[0.02] transition-colors">
                              <td className="py-4 px-4 space-y-0.5">
                                <span className="text-[9px] text-amber-500 font-bold font-mono block">{o.id}</span>
                                <p className="font-extrabold text-white text-xs">{o.productName}</p>
                                <div className="text-[10px] text-cyan-400 font-mono">LKR {o.price.toLocaleString()}</div>
                              </td>
                              <td className="py-4 px-4 font-mono">
                                {o.playerUID ? (
                                  <span className="font-bold text-amber-400 select-all">{o.playerUID}</span>
                                ) : o.gameLoginInfo ? (
                                  <div className="text-left space-y-0.5 text-[9px] p-2 liquid-glass rounded-lg max-w-[150px]">
                                    <p><span className="text-slate-500">Method:</span> <span className="text-slate-200">{o.gameLoginInfo.method}</span></p>
                                    <p><span className="text-slate-500">User:</span> <span className="text-emerald-400 select-all">{o.gameLoginInfo.user}</span></p>
                                    <p><span className="text-slate-500">Pass:</span> <span className="text-amber-500 select-all">{o.gameLoginInfo.pass}</span></p>
                                    {o.gameLoginInfo.backup && <p><span className="text-slate-500">2FA:</span> <span className="text-cyan-400 select-all">{o.gameLoginInfo.backup}</span></p>}
                                  </div>
                                ) : (
                                  <span className="text-slate-600">N/A</span>
                                )}
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-1 font-mono">
                                  <span className="select-all">{o.customerWhatsapp}</span>
                                  <a
                                    href={`https://wa.me/${o.customerWhatsapp.replace('+', '')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-1 bg-emerald-950/40 text-emerald-400 rounded hover:bg-emerald-500 hover:text-black transition-all"
                                  >
                                    <MessageCircle className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              </td>
                              <td className="py-4 px-4 space-y-1">
                                <p className="font-black text-emerald-400 font-mono text-[10px]">PAID: LKR {o.amountPaid.toLocaleString()}</p>
                                {o.slipBase64 && (
                                  <button
                                    onClick={() => setEnlargedSlipUrl(o.slipBase64)}
                                    className="px-2 py-0.5 border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500 hover:text-black text-[9px] font-bold text-cyan-400 rounded flex items-center gap-1 transition-all cursor-pointer"
                                  >
                                    <Eye className="w-3 h-3" /> View Slip
                                  </button>
                                )}
                              </td>
                              <td className="py-4 px-4 text-center">
                                <select
                                  value={o.status}
                                  onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                                  className="liquid-glass-input text-[10px] p-1.5 rounded font-bold"
                                >
                                  <option value="Pending" className="bg-[#0b0f19]">Pending</option>
                                  <option value="Processing" className="bg-[#0b0f19]">Processing</option>
                                  <option value="Completed" className="bg-[#0b0f19]">Completed</option>
                                  <option value="Cancelled" className="bg-[#0b0f19]">Cancelled</option>
                                </select>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <button
                                  onClick={() => deleteOrder(o.id)}
                                  className="p-1.5 bg-red-950/20 border border-red-500/10 text-red-500 hover:bg-red-500 hover:text-black rounded-lg transition-all cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 2: EDIT STORE PRICES */}
              {activeTab === 'diamonds' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="pb-2 border-b border-white/5 flex justify-between items-center">
                    <h5 className="text-xs font-bold font-gaming text-white uppercase tracking-wider">
                      Adjust Diamond Packages & Memberships
                    </h5>
                    <button
                      onClick={handleSavePrices}
                      className="px-4 py-2 liquid-glass-button-amber text-[10px] font-gaming tracking-wider uppercase rounded-xl flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5 text-amber-400" /> Save Pricing Specs 💾
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {diamonds.map((d, index) => (
                      <div key={d.id} className="p-4 liquid-glass rounded-2xl flex flex-col justify-between space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[8px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-mono">
                              {d.type} | {d.category}
                            </span>
                            <h6 className="font-extrabold text-white text-xs mt-1 truncate max-w-[200px]">{d.name}</h6>
                          </div>
                          <span className="font-mono text-slate-500 text-[10px]">{d.id}</span>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Set Price (LKR)</label>
                          <input
                            type="number"
                            value={diamondPrices[index] || ''}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              const copy = [...diamondPrices];
                              copy[index] = val;
                              setDiamondPrices(copy);
                            }}
                            className="w-full p-2.5 liquid-glass-input rounded-lg font-mono font-bold text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: ACSTORE MANAGER */}
              {activeTab === 'accounts' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="pb-2 border-b border-white/5 flex flex-col md:flex-row justify-between md:items-center gap-3">
                    <h5 className="text-xs font-bold font-gaming text-white uppercase tracking-wider">
                      acStore Accounts Listings Manager
                    </h5>
                    <button
                      onClick={handleOpenAddAcc}
                      className="px-4 py-2 liquid-glass-button text-emerald-400 rounded-xl text-[10px] font-semibold tracking-wider flex items-center gap-1 cursor-pointer border-emerald-500/30 hover:border-emerald-500/50"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Account Listing
                    </button>
                  </div>

                  {/* Add form panel drawer */}
                  {showAccForm && (
                    <div className="p-5 liquid-glass-premium rounded-3xl space-y-4 animate-fade-in border-white/15 shadow-xl">
                      <h6 className="font-bold text-white uppercase font-gaming tracking-wide text-xs">
                        {editAccId ? "Edit Game Account details" : "Register New Account Listing"}
                      </h6>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Listing Title</label>
                          <input
                            type="text"
                            value={accTitle}
                            onChange={(e) => setAccTitle(e.target.value)}
                            placeholder="e.g. Cobra Max Account"
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Price (LKR)</label>
                          <input
                            type="number"
                            value={accPrice || ''}
                            onChange={(e) => setAccPrice(Number(e.target.value))}
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Game Level</label>
                          <input
                            type="number"
                            value={accLevel || ''}
                            onChange={(e) => setAccLevel(Number(e.target.value))}
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Likes Count</label>
                          <input
                            type="text"
                            value={accLikes}
                            onChange={(e) => setAccLikes(e.target.value)}
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Login link Type</label>
                          <select
                            value={accLoginType}
                            onChange={(e) => setAccLoginType(e.target.value)}
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white font-semibold"
                          >
                            <option value="Facebook" className="bg-[#0b0f19]">Facebook</option>
                            <option value="Google" className="bg-[#0b0f19]">Google / Gmail</option>
                            <option value="VK" className="bg-[#0b0f19]">VK</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Thumbnail Image URL</label>
                          <input
                            type="text"
                            value={accImage}
                            onChange={(e) => setAccImage(e.target.value)}
                            placeholder="Paste image link"
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Evo Guns (separated by commas)</label>
                          <input
                            type="text"
                            value={accEvoGuns}
                            onChange={(e) => setAccEvoGuns(e.target.value)}
                            placeholder="e.g. Cobra MP40 (Max), Blue Draco AK"
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Outfits & Bundles (comma separated)</label>
                          <input
                            type="text"
                            value={accBundles}
                            onChange={(e) => setAccBundles(e.target.value)}
                            placeholder="e.g. Sakura Bundle, Criminal Red"
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        <div className="space-y-1">
                          <label className="text-slate-400 block uppercase font-bold text-[9px]">Inventory Status</label>
                          <select
                            value={accStatus}
                            onChange={(e) => setAccStatus(e.target.value)}
                            className="w-full p-2.5 liquid-glass-input rounded-lg text-white font-semibold"
                          >
                            <option value="Available" className="bg-[#0b0f19]">Available</option>
                            <option value="Sold" className="bg-[#0b0f19]">Sold</option>
                          </select>
                        </div>
                        <div className="flex gap-2 pt-5">
                          <button
                            onClick={handleSaveAccount}
                            className="flex-1 py-2.5 liquid-glass-button-cyan text-black font-gaming text-[10px] tracking-wider uppercase rounded-lg transition-all cursor-pointer"
                          >
                            Save specs 💾
                          </button>
                          <button
                            onClick={() => setShowAccForm(false)}
                            className="px-4 py-2.5 liquid-glass-button text-slate-300 text-[10px] font-semibold rounded-lg cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Listings grids */}
                  <div className="space-y-3">
                    <h6 className="font-bold text-slate-400 uppercase font-gaming tracking-wide text-[9px]">Active Listings</h6>
                    <div className="grid grid-cols-1 gap-3">
                      {accounts.map((acc) => (
                        <div key={acc.id} className="p-3 liquid-glass rounded-xl flex items-center justify-between gap-3 shadow-md hover:border-white/20 transition-all">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <img src={acc.image} alt={acc.title} className="w-10 h-10 object-cover rounded-lg border border-white/10 shrink-0" />
                            <div className="text-left overflow-hidden">
                              <p className="font-bold text-white truncate max-w-[200px]">{acc.title}</p>
                              <p className="text-[9px] text-slate-400 font-mono">
                                Lvl {acc.level} | {acc.loginType} | <span className="text-amber-400 font-bold">LKR {acc.price.toLocaleString()}</span> | <span className={acc.status === 'Available' ? 'text-emerald-400' : 'text-rose-400'}>{acc.status}</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => handleOpenEditAcc(acc)}
                              className="p-2 border border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500 text-cyan-400 hover:text-black rounded-lg transition-all cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteAccount(acc.id)}
                              className="p-2 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500 text-rose-400 hover:text-black rounded-lg transition-all cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: SYSTEM OPERATIONAL CONFIGS */}
              {activeTab === 'settings' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="pb-2 border-b border-white/5">
                    <h5 className="text-xs font-bold font-gaming text-white uppercase tracking-wider">
                      Shop Configuration Variables
                    </h5>
                  </div>

                  <div className="p-5 liquid-glass-premium border border-white/15 rounded-3xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-slate-400 block uppercase font-bold text-[9px]">WhatsApp Delivery Contact</label>
                        <input
                          type="text"
                          value={settWhatsapp}
                          onChange={(e) => setSettWhatsapp(e.target.value)}
                          placeholder="e.g. +94718344050"
                          className="w-full p-2.5 liquid-glass-input rounded-lg text-white font-mono"
                        />
                        <span className="text-[9px] text-slate-500">Include country code prefix (e.g. +94718344050).</span>
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 block uppercase font-bold text-[9px]">Bank Details Display Text</label>
                        <textarea
                          value={settBank}
                          onChange={(e) => setSettBank(e.target.value)}
                          rows={4}
                          className="w-full p-2.5 liquid-glass-input rounded-lg text-white leading-relaxed text-[10px]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-400 block uppercase font-bold text-[9px]">mCash / eZcash Details Display Text</label>
                        <input
                          type="text"
                          value={settCash}
                          onChange={(e) => setSettCash(e.target.value)}
                          className="w-full p-2.5 liquid-glass-input rounded-lg text-white text-[10px]"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 border-t md:border-t-0 md:border-l border-white/10 md:pl-6">
                      <div className="space-y-1">
                        <label className="text-slate-400 block uppercase font-bold text-[9px]">Change Admin Password</label>
                        <input
                          type="password"
                          placeholder="Type new administrative key"
                          value={settPassword}
                          onChange={(e) => setSettPassword(e.target.value)}
                          className="w-full p-2.5 liquid-glass-input rounded-lg text-white"
                        />
                        <span className="text-[9px] text-slate-500">Default key is: rowdy123.</span>
                      </div>
                      <div className="pt-4">
                        <button
                          onClick={handleSaveSettings}
                          className="w-full py-3 liquid-glass-button-amber text-xs font-gaming tracking-widest uppercase rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Save className="w-4 h-4 text-amber-400" />
                          <span>Commit Store Settings</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

      {/* Enlarged slip popup */}
      {enlargedSlipUrl && (
        <div
          onClick={() => setEnlargedSlipUrl(null)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <div className="relative max-w-2xl max-h-[90vh] flex flex-col items-center justify-center">
            <img src={enlargedSlipUrl} alt="enlarged receipt slip" className="max-w-full max-h-[80vh] rounded-2xl object-contain shadow-2xl border border-white/20 liquid-glow-cyan" />
            <p className="text-slate-400 text-xs mt-4 font-semibold tracking-wide">Click anywhere to close receipt viewer</p>
          </div>
        </div>
      )}

    </div>
  );
};
