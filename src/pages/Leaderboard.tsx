import { useState, useMemo } from 'react';
import { Search, Info, Copy, Check, Trophy } from 'lucide-react';
import { GAMEMODES, GAMEMODE_ICONS, TITLE_ICONS } from '../data/mockData';
import TierBadge from '../components/TierBadge';
import { Gamemode } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import InfoModal from '../components/InfoModal';
import PlayerModal from '../components/PlayerModal';
import { usePlayers } from '../hooks/usePlayers';

export default function Leaderboard() {
  const { players, settings } = usePlayers();
  const [search, setSearch] = useState('');
  const [activeGamemode, setActiveGamemode] = useState<Gamemode | 'Overall'>('Overall');
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Sorting logic based on the user's specific request: HT1, LT1, HT2, LT2...
  const tierOrder = useMemo(() => [
    'HT1', 'LT1', 'HT2', 'LT2', 'HT3', 'LT3', 'HT4', 'LT4', 'HT5', 'LT5'
  ], []);

  const filteredPlayers = useMemo(() => {
    return [...players].filter(player => {
      const matchesSearch = player.name.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
    }).sort((a, b) => {
      if (activeGamemode !== 'Overall') {
        const tierA = a.tiers[activeGamemode] || '-';
        const tierB = b.tiers[activeGamemode] || '-';
        if (tierA === '-') return 1;
        if (tierB === '-') return -1;
        return tierOrder.indexOf(tierA) - tierOrder.indexOf(tierB);
      }
      return a.rank - b.rank;
    });
  }, [players, search, activeGamemode, tierOrder]);

  const copyIp = () => {
    navigator.clipboard.writeText(settings.serverIp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-8 space-y-8">
      {/* 1. Gamemode Navigation Tabs - Topmost */}
      <div className="flex justify-center w-full">
        <div className="flex items-center gap-1 p-1 bg-slate-950/40 rounded-t-2xl border-x border-t border-white/5 w-full justify-center">
          <button
            onClick={() => setActiveGamemode('Overall')}
            className={cn(
              "flex flex-col items-center gap-1.5 px-6 py-3 rounded-xl transition-all relative group min-w-[100px]",
              activeGamemode === 'Overall' ? "text-white" : "text-gray-500 hover:text-gray-400"
            )}
          >
            {activeGamemode === 'Overall' && (
              <motion.div layoutId="activeTabUnderline" className="absolute bottom-[-5px] left-0 right-0 h-1 bg-brand-purple rounded-full z-20" />
            )}
            <Trophy className={cn("w-5 h-5 relative z-10", activeGamemode === 'Overall' ? "text-yellow-500" : "text-gray-600")} />
            <span className="text-[11px] font-black uppercase tracking-widest relative z-10">Overall</span>
          </button>

          {GAMEMODES.map((mode) => (
            <button
              key={mode}
              onClick={() => setActiveGamemode(mode)}
              className={cn(
                "flex flex-col items-center gap-1.5 px-6 py-3 rounded-xl transition-all relative group min-w-[100px]",
                activeGamemode === mode ? "text-white" : "text-gray-500 hover:text-gray-400"
              )}
            >
              {activeGamemode === mode && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-[-5px] left-0 right-0 h-1 bg-brand-purple rounded-full z-20" />
              )}
              <img src={GAMEMODE_ICONS[mode]} className={cn("w-5 h-5 relative z-10", activeGamemode === mode ? "" : "grayscale opacity-50")} alt={mode} />
              <span className="text-[11px] font-black uppercase tracking-widest relative z-10">{mode === 'NethPot' ? 'NethOP' : mode}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Controls Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2 relative">
        <div className="flex flex-col gap-4 w-full lg:w-auto">
          <div className="flex flex-wrap items-center gap-4">
             <h1 className="text-4xl font-black tracking-tighter text-white italic uppercase leading-none">
               GLOBAL <span className="text-brand-purple">RANKINGS</span>
             </h1>
             <div className="flex gap-2">
                {settings.crackedSupport && (
                  <div className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] font-black text-emerald-400 uppercase tracking-widest italic">
                    CRACKED SUPPORTED
                  </div>
                )}
                {settings.regionFocus && (
                  <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded text-[8px] font-black text-blue-400 uppercase tracking-widest italic">
                    {settings.regionFocus}
                  </div>
                )}
             </div>
          </div>
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="SEARCH PLAYER IDENTITY..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 focus:outline-none focus:ring-1 focus:ring-brand-purple text-[10px] font-black uppercase tracking-widest text-white italic shadow-2xl"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3 pb-1">
          <button 
            onClick={() => setIsInfoModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-all italic h-[52px] group"
          >
            <Info className="w-4 h-4 text-brand-purple group-hover:scale-125 transition-transform" /> 
            <span>Information</span>
          </button>

          <div className="flex items-center gap-4 bg-slate-900 border border-white/5 rounded-xl p-1.5 pl-5 h-[52px] shadow-2xl backdrop-blur-3xl">
             <div className="flex items-center gap-4 border-r border-white/10 pr-4">
                <div className="w-8 h-8 rounded-lg bg-slate-950 flex items-center justify-center p-1 border border-white/5">
                   <img src={settings.serverIpLogo} className="w-full h-full opacity-90 object-contain" alt="" />
                </div>
                <div className="flex flex-col">
                   <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest leading-none mb-1">Combat Arena IP</span>
                   <span className="text-sm font-black text-white italic leading-none select-all">{settings.serverIp}</span>
                </div>
             </div>
             <button onClick={copyIp} className="p-2.5 bg-brand-purple/10 hover:bg-brand-purple/20 text-brand-purple rounded-lg transition-all border border-brand-purple/20">
               {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
             </button>
          </div>
          
          <a href="https://discord.gg" target="_blank" rel="noreferrer" className="p-3.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-xl transition-all border border-indigo-500/20">
             <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>
          </a>
        </div>
      </div>

      {/* 3. Leaderboard Container */}
      <div className="glass rounded-[2rem] shadow-2xl border-white/5 pb-8 overflow-hidden">
        <div className="overflow-x-auto lg:overflow-x-visible scrollbar-hide">
          <div className="min-w-[1100px] lg:min-w-0 lg:w-full">
            <div className="grid grid-cols-[160px_1fr_100px_450px] gap-8 px-12 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-gray-700 border-b border-white/5 bg-slate-950/40">
              <span className="pl-6">#</span>
              <span>PLAYER IDENTITY</span>
              <span className="text-center">REGION</span>
              <span className="text-center">TIERS</span>
            </div>

            <div className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredPlayers.map((player) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={player.id}
                    onClick={() => setSelectedPlayer(player)}
                    className="group grid grid-cols-[160px_1fr_100px_450px] gap-8 px-0 py-1.5 md:py-2 items-center hover:bg-white/[0.04] transition-all cursor-pointer relative"
                  >
                    {/* Left Section: Rank + Render Overlap */}
                    <div className="relative h-24 flex items-center">
                      <div className={cn(
                        "absolute inset-0 skew-x-[-15deg] origin-left border-r-4 transition-all duration-300 w-[140px]",
                        player.rank === 1 ? "bg-yellow-500 border-yellow-400 group-hover:bg-yellow-400 shadow-[20px_0_40px_rgba(234,179,8,0.2)]" : 
                        player.rank === 2 ? "bg-slate-400 border-slate-300 group-hover:bg-slate-300 shadow-[20px_0_40px_rgba(148,163,184,0.2)]" :
                        player.rank === 3 ? "bg-amber-800 border-amber-700 group-hover:bg-amber-700 shadow-[20px_0_40px_rgba(146,64,14,0.2)]" :
                        "bg-[#0f172a] border-white/5"
                      )} />
                      
                      <div className="relative flex items-center gap-4 pl-6 z-10 w-full">
                        <span className={cn(
                          "text-5xl font-black italic tracking-tighter leading-none mix-blend-soft-light",
                          player.rank <= 3 ? "text-white" : "text-white/20"
                        )}>
                          {player.rank}.
                        </span>
                        
                        {/* Body Render overlapping slant */}
                        <div className="w-16 h-20 relative transform group-hover:scale-115 group-hover:-translate-y-1 transition-all duration-500 drop-shadow-[5px_10px_10px_rgba(0,0,0,0.6)]">
                          <img 
                            src={player.modelLink || `https://mc-heads.net/body/${player.name}/128`} 
                            className="w-full h-full object-contain" 
                            alt="" 
                          />
                        </div>
                      </div>
                    </div>

                    {/* Player Identity */}
                    <div className="flex flex-col gap-1 pr-4 pl-4 min-w-[200px]">
                      <span className="text-3xl font-black text-white group-hover:text-brand-purple transition-all leading-none italic tracking-tighter">{player.name}</span>
                      <div className="flex items-center gap-2">
                         <div className="flex items-center gap-2 px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/20 rounded">
                           <img src={TITLE_ICONS[player.title]} className="w-3 h-3" alt="" />
                           <span className={cn(
                             player.title.includes('Grandmaster') ? "text-yellow-400" :
                             player.title.includes('Master') ? "text-yellow-500" :
                             player.title.includes('Ace') ? "text-red-500" :
                             "text-purple-400",
                             "text-[9px] font-black uppercase tracking-widest italic"
                           )}>
                              {player.title}
                           </span>
                         </div>
                         <span className="text-[10px] text-gray-600 italic font-bold tracking-tight">({player.points} PTS)</span>
                      </div>
                    </div>

                    {/* Region Block Badge */}
                    <div className="flex justify-center">
                      <div className={cn(
                        "px-3 py-1.5 rounded-lg text-[11px] font-black tracking-widest uppercase italic min-w-[48px] text-center",
                        player.region === 'NA' ? "bg-red-500/80 text-white" : 
                        player.region === 'EU' ? "bg-green-600/80 text-white" : 
                        "bg-slate-800 text-gray-400 shadow-inner"
                      )}>
                        {player.region}
                      </div>
                    </div>

                    {/* Tiers Grid with Circular Containers */}
                    <div className="flex items-center justify-end md:justify-center gap-1 px-4 overflow-hidden">
                      {GAMEMODES.map((mode) => (
                        <div key={mode} className="flex flex-col items-center gap-1 group/tier w-[48px] shrink-0">
                          <div className={cn(
                            "w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all shadow-xl backdrop-blur-md",
                            player.tiers[mode] && player.tiers[mode] !== '-' ? "bg-slate-900 border-white/20" : "bg-black/40 border-white/5 opacity-40 shadow-inner"
                          )}>
                             <img src={GAMEMODE_ICONS[mode]} className="w-4 h-4 grayscale group-hover/tier:grayscale-0 group-hover/tier:scale-110 transition-all opacity-70 group-hover/tier:opacity-100" alt={mode} />
                          </div>
                          <TierBadge tier={player.tiers[mode] || '-'} className="scale-[0.8] origin-top" />
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <InfoModal isOpen={isInfoModalOpen} onClose={() => setIsInfoModalOpen(false)} />
      <PlayerModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />
    </div>
  );
}
