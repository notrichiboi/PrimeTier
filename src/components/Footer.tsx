import { Link } from 'react-router-dom';
import { Twitter, Github, Globe, Youtube, MessageSquare } from 'lucide-react';
import { usePlayers } from '../hooks/usePlayers';

export default function Footer() {
  const { settings } = usePlayers();
  
  return (
    <footer className="mt-20 border-t border-white/5 bg-slate-950/50 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2 flex flex-col items-center md:items-start gap-4">
          <Link to="/" className="text-2xl font-black text-white italic uppercase tracking-tighter">
            {(settings.websiteName || 'PrimeTiers').includes('Tiers') ? (
              <>
                {(settings.websiteName || 'PrimeTiers').replace('Tiers', '')}<span className="text-brand-purple">Tiers</span>
              </>
            ) : (
              settings.websiteName || 'PrimeTiers'
            )}
          </Link>
          <p className="text-sm text-gray-500 max-w-sm text-center md:text-left font-bold uppercase tracking-widest text-[11px] leading-relaxed">
            The elite standard for Minecraft PvP rankings in {settings.regionFocus || 'India & Pakistan'}. Supporting both Cracked and Premium operatives. Track the hierarchy and master the tiers.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <a href={settings.discordMain} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-white hover:border-white/20 transition-all">
              <MessageSquare className="w-5 h-5" />
            </a>
            {settings.youtubeLink && (
              <a href={settings.youtubeLink} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-red-500/5 border border-red-500/10 flex items-center justify-center text-gray-500 hover:text-red-500 hover:border-red-500/20 transition-all">
                <Youtube className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 italic">Navigation</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-xs font-black text-gray-500 hover:text-brand-purple uppercase tracking-widest transition-colors">Combat Home</Link></li>
            <li><Link to="/leaderboard" className="text-xs font-black text-gray-500 hover:text-brand-purple uppercase tracking-widest transition-colors">Global Rankings</Link></li>
            <li><a href={settings.discordMain} target="_blank" rel="noreferrer" className="text-xs font-black text-gray-500 hover:text-brand-purple uppercase tracking-widest transition-colors">Community Hub</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 italic">Legal</h4>
          <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest leading-loose">
            © 2026 {settings.websiteName || 'PrimeTiers'}. <br />
            NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.
          </p>
        </div>
      </div>
    </footer>
  );
}
