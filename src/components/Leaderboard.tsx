import React from 'react';
import { Leaderboard, SINHALA_TRANSLATIONS } from '../data';
import { Crown, ShieldCheck } from 'lucide-react';

interface LeaderboardProps {
  leaderboardData: Leaderboard;
  category: 'diamonds' | 'accounts';
  setCategory: (cat: 'diamonds' | 'accounts') => void;
  language: 'en' | 'si';
}

export const LeaderboardComponent: React.FC<LeaderboardProps> = ({
  leaderboardData,
  category,
  setCategory,
  language,
}) => {
  const isSi = language === 'si';
  const t = (text: string) => (isSi ? SINHALA_TRANSLATIONS[text] || text : text);

  const list = category === 'diamonds' ? leaderboardData.diamonds : leaderboardData.accounts;

  return (
    <section className="space-y-6 pt-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/5 pb-3">
        <div>
          <p className="text-[10px] text-amber-400 uppercase font-black tracking-widest flex items-center gap-1">
            <Crown className="w-3.5 h-3.5 animate-bounce" />
            <span>{t("ROWDY ELITE RANKINGS")}</span>
          </p>
          <h3 className="text-xl font-bold font-gaming text-white uppercase tracking-wide">
            {t("Top 10 Buyers Leaderboard")}
          </h3>
        </div>

        <div className="flex p-0.5 bg-black/40 border border-white/10 rounded-xl max-w-xs w-full sm:w-auto self-start">
          <button
            onClick={() => setCategory('diamonds')}
            className={`flex-1 sm:flex-none py-1.5 px-4 text-[10px] font-gaming font-bold tracking-wider uppercase rounded-lg transition-all ${
              category === 'diamonds' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/10' : 'text-slate-400 hover:text-white'
            }`}
          >
            💎 Diamond Elites
          </button>
          <button
            onClick={() => setCategory('accounts')}
            className={`flex-1 sm:flex-none py-1.5 px-4 text-[10px] font-gaming font-bold tracking-wider uppercase rounded-lg transition-all ${
              category === 'accounts' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/10' : 'text-slate-400 hover:text-white'
            }`}
          >
            🔥 Account Kings
          </button>
        </div>
      </div>

      <div className="p-5 rounded-3xl liquid-glass border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[9px] uppercase tracking-widest font-black text-slate-500 font-mono">
                <th className="pb-3 pl-2 w-16">Rank</th>
                <th className="pb-3">Player Name</th>
                <th className="pb-3">Guild Title</th>
                <th className="pb-3 text-right pr-2">
                  {category === 'diamonds' ? "Diamonds Purchased" : "Total LKR Purchased"}
                </th>
              </tr>
            </thead>
            <tbody className="text-xs text-slate-300 font-semibold divide-y divide-white/5">
              {!list || list.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500 italic">
                    No rankings available yet.
                  </td>
                </tr>
              ) : (
                list.map((player, idx) => {
                  const rank = idx + 1;
                  let rankBadge = '';
                  let rowClass = 'hover:bg-cyan-500/10 hover:backdrop-blur-xs transition-all duration-150';

                  if (rank === 1) {
                    rankBadge = '🥇';
                    rowClass += ' bg-amber-500/10 border-l-2 border-amber-400 backdrop-blur-xs';
                  } else if (rank === 2) {
                    rankBadge = '🥈';
                  } else if (rank === 3) {
                    rankBadge = '🥉';
                  } else {
                    rankBadge = rank.toString();
                  }

                  let guildBadgeColor = 'bg-slate-800 text-slate-300';
                  if (player.badge === 'Grandmaster' || player.badge === 'Titan Lord') {
                    guildBadgeColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
                  } else if (player.badge === 'Overlord' || player.badge === 'Warlord') {
                    guildBadgeColor = 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
                  } else if (player.badge === 'Heroic' || player.badge === 'Elite Champion') {
                    guildBadgeColor = 'bg-red-500/10 text-red-400 border border-red-500/20';
                  } else if (player.badge === 'Master' || player.badge === 'Master Buyer') {
                    guildBadgeColor = 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
                  }

                  return (
                    <tr key={idx} className={rowClass}>
                      <td className="py-3.5 pl-2 font-mono font-black text-xs text-white">
                        {rankBadge}
                      </td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-gaming font-extrabold text-white uppercase tracking-wide truncate max-w-[150px]">
                            {player.name}
                          </span>
                          {rank <= 3 && <span className="text-[8px] animate-pulse text-amber-400">🔥</span>}
                        </div>
                      </td>
                      <td className="py-3.5">
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-black tracking-widest uppercase font-mono ${guildBadgeColor}`}>
                          {player.badge}
                        </span>
                      </td>
                      <td className="py-3.5 text-right pr-2 font-mono font-bold text-cyan-400">
                        {category === 'diamonds'
                          ? `${player.value.toLocaleString()} 💎`
                          : `LKR ${player.value.toLocaleString()}`}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 gap-2 font-details">
          <p className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-cyan-500" />
            <span>Rankings update automatically based on completed store orders.</span>
          </p>
          <p className="text-amber-400 font-bold">
            {t("⚡ Buy more to claim your spot in the TOP 10!")}
          </p>
        </div>
      </div>
    </section>
  );
};
