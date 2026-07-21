import React, { useState, useEffect } from 'react';
import {
  X,
  ShoppingCart,
  Gem,
  Calendar,
  Landmark,
  Wallet,
  Copy,
  UploadCloud,
  Calculator,
  CreditCard,
  Zap,
} from 'lucide-react';
import { DEFAULT_BANK_INFO, DEFAULT_CASH_INFO } from '../data';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  productType: string;
  productItem: any;
  settings: any;
  loggedCustomer: any;
  onSuccess: (order: any) => void;
  language: 'en' | 'si';
}

export const CheckoutModalComponent: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  productType,
  productItem,
  settings,
  loggedCustomer,
  onSuccess,
  language,
}) => {
  const isSi = language === 'si';
  const t = (en: string, si: string) => (isSi ? si : en);

  // Form states
  const [playerUID, setPlayerUID] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [loginMethod, setLoginMethod] = useState('Facebook');
  const [nickname, setNickname] = useState('');
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [backupCodes, setBackupCodes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Bank' | 'Cash'>('Bank');
  const [paymentPlan, setPaymentPlan] = useState<'Full' | 'Installment'>('Full');
  
  // Installments Calculator States
  const [downpayment, setDownpayment] = useState(0);
  const [durationMonths, setDurationMonths] = useState(3);
  
  const [amountPaid, setAmountPaid] = useState<string>('');
  const [uploadedSlipBase64, setUploadedSlipBase64] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Sync whatsapp and pricing defaults on open
  useEffect(() => {
    if (isOpen && productItem) {
      if (loggedCustomer) {
        setWhatsapp(loggedCustomer.whatsapp || '');
      } else {
        setWhatsapp('');
      }
      
      setPlayerUID('');
      setNickname('');
      setLoginUser('');
      setLoginPass('');
      setBackupCodes('');
      setPaymentMethod('Bank');
      setPaymentPlan('Full');
      setUploadedSlipBase64(null);
      setIsSubmitting(false);

      const defaultDownpayment = Math.ceil(productItem.price * 0.30);
      setDownpayment(defaultDownpayment);
      setDurationMonths(3);
      setAmountPaid(productItem.price.toString());
    }
  }, [isOpen, productItem, loggedCustomer]);

  // Recalculate amountPaid when paymentPlan/downpayment changes
  useEffect(() => {
    if (productItem) {
      if (paymentPlan === 'Full') {
        setAmountPaid(productItem.price.toString());
      } else {
        setAmountPaid(downpayment.toString());
      }
    }
  }, [paymentPlan, downpayment, productItem]);

  if (!isOpen || !productItem) return null;

  const price = productItem.price;
  const isAcc = productType === 'account';

  // Calculator outputs
  const minDownpayment = Math.ceil(price * 0.10);
  const remainingBalance = Math.max(0, price - (paymentPlan === 'Installment' ? downpayment : price));
  const monthlyPayment = durationMonths > 0 ? Math.round(remainingBalance / durationMonths) : 0;

  const formatLKR = (val: number) => 'LKR ' + val.toLocaleString();

  // Drag and drop slip process
  const processFile = (file: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert(t("Please upload an image file (screenshot)!", "කරුණාකර ඡායාරූපයක් (ScreenShot) ඇතුලත් කරන්න!"));
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setUploadedSlipBase64(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyPayment = () => {
    const text = paymentMethod === 'Bank' 
      ? (settings.paymentBank || DEFAULT_BANK_INFO) 
      : (settings.paymentCash || DEFAULT_CASH_INFO);
    navigator.clipboard.writeText(text);
    alert(t("Copied to clipboard!", "පිටපත් කරගන්නා ලදී!"));
  };

  const handleFormSubmit = async () => {
    if (!whatsapp.trim()) {
      alert(t("Please enter your WhatsApp Number!", "කරුණාකර ඔබගේ WhatsApp අංකය ඇතුලත් කරන්න!"));
      return;
    }

    if (productItem.type === 'uid' && !playerUID.trim() && !isAcc) {
      alert(t("Please enter Player UID!", "කරුණාකර ප්ලේයර් UID එක ඇතුලත් කරන්න!"));
      return;
    }

    if ((productItem.type === 'ingame' || isAcc) && (!loginUser.trim() || !loginPass.trim())) {
      alert(t("Login details are required for Promo or Account delivery!", "ප්‍රොමෝ හෝ ගිණුම් ලබාදීමට ලොගින් තොරතුරු අවශ්‍ය වේ!"));
      return;
    }

    const amt = Number(amountPaid);
    if (!amountPaid || isNaN(amt) || amt <= 0) {
      alert(t("Please enter valid exact LKR amount paid!", "කරුණාකර ඔබ ගෙවූ නිවැරදි රුපියල් මුදල ඇතුලත් කරන්න!"));
      return;
    }

    if (!uploadedSlipBase64) {
      alert(t("Please upload your payment slip receipt screenshot!", "කරුණාකර ගෙවීම් රිසිට්පතෙහි ඡායාරූපය ඇතුලත් කරන්න!"));
      return;
    }

    setIsSubmitting(true);

    const loginInfo = (productItem.type === 'ingame' || isAcc) ? {
      method: loginMethod,
      nick: nickname,
      user: loginUser,
      pass: loginPass,
      backup: backupCodes
    } : null;

    const payload = {
      productType,
      productId: productItem.id,
      productName: productItem.name || productItem.title,
      price: productItem.price,
      playerUID: productItem.type === 'uid' ? playerUID : '',
      gameLoginInfo: loginInfo,
      customerWhatsapp: whatsapp,
      paymentMethod,
      paymentPlan: isAcc ? paymentPlan : 'Full',
      installmentMonths: isAcc && paymentPlan === 'Installment' ? durationMonths : 0,
      amountPaid: amt,
      slipBase64: uploadedSlipBase64,
      customerUsername: loggedCustomer ? loggedCustomer.username : null
    };

    try {
      const response = await fetch('/api/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        onSuccess(result.order);
      } else {
        const err = await response.json();
        alert(err.error || t("Failed to place order. Try again.", "ඇණවුම සම්පූර්ණ කිරීමට නොහැකි විය. නැවත උත්සාහ කරන්න."));
      }
    } catch (err) {
      alert(t("Connection failure. Check your server status.", "සම්බන්ධතා දෝෂයකි. සර්වර් තත්ත්වය පරීක්ෂා කරන්න."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="relative w-full max-w-lg liquid-glass-premium rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02] backdrop-blur-md">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4 text-cyan-400" />
            <h4 className="text-xs font-bold font-gaming text-white uppercase tracking-wider">
              {t("CHECKOUT ORDER", "ඇණවුම් පියවීම")}
            </h4>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* Selected Product Banner */}
          <div className="p-3.5 liquid-glass rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-mono">{t("Product Selected", "තෝරාගත් පැකේජය")}</p>
              <p className="font-extrabold text-white text-xs font-gaming truncate max-w-[200px]">
                {productItem.name || productItem.title}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] text-slate-500 uppercase font-mono">{t("Total Price", "මුළු මුදල")}</p>
              <p className="font-black text-amber-400 text-sm font-mono">
                {formatLKR(price)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Player UID Input for UID Diamonds */}
            {productItem.type === 'uid' && !isAcc && (
              <div className="space-y-1">
                <label className="font-bold text-slate-300 uppercase tracking-wider block">{t("Player UID", "ප්ලේයර් UID එක")}</label>
                <input
                  type="text"
                  value={playerUID}
                  onChange={(e) => setPlayerUID(e.target.value)}
                  placeholder="e.g. 12345678"
                  className="w-full px-3.5 py-2.5 liquid-glass-input rounded-xl font-mono"
                />
                <span className="text-[9px] text-slate-500 block">
                  {t("Please double-check Game UID. Top-up goes directly to this account.", "කරුණාකර UID එක පරීක්ෂා කරන්න. ඩයමන්ඩ් කෙලින්ම ගිණුමට තැන්පත් වේ.")}
                </span>
              </div>
            )}

            {/* Ingame credentials or Account details */}
            {(productItem.type === 'ingame' || isAcc) && (
              <div className="space-y-3 p-4 liquid-glass rounded-xl">
                <p className="font-bold text-amber-400 uppercase tracking-wider text-[11px] font-gaming">
                  {t("In-Game Login details required", "ගිණුමේ ලොගින් තොරතුරු")}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 uppercase">{t("Login Link Method", "ලොගින් ක්‍රමය")}</label>
                    <select
                      value={loginMethod}
                      onChange={(e) => setLoginMethod(e.target.value)}
                      className="w-full p-2 liquid-glass-input rounded-lg text-white font-semibold text-[10px]"
                    >
                      <option value="Facebook" className="bg-[#0b0f19]">Facebook</option>
                      <option value="Google" className="bg-[#0b0f19]">Google / Gmail</option>
                      <option value="VK" className="bg-[#0b0f19]">VK</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 uppercase">{t("In-Game Nickname", "ගිණුමේ නම")}</label>
                    <input
                      type="text"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="e.g. RowdyBoy"
                      className="w-full p-2 liquid-glass-input rounded-lg text-[10px]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 uppercase">{t("Gmail / Login User", "දුරකථන/ජීමේල්")}</label>
                    <input
                      type="text"
                      value={loginUser}
                      onChange={(e) => setLoginUser(e.target.value)}
                      placeholder="Username / Phone"
                      className="w-full p-2 liquid-glass-input rounded-lg font-mono text-[10px]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-400 uppercase">{t("Login Password", "මුරපදය (Password)")}</label>
                    <input
                      type="password"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                      placeholder="Password"
                      className="w-full p-2 liquid-glass-input rounded-lg text-[10px]"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase">{t("Backup OTP Codes (Recommended for 2FA)", "2FA සක්‍රීය නම් උපස්ථ කේත")}</label>
                  <input
                    type="text"
                    value={backupCodes}
                    onChange={(e) => setBackupCodes(e.target.value)}
                    placeholder="e.g. 19284201, 84210924"
                    className="w-full p-2 liquid-glass-input rounded-lg font-mono text-[10px]"
                  />
                </div>
              </div>
            )}

            {/* Installment options specifically for Accounts */}
            {isAcc && (
              <div className="space-y-4 p-4 liquid-glass rounded-xl">
                <div>
                  <label className="font-bold text-slate-300 uppercase tracking-wider block text-[10px]">
                    {t("Payment Plan", "ගෙවීමේ ක්‍රමය තෝරන්න")}
                  </label>
                  <span className="text-[9px] text-slate-500 block mb-2">
                    {t("Choose full upfront payment or flexible installments.", "සම්පූර්ණ ගෙවීම් හෝ වාරික ගෙවීමේ ක්‍රමයට මිලදී ගත හැක.")}
                  </span>

                  <div className="grid grid-cols-2 gap-3">
                    <div
                      onClick={() => setPaymentPlan('Full')}
                      className={`cursor-pointer rounded-2xl p-4 border text-center flex flex-col items-center justify-center space-y-1.5 transition-all ${
                        paymentPlan === 'Full'
                          ? 'active-glass-tab'
                          : 'liquid-glass text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <CreditCard className="w-5 h-5" />
                      <div className="text-center">
                        <span className="block font-black tracking-tight text-[11px] uppercase font-gaming">
                          {t("Full Payment", "සම්පූර්ණ ගෙවීම")}
                        </span>
                        <span className="block text-[9px] text-slate-500 mt-0.5">
                          {t(`Pay ${formatLKR(price)} now`, `${formatLKR(price)}ක් දැන් ගෙවන්න`)}
                        </span>
                      </div>
                    </div>

                    <div
                      onClick={() => setPaymentPlan('Installment')}
                      className={`cursor-pointer rounded-2xl p-4 border text-center flex flex-col items-center justify-center space-y-1.5 transition-all ${
                        paymentPlan === 'Installment'
                          ? 'active-glass-tab'
                          : 'liquid-glass text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <Calendar className="w-5 h-5 animate-pulse" />
                      <div className="text-center">
                        <span className="block font-black tracking-tight text-[11px] uppercase font-gaming">
                          {t("Installments", "වාරික වශයෙන්")}
                        </span>
                        <span className="block text-[9px] text-slate-500 mt-0.5">
                          {t("Pay downpayment now", "පළමු වාරිකය දැන් ගෙවන්න")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Installments interactive readout */}
                {paymentPlan === 'Installment' && (
                  <div className="p-4 liquid-glass border-purple-500/20 rounded-2xl space-y-4 animate-fade-in liquid-glow-purple">
                    <div className="flex items-center gap-1.5 text-purple-400 font-bold pb-2 border-b border-purple-500/10">
                      <Calculator className="w-4 h-4" />
                      <span className="uppercase tracking-wider text-[10px] font-gaming">
                        {t("Installment Calculator", "වාරික ගණක යන්ත්‍රය")}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 uppercase tracking-wider font-bold block">
                        {t(`Down Payment (Min: ${formatLKR(minDownpayment)})`, `මුලික ගෙවීම (අවම: ${formatLKR(minDownpayment)})`)}
                      </label>
                      <input
                        type="number"
                        value={downpayment || ''}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setDownpayment(val);
                        }}
                        className="w-full px-3.5 py-2.5 liquid-glass-input rounded-xl font-mono text-xs font-bold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 uppercase tracking-wider font-bold block">
                        {t("Duration (Months)", "වාරික කාලය (මාස)")}
                      </label>
                      <select
                        value={durationMonths}
                        onChange={(e) => setDurationMonths(Number(e.target.value))}
                        className="w-full p-2.5 liquid-glass-input rounded-xl font-semibold text-xs text-white"
                      >
                        {[1, 2, 3, 4, 5, 6, 12].map((m) => (
                          <option key={m} value={m} className="bg-[#0b0f19]">
                            {m} {m === 1 ? t("Month", "මාසය") : t("Months", "මාස")}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="pt-3 border-t border-purple-500/10 flex justify-between items-center text-xs font-semibold gap-2">
                      <div>
                        <span className="text-[9px] text-slate-400 block uppercase tracking-wider">{t("Remaining Balance", "ඉතිරි ශේෂය")}</span>
                        <span className="text-white font-mono font-bold text-xs">{formatLKR(remainingBalance)}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-slate-400 block uppercase tracking-wider">{t("Monthly Installment", "මාසික වාරිකය")}</span>
                        <span className="text-purple-400 font-black font-mono text-xs">{formatLKR(monthlyPayment)} / month</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Customer WhatsApp */}
            <div className="space-y-1">
              <label className="font-bold text-slate-300 uppercase tracking-wider block">{t("WhatsApp Number", "ඔබගේ WhatsApp අංකය")}</label>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="e.g. 0718344050"
                className="w-full px-3.5 py-2.5 liquid-glass-input rounded-xl font-mono"
              />
            </div>

            {/* Payment Method Details */}
            <div className="space-y-2 pt-2">
              <label className="font-bold text-slate-300 uppercase tracking-wider block">{t("Payment Channel", "ගෙවීම් ක්‍රමය")}</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setPaymentMethod('Bank')}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2 transition-all font-semibold uppercase tracking-wider text-center justify-center text-[10px] font-gaming ${
                    paymentMethod === 'Bank'
                      ? 'active-glass-tab'
                      : 'liquid-glass text-slate-400 hover:border-white/20'
                  }`}
                >
                  <Landmark className="w-4 h-4" /> Bank Transfer
                </div>
                <div
                  onClick={() => setPaymentMethod('Cash')}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2 transition-all font-semibold uppercase tracking-wider text-center justify-center text-[10px] font-gaming ${
                    paymentMethod === 'Cash'
                      ? 'active-glass-tab'
                      : 'liquid-glass text-slate-400 hover:border-white/20'
                  }`}
                >
                  <Wallet className="w-4 h-4" /> mCash / EasyCash
                </div>
              </div>

              {/* Dynamic display bank panel */}
              <div className="p-4 liquid-glass rounded-xl space-y-2 relative">
                <p className="font-bold text-slate-500 uppercase tracking-widest text-[8px] font-mono">{t("Payment Account Info", "ගිණුම් විස්තර")}</p>
                <div className="whitespace-pre-line text-slate-300 leading-relaxed font-semibold text-[11px]">
                  {paymentMethod === 'Bank' ? (settings.paymentBank || DEFAULT_BANK_INFO) : (settings.paymentCash || DEFAULT_CASH_INFO)}
                </div>
                {paymentMethod === 'Cash' && (
                  <p className="text-[10px] text-rose-400 font-bold mt-2 p-1.5 bg-rose-500/10 rounded border border-rose-500/20">
                    ⚠️ {t("Note: eZcash / mCash includes +LKR 25 transfer fee! Please pay LKR 25 extra.", "සටහන: eZcash / mCash සඳහා රු. 25/- ක අමතර ගාස්තුවක් එකතු වේ.")}
                  </p>
                )}
                <button
                  onClick={handleCopyPayment}
                  className="absolute right-3 top-3 p-1.5 rounded-lg border border-white/10 bg-white/5 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-slate-400 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Input exact Amount paid */}
            <div className="space-y-1">
              <label className="font-bold text-slate-300 uppercase tracking-wider block">
                {t("Exact Amount Paid (LKR) / ගෙවූ මුදල", "ඇත්තටම ගෙවූ නිවැරදි මුදල (LKR)")}
              </label>
              <input
                type="number"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                placeholder="Enter exact amount transferred"
                className="w-full px-3.5 py-2.5 liquid-glass-input rounded-xl font-mono font-bold text-xs"
              />
            </div>

            {/* Slip Uploader Drag-and-Drop */}
            <div className="space-y-1.5">
              <label className="font-bold text-slate-300 uppercase tracking-wider block">
                {t("Upload Slip Screenshot (Receipt)", "ගෙවීම් රිසිට්පතෙහි ඡායාරූපය (Screenshot)")}
              </label>

              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  const file = e.dataTransfer.files[0];
                  processFile(file);
                }}
                onClick={() => {
                  const input = document.getElementById('slip-uploader-input');
                  if (input) input.click();
                }}
                className={`border-2 border-dashed rounded-2xl py-6 px-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all space-y-2 ${
                  dragOver ? 'border-cyan-400 bg-cyan-500/20' : 'border-white/10 hover:border-cyan-500/50 liquid-glass'
                }`}
              >
                <UploadCloud className="w-8 h-8 text-cyan-500/70" />
                <div>
                  <p className="font-bold text-slate-300">
                    {t("Drag & Drop screenshot here or ", "ඡායාරූපය මෙතනට ඇද දමන්න හෝ ")}
                    <span className="text-cyan-400 underline">{t("Browse File", "පරිගණකයෙන් තෝරන්න")}</span>
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">PNG, JPG, JPEG (Max 5MB)</p>
                </div>

                {uploadedSlipBase64 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-16 h-16 rounded-lg overflow-hidden border border-white/20 mt-2"
                  >
                    <img src={uploadedSlipBase64} alt="slip thumbnail" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setUploadedSlipBase64(null)}
                      className="absolute top-0.5 right-0.5 p-0.5 bg-red-600 rounded text-white hover:bg-red-500 animate-pulse"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
              <input
                type="file"
                id="slip-uploader-input"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) processFile(file);
                }}
              />
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-white/[0.02] backdrop-blur-md flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 liquid-glass-button text-xs font-gaming tracking-wider uppercase rounded-xl"
          >
            {t("Cancel", "අවලංගු කරන්න")}
          </button>
          <button
            onClick={handleFormSubmit}
            disabled={isSubmitting}
            className="flex-1 py-3 liquid-glass-button-cyan text-xs font-gaming tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5"
          >
            {isSubmitting ? (
              <span className="w-4 h-4 border-2 border-black border-t-transparent animate-spin rounded-full inline-block"></span>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 animate-pulse" />
                <span>{t("Submit Order", "ඕඩර් එක දාන්න")}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
