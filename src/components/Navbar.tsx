import { Link, useLocation } from 'react-router-dom';
import { Trophy, Users, Shield, MessageSquare, Home, ChevronDown, Youtube } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { usePlayers } from '../hooks/usePlayers';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { settings } = usePlayers();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Rankings', path: '/leaderboard', icon: Trophy },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 py-0 h-16 flex items-center justify-between glass",
        isScrolled ? "bg-slate-950/80 border-b border-white/5 backdrop-blur-md" : "bg-transparent border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center shadow-lg shadow-brand-purple/10 group-hover:scale-110 transition-transform overflow-hidden border border-white/5">
            {settings.websiteLogo ? (
              <img src={settings.websiteLogo} className="w-6 h-6 object-contain" alt="" />
            ) : (
              <Shield className="w-5 h-5 text-white" strokeWidth={2.5} />
            )}
          </div>
          <span className="text-lg font-black tracking-tighter text-white uppercase italic">
            {(settings.websiteName || 'PrimeTiers').includes('Tiers') ? (
              <>
                {(settings.websiteName || 'PrimeTiers').replace('Tiers', '')}<span className="text-brand-purple">Tiers</span>
              </>
            ) : (
              settings.websiteName || 'PrimeTiers'
            )}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 transition-all",
                location.pathname === item.path 
                  ? "bg-white/5 text-white" 
                  : "text-gray-500 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
          
          <div className="relative group">
             <button className="px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 text-gray-500 hover:text-white hover:bg-white/5 transition-all">
               <MessageSquare className="w-4 h-4" />
               Links
               <ChevronDown className="w-3 h-3" />
             </button>
             <div className="absolute top-full right-0 mt-2 w-48 glass bg-slate-950 rounded-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2 shadow-2xl">
                <a href={settings.discordMain} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-2 rounded-xl text-[10px] font-bold text-gray-400 hover:text-white hover:bg-white/5">
                   <Users className="w-4 h-4" /> Discord Server
                </a>
                {settings.youtubeLink && (
                  <a href={settings.youtubeLink} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-2 rounded-xl text-[10px] font-bold text-red-500 hover:bg-red-500/10">
                    <Youtube className="w-4 h-4" /> YouTube
                  </a>
                )}
                <a href={settings.discordStaff} target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-2 rounded-xl text-[10px] font-bold text-gray-400 hover:text-white hover:bg-white/5">
                   <Shield className="w-4 h-4" /> Staff Apply
                </a>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
           {settings.serverIpLogo && (
              <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl">
                 <img src={settings.serverIpLogo} className="w-5 h-5 object-contain" alt="Server Logo" />
              </div>
           )}
           <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/5 px-4 py-2 rounded-xl">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)] anim-pulse" />
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Server Online</span>
           </div>
        </div>
      </div>
    </nav>
  );
}
