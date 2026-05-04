import { useParams, Link } from 'react-router-dom';
import { PLAYERS, GAMEMODES, TITLE_ICONS, GAMEMODE_ICONS } from '../data/mockData';
import TierBadge from '../components/TierBadge';
import { motion } from 'motion/react';
import { 
  Trophy, Sword, Shield, Zap, 
  Calendar, Award, Hash, ArrowUpRight, 
  ExternalLink, ChevronLeft 
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function PlayerProfile() {
  const { name } = useParams();
  const player = PLAYERS.find(p => p.name.toLowerCase() === name?.toLowerCase()) || PLAYERS[0];

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-12 pb-24">
      {/* Back Button */}
      <Link to="/leaderboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
        <ChevronLeft className="w-4 h-4" /> Back to Leaderboard
      </Link>

      {/* Header Profile Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-[2.5rem] flex flex-col items-center text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/10 to-brand-blue/10 opacity-50 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-brand-purple blur-2xl opacity-20 rounded-full" />
              <img 
                src={`https://mc-heads.net/avatar/${player.name}/256`} 
                alt={player.name}
                className="w-32 h-32 md:w-40 md:h-40 rounded-3xl border-4 border-slate-900 shadow-2xl relative"
              />
            </div>
            
            <h1 className="text-3xl font-black text-white mb-2 relative italic tracking-tighter">{player.name}</h1>
            <div className="flex flex-col items-center gap-3 relative">
               <div className="flex items-center gap-2 px-4 py-1.5 bg-brand-purple/10 border border-brand-purple/20 rounded-xl">
                  <img src={TITLE_ICONS[player.title]} className="w-4 h-4" alt="" />
                  <span className="text-xs font-black text-brand-purple uppercase tracking-widest">{player.title}</span>
               </div>
            </div>

            <div className="w-full mt-10 grid grid-cols-2 gap-4">
               <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-900">
                  <p className="text-[10px] font-black text-slate-600 uppercase mb-1 italic">Points</p>
                  <p className="text-xl font-black text-white italic">{player.points}</p>
               </div>
               <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-900">
                  <p className="text-[10px] font-black text-slate-600 uppercase mb-1 italic">World Rank</p>
                  <p className="text-xl font-black text-brand-purple italic">#{player.rank}</p>
               </div>
            </div>
          </div>

          <div className="glass p-6 rounded-3xl space-y-6">
            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2 italic">
              <Award className="w-4 h-4 text-slate-500" /> Operational Data
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Region', value: player.region, color: 'text-red-500' },
                { label: 'Last Active', value: player.lastActive, color: 'text-slate-400' },
                { label: 'Total Tiers', value: Object.keys(player.tiers).length, color: 'text-white' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] font-black text-slate-500 uppercase italic leading-none">{item.label}</span>
                  <span className={cn("font-black uppercase italic text-sm", item.color)}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          {/* Gamemode Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GAMEMODES.map((mode, i) => (
              <div key={i} className={cn(
                "glass p-6 rounded-3xl border-l-4 group cursor-pointer hover:bg-white/[0.02] transition-all border-l-slate-800 hover:border-l-brand-purple"
              )}>
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 rounded-xl bg-slate-900/80">
                     <img src={GAMEMODE_ICONS[mode]} className="w-6 h-6" alt={mode} />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest italic">Efficiency</p>
                    <p className="text-lg font-black text-white italic">--</p>
                  </div>
                </div>
                <h4 className="text-lg font-black text-white mb-2 uppercase italic tracking-tight">{mode}</h4>
                <div className="flex items-center gap-3">
                  <TierBadge tier={player.tiers[mode] || '-'} />
                  <span className="text-[10px] text-slate-500 font-black uppercase italic tracking-widest">Active Operative</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
