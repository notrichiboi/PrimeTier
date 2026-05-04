import { X, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Player, Gamemode } from '../types';
import { GAMEMODE_ICONS, TITLE_ICONS } from '../data/mockData';
import TierBadge from './TierBadge';
import { cn } from '../lib/utils';

interface PlayerModalProps {
  player: Player | null;
  onClose: () => void;
}

export default function PlayerModal({ player, onClose }: PlayerModalProps) {
  if (!player) return null;

  const gamemodes: Gamemode[] = ['Sword', 'Vanilla', 'UHC', 'Pot', 'NethPot', 'SMP', 'Axe', 'Mace'];

  return (
    <AnimatePresence>
      {player && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl glass bg-slate-950/90 rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row"
          >
            {/* Left Side: Avatar/Skin/Model */}
            <div className="w-full md:w-5/12 bg-slate-900/50 p-8 flex flex-col items-center justify-center border-r border-white/5 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                 <img src={player.skinLink || `https://mc-heads.net/skin/${player.name}`} className="w-full h-full object-cover blur-3xl scale-110" alt="" />
               </div>

               <div className="relative z-10 flex flex-col items-center">
                  <div className="w-48 h-48 md:w-64 md:h-64 mb-6 group">
                     <img 
                       src={player.modelLink || `https://mc-heads.net/body/${player.name}/400`} 
                       className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(147,51,234,0.3)] group-hover:scale-110 transition-transform duration-500" 
                       alt={player.name} 
                     />
                  </div>

                  <div className="flex gap-4">
                    <a 
                      href={`https://namemc.com/profile/${player.name}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-white/10 rounded-xl text-[10px] font-black text-gray-400 hover:text-white transition-all shadow-xl"
                    >
                      <img src="https://mctiers.com/namemc.svg" className="w-3 h-3 grayscale contrast-200" alt="" />
                      Profile <ExternalLink className="w-3 h-3" />
                    </a>
                    {player.skinLink && (
                      <a 
                        href={player.skinLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-slate-950 border border-white/10 rounded-xl text-[10px] font-black text-gray-400 hover:text-white transition-all shadow-xl"
                      >
                        Texture <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
               </div>
            </div>

            {/* Right Side: Stats/Tiers */}
            <div className="w-full md:w-7/12 p-10 flex flex-col relative">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors bg-white/5 rounded-full z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                   <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 p-1">
                      <img src={`https://mc-heads.net/avatar/${player.name}/32`} className="w-full h-full rounded-md" alt="" />
                   </div>
                   <h2 className="text-4xl font-black text-white italic tracking-tighter">{player.name}</h2>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 mb-10">
                   <div className="flex items-center gap-2 px-4 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <img src={TITLE_ICONS[player.title]} className="w-4 h-4" alt="" />
                      <span className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">{player.title}</span>
                   </div>
                   <div className="px-3 py-1 bg-white/5 border border-white/5 text-gray-400 rounded-lg text-[10px] font-black uppercase tracking-widest leading-none">
                     {player.region === 'NA' ? 'North America (NA)' : player.region === 'EU' ? 'Europe (EU)' : player.region}
                   </div>
                </div>

                <div className="w-full space-y-8">
                   <div>
                      <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4 italic">Global Assessment</h3>
                      <div className="relative h-20 flex items-center px-8 bg-slate-900 border border-white/5 rounded-[2rem] overflow-hidden group">
                         <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                         <div className="absolute left-0 top-0 bottom-0 w-32 opacity-10 pointer-events-none">
                            <img src="https://mctiers.com/placements/other.svg" className="w-full h-full object-cover" alt="" />
                         </div>
                         <div className="flex items-end gap-2 relative z-10">
                           <span className="text-4xl font-black italic text-white line-height-none">#{player.rank}</span>
                           <span className="text-xs font-black text-gray-500 uppercase mb-1">Global Rank</span>
                         </div>
                         <div className="flex flex-col items-end gap-1 ml-auto relative z-10">
                            <div className="flex items-center gap-2">
                               <img src="https://mctiers.com/tier_icons/overall.svg" className="w-5 h-5 shadow-glow shadow-brand-purple/50" alt="" />
                               <span className="text-lg font-black text-white uppercase italic">Combat Points</span>
                            </div>
                            <span className="text-xs font-bold text-brand-purple">{player.points} Total Score</span>
                         </div>
                      </div>
                   </div>

                   <div>
                      <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em] mb-4 italic">Gamemode Specialization</h3>
                      <div className="p-6 bg-slate-900/30 border border-white/5 rounded-[2.5rem] grid grid-cols-4 gap-4">
                         {gamemodes.map(mode => (
                           <div key={mode} className="flex flex-col items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group/tier">
                              <img src={GAMEMODE_ICONS[mode] || "https://mctiers.com/tier_icons/vanilla.svg"} className="w-6 h-6 grayscale opacity-40 group-hover/tier:grayscale-0 group-hover/tier:opacity-100 transition-all" alt="" />
                              <TierBadge tier={player.tiers[mode] || '-'} className="scale-90" />
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
