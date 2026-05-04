export type Tier = 'HT1' | 'HT2' | 'HT3' | 'HT4' | 'HT5' | 'LT1' | 'LT2' | 'LT3' | 'LT4' | 'LT5' | '-';

export type Gamemode = 'Sword' | 'UHC' | 'Vanilla' | 'SMP' | 'Pot' | 'NethPot' | 'Axe' | 'Mace';

export type Region = 'NA' | 'EU' | 'AS' | 'SA';

export type AchievementTitle = 'Combat Grandmaster' | 'Combat Master' | 'Combat Ace' | 'Combat Specialist' | 'Combat Cadet' | 'Combat Novice' | 'Rookie';

export interface Player {
  id: string;
  name: string;
  rank: number;
  region: Region;
  title: AchievementTitle;
  points: number;
  tiers: Partial<Record<Gamemode, Tier>>;
  skinLink?: string;
  modelLink?: string;
  lastActive: string;
}

export interface AppSettings {
  serverIp: string;
  discordMain: string;
  discordStaff: string;
  youtubeLink?: string;
  websiteName: string;
  websiteLogo?: string;
  websiteFavicon?: string;
  serverIpLogo?: string;
  adminUsername?: string;
  adminPassword?: string;
  crackedSupport?: boolean;
  regionFocus?: string;
}

export interface Match {
  id: string;
  opponent: string;
  result: 'win' | 'loss';
  score?: string;
  date: string;
  eloChange: number;
}
