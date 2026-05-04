import React, { useState } from 'react';
import { usePlayers } from '../hooks/usePlayers';
import { GAMEMODES, GAMEMODE_ICONS, TITLE_ICONS } from '../data/mockData';
import { Player, Tier, Region, AchievementTitle } from '../types';
import { Lock, LogOut, Plus, Trash2, Edit2, Save, X, Settings as SettingsIcon, Globe, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { players, addPlayer, removePlayer, updatePlayer, settings, updateSettings } = usePlayers();
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<'players' | 'settings'>('players');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const targetUsername = settings.adminUsername || 'admin';
    const targetPassword = settings.adminPassword || 'prime123';
    
    if (username === targetUsername && password === targetPassword) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  const emptyPlayer: Player = {
    id: Math.random().toString(36).substr(2, 9),
    name: '',
    rank: players.length + 1,
    region: 'NA',
    title: 'Rookie',
    points: 0,
    tiers: {},
    skinLink: '',
    modelLink: '',
    lastActive: new Date().toISOString().split('T')[0]
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md glass bg-slate-950 p-8 rounded-[2.5rem] border border-white/10"
        >
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-brand-purple/10 rounded-2xl flex items-center justify-center border border-brand-purple/20">
              <Lock className="w-8 h-8 text-brand-purple" />
            </div>
            <h1 className="text-2xl font-black text-white uppercase italic">Admin Access</h1>
            <p className="text-sm text-gray-500 font-bold uppercase tracking-widest text-center">PrimeTiers Control Center</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-2">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-2">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-white/5 rounded-xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-purple/50 transition-all"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-xs text-red-500 font-black uppercase tracking-widest text-center">{error}</p>}
            <button type="submit" className="w-full py-5 bg-brand-purple text-white font-black uppercase tracking-widest rounded-xl hover:bg-brand-purple/90 transition-all shadow-xl shadow-brand-purple/20 active:scale-[0.98]">
              Unseal Database
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-12 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-white italic uppercase flex items-center gap-4">
          <Lock className="w-8 h-8 text-brand-purple" /> Admin <span className="text-brand-purple">Panel</span>
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-900 p-1 rounded-xl border border-white/5">
             <button 
               onClick={() => setActiveTab('players')}
               className={cn(
                 "px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all",
                 activeTab === 'players' ? "bg-brand-purple text-white" : "text-gray-500 hover:text-white"
               )}
             >
               Players
             </button>
             <button 
               onClick={() => setActiveTab('settings')}
               className={cn(
                 "px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all",
                 activeTab === 'settings' ? "bg-brand-purple text-white" : "text-gray-500 hover:text-white"
               )}
             >
               Settings
             </button>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-2 px-4 py-2 bg-red-950/20 text-red-500 border border-red-900/30 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-950/40 transition-all">
            <LogOut className="w-4 h-4" /> Exit
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'players' ? (
          <motion.div 
            key="players-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="bg-slate-900 border border-white/5 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 italic">
                   Database Status: <span className="text-brand-purple ml-2">{players.length} / 100 SLOTS</span>
                 </div>
              </div>
              <button 
                onClick={() => {
                  setEditingPlayer(emptyPlayer);
                  setIsAdding(true);
                }}
                className="flex items-center gap-3 px-8 py-4 bg-brand-purple text-white font-black uppercase tracking-widest rounded-2xl hover:bg-brand-purple/90 transition-all shadow-2xl shadow-brand-purple/20"
              >
                <Plus className="w-5 h-5" /> Enroll New Player
              </button>
            </div>

            <div className="glass rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl">
              <table className="w-full text-left">
                <thead className="bg-white/5 text-[10px] uppercase font-black tracking-[0.2em] text-gray-600 border-b border-white/5 italic">
                   <tr>
                     <th className="px-10 py-6">#</th>
                     <th className="px-10 py-6">Player Identity</th>
                     <th className="px-10 py-6 text-center">Sector</th>
                     <th className="px-10 py-6">Combat Title</th>
                     <th className="px-10 py-6 text-center">Points</th>
                     <th className="px-10 py-6 text-right">Actions</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {players.sort((a,b) => a.rank - b.rank).map(player => (
                     <tr key={player.id} className="hover:bg-white/[0.02] transition-colors group">
                       <td className="px-10 py-6 text-xl font-black italic text-gray-800">{player.rank}.</td>
                       <td className="px-10 py-6">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 p-1 group-hover:scale-110 transition-transform">
                               <img src={`https://mc-heads.net/avatar/${player.name}/48`} className="w-full h-full rounded-lg" alt="" />
                            </div>
                            <span className="font-black text-xl text-white italic group-hover:text-brand-purple transition-colors">{player.name}</span>
                         </div>
                       </td>
                       <td className="px-10 py-6">
                          <div className="flex justify-center">
                            <span className="px-3 py-1 bg-white/5 border border-white/5 text-gray-400 rounded-lg text-[10px] font-black uppercase tracking-widest">{player.region}</span>
                          </div>
                       </td>
                       <td className="px-10 py-6">
                          <div className="flex items-center gap-2">
                             <img src={TITLE_ICONS[player.title]} className="w-4 h-4" alt="" />
                             <span className="text-[10px] font-black text-brand-purple uppercase tracking-widest">{player.title}</span>
                          </div>
                       </td>
                       <td className="px-10 py-6 text-center text-xl font-black text-white italic">{player.points}</td>
                       <td className="px-10 py-6">
                         <div className="flex items-center justify-end gap-3">
                           <button onClick={() => { setEditingPlayer(player); setIsAdding(false); }} className="p-3 bg-white/5 rounded-xl text-gray-500 hover:text-white hover:bg-white/10 transition-all">
                             <Edit2 className="w-4 h-4" />
                           </button>
                           <button onClick={() => removePlayer(player.id)} className="p-3 bg-red-950/10 rounded-xl text-gray-600 hover:text-red-500 hover:bg-red-950/20 transition-all">
                             <Trash2 className="w-4 h-4" />
                           </button>
                         </div>
                       </td>
                     </tr>
                   ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="settings-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
             {/* General Site Settings */}
             <div className="glass bg-slate-950/50 rounded-[2rem] p-10 border border-white/5 space-y-8">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                   <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center border border-purple-500/20">
                      <SettingsIcon className="w-6 h-6 text-purple-500" />
                   </div>
                   <div>
                      <h2 className="text-xl font-black text-white uppercase italic">General Site Settings</h2>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Identity & Branding</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Website Branding (Name)</label>
                      <input 
                        type="text" 
                        value={settings.websiteName}
                        onChange={(e) => updateSettings({...settings, websiteName: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="e.g. PrimeTiers"
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">YouTube Channel Link</label>
                      <input 
                        type="text" 
                        value={settings.youtubeLink}
                        onChange={(e) => updateSettings({...settings, youtubeLink: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://youtube.com/..."
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Website Logo Link (URL)</label>
                      <input 
                        type="text" 
                        value={settings.websiteLogo}
                        onChange={(e) => updateSettings({...settings, websiteLogo: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://..."
                      />
                   </div>
                </div>
             </div>

             {/* Security Settings */}
             <div className="glass bg-slate-950/50 rounded-[2rem] p-10 border border-white/5 space-y-8">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                   <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center border border-red-500/20">
                      <Lock className="w-6 h-6 text-red-500" />
                   </div>
                   <div>
                      <h2 className="text-xl font-black text-white uppercase italic">Security Controls</h2>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Administrator Credentials</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Admin Username</label>
                      <input 
                        type="text" 
                        value={settings.adminUsername}
                        onChange={(e) => updateSettings({...settings, adminUsername: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic focus:ring-2 focus:ring-brand-purple/50 transition-all"
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Admin Password</label>
                      <input 
                        type="text" 
                        value={settings.adminPassword}
                        onChange={(e) => updateSettings({...settings, adminPassword: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic focus:ring-2 focus:ring-brand-purple/50 transition-all"
                      />
                   </div>
                </div>
             </div>

             {/* Regional & Support Settings */}
             <div className="glass bg-slate-950/50 rounded-[2rem] p-10 border border-white/5 space-y-8">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                   <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                      <Globe className="w-6 h-6 text-emerald-500" />
                   </div>
                   <div>
                      <h2 className="text-xl font-black text-white uppercase italic">Market Focus</h2>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Regional & Platform Configuration</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Region Focus (e.g. India & Pakistan)</label>
                      <input 
                        type="text" 
                        value={settings.regionFocus}
                        onChange={(e) => updateSettings({...settings, regionFocus: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic focus:ring-2 focus:ring-brand-purple/50 transition-all"
                      />
                   </div>
                   <div className="flex items-center justify-between p-6 bg-slate-900 rounded-2xl border border-white/5">
                      <div>
                         <p className="text-sm font-black text-white uppercase italic">Cracked Player Support</p>
                         <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Enable mentions of support for non-premium accounts</p>
                      </div>
                      <button 
                        onClick={() => updateSettings({...settings, crackedSupport: !settings.crackedSupport})}
                        className={cn(
                          "w-12 h-6 rounded-full transition-all relative overflow-hidden",
                          settings.crackedSupport ? "bg-emerald-500" : "bg-gray-700"
                        )}
                      >
                         <div className={cn(
                           "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                           settings.crackedSupport ? "right-1" : "left-1"
                         )} />
                      </button>
                   </div>
                </div>
             </div>

             {/* Network Settings */}
             <div className="glass bg-slate-950/50 rounded-[2rem] p-10 border border-white/5 space-y-8">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                   <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center border border-green-500/20">
                      <Globe className="w-6 h-6 text-green-500" />
                   </div>
                   <div>
                      <h2 className="text-xl font-black text-white uppercase italic">Network Settings</h2>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Global Server Configuration</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Minecraft Server IP</label>
                      <input 
                        type="text" 
                        value={settings.serverIp}
                        onChange={(e) => updateSettings({...settings, serverIp: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="e.g. mcpvp.club"
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Server IP Section Logo (URL)</label>
                      <input 
                        type="text" 
                        value={settings.serverIpLogo}
                        onChange={(e) => updateSettings({...settings, serverIpLogo: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://..."
                      />
                   </div>
                </div>
             </div>

             {/* Social Settings */}
             <div className="glass bg-slate-950/50 rounded-[2rem] p-10 border border-white/5 space-y-8">
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                   <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                      <MessageSquare className="w-6 h-6 text-blue-500" />
                   </div>
                   <div>
                      <h2 className="text-xl font-black text-white uppercase italic">Community Links</h2>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Discord Integration</p>
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Website Favicon (Logo in Browser Tab)</label>
                      <input 
                        type="text" 
                        value={settings.websiteFavicon}
                        onChange={(e) => updateSettings({...settings, websiteFavicon: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://..."
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Server IP Logo (URL)</label>
                      <input 
                        type="text" 
                        value={settings.serverIpLogo}
                        onChange={(e) => updateSettings({...settings, serverIpLogo: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://..."
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Main Discord Link</label>
                      <input 
                        type="text" 
                        value={settings.discordMain}
                        onChange={(e) => updateSettings({...settings, discordMain: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://discord.gg/..."
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Staff Discord Link</label>
                      <input 
                        type="text" 
                        value={settings.discordStaff}
                        onChange={(e) => updateSettings({...settings, discordStaff: e.target.value})}
                        className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white font-bold focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        placeholder="https://discord.gg/..."
                      />
                   </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {editingPlayer && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditingPlayer(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div 
               initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
               className="relative w-full max-w-3xl glass bg-slate-950 rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl"
            >
               <div className="p-10 space-y-8 max-h-[85vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-white/5 pb-6">
                    <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter flex items-center gap-3">
                      {isAdding ? <Plus className="w-8 h-8 text-brand-purple" /> : <Edit2 className="w-8 h-8 text-brand-purple" />}
                      {isAdding ? 'Player Enrollment' : 'Identity Synthesis'}
                    </h2>
                    <button onClick={() => setEditingPlayer(null)} className="p-3 bg-white/5 rounded-2xl text-gray-500 hover:text-white transition-all">
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                     <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Core Identity (Username)</label>
                        <input 
                           type="text" 
                           value={editingPlayer.name}
                           onChange={(e) => setEditingPlayer({...editingPlayer, name: e.target.value})}
                           className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all"
                        />
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Placement Rank</label>
                        <input 
                           type="number" 
                           value={editingPlayer.rank}
                           onChange={(e) => setEditingPlayer({...editingPlayer, rank: parseInt(e.target.value)})}
                           className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all font-black italic"
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-3 gap-8">
                     <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Operation Sector (Region)</label>
                        <select 
                           value={editingPlayer.region}
                           onChange={(e) => setEditingPlayer({...editingPlayer, region: e.target.value as Region})}
                           className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all appearance-none"
                        >
                           <option value="NA">North America (NA)</option>
                           <option value="EU">Europe (EU)</option>
                           <option value="AS">Asia (AS)</option>
                           <option value="SA">South America (SA)</option>
                        </select>
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Combat Proficiency (Title)</label>
                        <select 
                           value={editingPlayer.title}
                           onChange={(e) => setEditingPlayer({...editingPlayer, title: e.target.value as AchievementTitle})}
                           className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all appearance-none"
                        >
                           {Object.keys(TITLE_ICONS).map(t => (
                             <option key={t} value={t}>{t}</option>
                           ))}
                        </select>
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Power Score (Points)</label>
                        <input 
                           type="number" 
                           value={editingPlayer.points}
                           onChange={(e) => setEditingPlayer({...editingPlayer, points: parseInt(e.target.value)})}
                           className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all font-black italic"
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <div className="md:col-span-2 space-y-8">
                        <div className="grid grid-cols-2 gap-8">
                           <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Skin Texture Asset URL</label>
                              <input 
                                 type="text" 
                                 value={editingPlayer.skinLink}
                                 onChange={(e) => setEditingPlayer({...editingPlayer, skinLink: e.target.value})}
                                 className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all font-mono text-xs"
                                 placeholder="https://..."
                              />
                           </div>
                           <div className="space-y-4">
                              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic">Model Render Asset URL</label>
                              <input 
                                 type="text" 
                                 value={editingPlayer.modelLink}
                                 onChange={(e) => setEditingPlayer({...editingPlayer, modelLink: e.target.value})}
                                 className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-brand-purple/50 transition-all font-mono text-xs"
                                 placeholder="https://..."
                              />
                           </div>
                        </div>
                     </div>
                     <div className="flex flex-col items-center justify-center p-4 bg-slate-900/50 rounded-3xl border border-white/5 relative group">
                        <label className="absolute top-4 left-4 text-[8px] font-black uppercase tracking-widest text-gray-600 italic">Asset Preview</label>
                        <div className="w-32 h-40 relative group-hover:scale-110 transition-transform duration-500">
                           <img 
                              src={editingPlayer.skinLink || `https://mc-heads.net/body/${editingPlayer.name || 'steve'}/128`} 
                              className="w-full h-full object-contain filter drop-shadow-2xl" 
                              alt="Preview" 
                           />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-6">
                     <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 italic block border-b border-white/5 pb-2">Gamemode Specialization Tiers</label>
                     <div className="grid grid-cols-4 gap-6">
                        {GAMEMODES.map(mode => (
                          <div key={mode} className="space-y-3 p-4 bg-white/5 rounded-2xl border border-white/5">
                             <div className="flex items-center gap-3">
                                <img src={GAMEMODE_ICONS[mode]} className="w-5 h-5 grayscale" alt="" />
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">{mode}</span>
                             </div>
                             <select 
                                value={editingPlayer.tiers[mode] || '-'}
                                onChange={(e) => setEditingPlayer({
                                  ...editingPlayer, 
                                  tiers: {...editingPlayer.tiers, [mode]: e.target.value as Tier}
                                })}
                                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white font-black focus:ring-1 focus:ring-brand-purple transition-all appearance-none"
                             >
                                <option value="-">-</option>
                                <option value="HT1">HT1</option>
                                <option value="LT1">LT1</option>
                                <option value="HT2">HT2</option>
                                <option value="LT2">LT2</option>
                                <option value="HT3">HT3</option>
                                <option value="LT3">LT3</option>
                                <option value="HT4">HT4</option>
                                <option value="LT4">LT4</option>
                                <option value="HT5">HT5</option>
                                <option value="LT5">LT5</option>
                             </select>
                          </div>
                        ))}
                     </div>
                  </div>

                  <button 
                    onClick={() => {
                      if (isAdding) addPlayer(editingPlayer);
                      else updatePlayer(editingPlayer);
                      setEditingPlayer(null);
                      setIsAdding(false);
                    }}
                    className="w-full py-6 bg-brand-purple text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-brand-purple/90 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-brand-purple/30 group"
                  >
                    <Save className="w-6 h-6 group-hover:rotate-12 transition-transform" /> 
                    {isAdding ? 'Commit New Identity' : 'Persist Modifications'}
                  </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
