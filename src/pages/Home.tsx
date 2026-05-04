import { Link } from 'react-router-dom';
import { ChevronRight, Sword, Trophy, Zap, Shield, Target, Youtube, Globe } from 'lucide-react';
import { TITLE_ICONS } from '../data/mockData';
import { usePlayers } from '../hooks/usePlayers';
import TierBadge from '../components/TierBadge';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Home() {
  const { players, settings } = usePlayers();
  const topPlayers = [...(players || [])].sort((a,b) => a.rank - b.rank).slice(0, 5);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center mt-12 md:mt-20">
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-purple text-[10px] font-black uppercase tracking-widest italic"
          >
            <Zap className="w-3 h-3" /> Competitive Season 2026
          </motion.div>

          {settings.crackedSupport && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest italic"
            >
              <Shield className="w-3 h-3" /> Cracked & Premium Support
            </motion.div>
          )}

          {settings.regionFocus && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest italic"
            >
              <Globe className="w-3 h-3" /> Dedicated to {settings.regionFocus}
            </motion.div>
          )}

          {settings.youtubeLink && (
            <motion.a
              href={settings.youtubeLink}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-widest italic hover:bg-red-500/20 transition-all"
            >
              <Youtube className="w-3 h-3" /> YouTube Channel
            </motion.a>
          )}
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.9] text-white uppercase italic">
          {(settings.websiteName || 'PrimeTiers').includes('Tiers') ? (
            <>
              {(settings.websiteName || 'PrimeTiers').replace('Tiers', '')}<span className="text-brand-purple">Tiers</span>
            </>
          ) : (
            settings.websiteName || 'PrimeTiers'
          )}
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mb-10 leading-relaxed font-bold uppercase tracking-widest text-[10px] opacity-60">
          The official competitive hierarchy for cracked players in {settings.regionFocus || 'India & Pakistan'}. <br className="hidden md:block" /> 
          Verified rankings, staff-monitored duels, and the ultimate pvp dataset.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link 
            to="/leaderboard" 
            className="group px-10 py-5 bg-brand-purple text-white font-black uppercase tracking-widest rounded-2xl transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)] active:scale-95 shadow-xl shadow-purple-500/20 italic"
          >
            Enter The Arena
          </Link>
          <a 
            href={settings.discordMain}
            target="_blank"
            rel="noreferrer"
            className="px-10 py-5 glass text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all border border-white/10 italic flex items-center gap-3"
          >
            Join Discord Server
          </a>
        </div>
      </section>

      {/* Stats / Features Grid */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: Sword, label: 'Gamemodes', value: '8 Disciplines', color: 'text-brand-purple' },
            { icon: Trophy, label: 'Active Ranks', value: '10 Tiers', color: 'text-brand-pink' },
            { icon: Target, label: 'Elite Focus', value: 'HT/LT System', color: 'text-brand-blue' },
            { icon: Shield, label: 'Integrity', value: 'Staff Verified', color: 'text-emerald-400' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2.5rem] flex flex-col gap-8 group hover:border-white/20 transition-all bg-slate-950/40"
            >
              <div className={cn("p-4 rounded-2xl bg-white/5 w-fit border border-white/5 group-hover:border-white/10 transition-colors", stat.color)}>
                <stat.icon className="w-8 h-8 shadow-glow" />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2 italic">{stat.label}</p>
                <p className="text-3xl font-black text-white tracking-tighter italic uppercase leading-none">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured HT Players */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 border-b border-white/5 pb-8">
          <div>
            <h2 className="text-xs font-black text-brand-purple uppercase tracking-[0.3em] mb-3 italic">CHAMPION POOL</h2>
            <h3 className="text-5xl font-black text-white tracking-tighter italic uppercase">Top Ranked <span className="text-brand-purple">Operatives</span></h3>
          </div>
          <Link to="/leaderboard" className="text-[10px] font-black text-gray-500 hover:text-brand-purple transition-all uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
            View Dataset <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {topPlayers.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="group relative block glass bg-slate-950/60 rounded-[2.5rem] p-8 hover:translate-y-[-8px] transition-all duration-500 border-white/5 hover:border-brand-purple/30 overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-xl bg-brand-purple/20 flex items-center justify-center text-brand-purple border border-brand-purple/30">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
                
                <div className="w-32 h-32 mx-auto mb-8 relative">
                   <div className="absolute inset-0 bg-brand-purple rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-1000" />
                   <div className="w-full h-full rounded-2xl border-2 border-white/5 group-hover:border-brand-purple/50 transition-colors shadow-2xl relative z-10 p-1 bg-slate-900 group-hover:scale-110 duration-500 transition-transform">
                      <img 
                        src={`https://mc-heads.net/avatar/${player.name}/128`} 
                        alt={player.name}
                        className="w-full h-full rounded-xl object-cover"
                      />
                   </div>
                </div>

                <div className="text-center">
                  <h4 className="text-2xl font-black text-white mb-2 italic tracking-tighter group-hover:text-brand-purple transition-colors">{player.name}</h4>
                  <div className="flex flex-col gap-3 items-center">
                    <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                       <img src={TITLE_ICONS[player.title]} className="w-3 h-3" alt="" />
                       <span className="text-[9px] font-black text-yellow-500 uppercase tracking-widest">{player.title}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                  <div className="text-center">
                    <p className="text-[10px] font-black text-gray-700 uppercase tracking-widest italic leading-none mb-1">Rank</p>
                    <p className="text-xl font-black text-white italic">#{player.rank}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-black text-gray-700 uppercase tracking-widest italic leading-none mb-1">Points</p>
                    <p className="text-xl font-black text-brand-purple italic">{player.points}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gamemode Preview */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-20 bg-slate-900/30 rounded-[3rem] border border-slate-800/50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-xs font-bold text-brand-blue uppercase tracking-[0.2em] mb-4">Competitive Play</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-8">
              Multiple Gamemodes, <br /> One Ranking System.
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Whether you're a master of the Crystal or a tactical Sword fighter, our system tracks performance across all major Minecraft PvP disciplines using a unified HT/LT structure.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {['Sword Combat', 'Crystal PvP', 'UHC Survival', 'SMP Battles', 'Pot PvP'].map((mode, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                  <span className="text-slate-300 font-medium">{mode}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="aspect-square glass rounded-3xl p-8 flex items-center justify-center rotate-[-3deg]">
                <Sword className="w-20 h-20 text-brand-purple/40" />
              </div>
              <div className="aspect-[4/5] glass rounded-3xl p-8 flex items-end rotate-[2deg]">
                <div>
                  <p className="text-3xl font-display font-bold text-white mb-2">#1</p>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-widest">Global Rankings</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] glass rounded-3xl p-8 flex flex-col justify-between rotate-[1deg]">
                <div className="flex -space-x-4">
                  {[1, 2, 3].map(i => (
                     <div key={i} className="w-12 h-12 rounded-full border-2 border-slate-900 bg-slate-800 overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" />
                     </div>
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-snug">Join 2,000+ competitors fighting for the top spot.</p>
              </div>
              <div className="aspect-square bg-gradient-to-br from-brand-purple to-brand-blue rounded-3xl p-8 flex items-center justify-center rotate-[-2deg] shadow-2xl shadow-blue-500/20">
                <Shield className="w-20 h-20 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
