import { useState, useEffect } from 'react';
import { Player, AppSettings } from '../types';
import { PLAYERS } from '../data/mockData';

export function usePlayers() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    serverIp: 'mcpvp.club',
    discordMain: 'https://discord.gg/mcpvp',
    discordStaff: 'https://discord.gg/mcpvp-staff',
    youtubeLink: 'https://youtube.com/@mcpvp',
    websiteName: 'PrimeTiers',
    websiteLogo: 'https://mctiers.com/assets/shield.svg',
    websiteFavicon: 'https://mctiers.com/assets/shield.svg',
    serverIpLogo: 'https://mctiers.com/pvpclub.svg',
    adminUsername: 'admin',
    adminPassword: 'prime123',
    crackedSupport: true,
    regionFocus: 'India & Pakistan'
  });

  useEffect(() => {
    const saved = localStorage.getItem('primetiers_players');
    if (saved) {
      setPlayers(JSON.parse(saved));
    } else {
      setPlayers(PLAYERS);
      localStorage.setItem('primetiers_players', JSON.stringify(PLAYERS));
    }

    const savedSettings = localStorage.getItem('primetiers_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error('Failed to parse settings', e);
      }
    }
  }, []);

  const addPlayer = (player: Player) => {
    const updated = [...players, player];
    setPlayers(updated);
    localStorage.setItem('primetiers_players', JSON.stringify(updated));
  };

  const removePlayer = (id: string) => {
    const updated = players.filter(p => p.id !== id);
    setPlayers(updated);
    localStorage.setItem('primetiers_players', JSON.stringify(updated));
  };

  const updatePlayer = (updatedPlayer: Player) => {
    const updated = players.map(p => p.id === updatedPlayer.id ? updatedPlayer : p);
    setPlayers(updated);
    localStorage.setItem('primetiers_players', JSON.stringify(updated));
  };

  const updateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem('primetiers_settings', JSON.stringify(newSettings));
  };

  return { players, addPlayer, removePlayer, updatePlayer, settings, updateSettings };
}
