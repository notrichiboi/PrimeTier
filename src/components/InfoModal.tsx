import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { cn } from '../lib/utils';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InfoModal({ isOpen, onClose }: InfoModalProps) {
  const [activeTab, setActiveTab] = useState<'titles' | 'points'>('titles');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg glass bg-slate-950/90 rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                  <button 
                    onClick={() => setActiveTab('titles')}
                    className={cn(
                      "px-6 py-2 rounded-lg text-sm font-bold transition-all",
                      activeTab === 'titles' ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"
                    )}
                  >
                    Titles
                  </button>
                  <button 
                    onClick={() => setActiveTab('points')}
                    className={cn(
                      "px-6 py-2 rounded-lg text-sm font-bold transition-all",
                      activeTab === 'points' ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"
                    )}
                  >
                    Points
                  </button>
                </div>
                <button onClick={onClose} className="p-2 text-gray-500 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activeTab === 'titles' ? (
                <div className="space-y-6">
                   <h3 className="text-lg font-bold text-white">How to obtain <span className="underline">Achievement Titles</span></h3>
                   <div className="space-y-5">
                      {[
                        { title: 'Combat Grandmaster', points: '400+ total points', color: 'text-yellow-400', icon: '👑' },
                        { title: 'Combat Master', points: '250+ total points', color: 'text-yellow-500', icon: '💎' },
                        { title: 'Combat Ace', points: '100+ total points', color: 'text-red-400', icon: '⚔️' },
                        { title: 'Combat Specialist', points: '50+ total points', color: 'text-purple-400', icon: '🔮' },
                        { title: 'Combat Cadet', points: '20+ total points', color: 'text-blue-400', icon: '🛡️' },
                        { title: 'Combat Novice', points: '10+ total points', color: 'text-slate-400', icon: '🌱' },
                        { title: 'Rookie', points: 'Starting rank for players', color: 'text-gray-500', icon: '⚪' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-4">
                           <span className="text-xl">{item.icon}</span>
                           <div>
                              <p className={cn("font-bold", item.color)}>{item.title}</p>
                              <p className="text-xs text-gray-500">Obtained {item.points}.</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              ) : (
                <div className="space-y-6">
                   <h3 className="text-lg font-bold text-white">How <span className="underline">ranking points</span> are calculated</h3>
                   <div className="space-y-6">
                      {[
                        { tier: 'Tier 1', ht: '60 Points', lt: '45 Points', color: 'text-yellow-500' },
                        { tier: 'Tier 2', ht: '30 Points', lt: '20 Points', color: 'text-gray-300' },
                        { tier: 'Tier 3', ht: '10 Points', lt: '6 Points', color: 'text-orange-700' },
                        { tier: 'Tier 4', ht: '4 Points', lt: '3 Points', color: 'text-gray-500' },
                        { tier: 'Tier 5', ht: '2 Points', lt: '1 Point', color: 'text-gray-600' },
                      ].map((item, i) => (
                        <div key={i} className="space-y-2">
                           <p className={cn("text-sm font-bold flex items-center gap-2", item.color)}>
                              🏆 {item.tier}
                           </p>
                           <div className="flex gap-3">
                              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-gray-400">
                                 HT: <span className={cn(item.color)}>{item.ht}</span>
                              </span>
                              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-gray-400">
                                 LT: <span className={cn(item.color)}>{item.lt}</span>
                              </span>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
