import { Player, Tier, Gamemode, AchievementTitle } from '../types';

export const GAMEMODE_ICONS: Record<Gamemode, string> = {
  Vanilla: 'https://mctiers.com/tier_icons/vanilla.svg',
  UHC: 'https://mctiers.com/tier_icons/uhc.svg',
  Pot: 'https://mctiers.com/tier_icons/pot.svg',
  NethPot: 'https://mctiers.com/tier_icons/nethop.svg',
  SMP: 'https://mctiers.com/tier_icons/smp.svg',
  Sword: 'https://mctiers.com/tier_icons/sword.svg',
  Axe: 'https://mctiers.com/tier_icons/axe.svg',
  Mace: 'https://mctiers.com/tier_icons/mace.svg',
};

export const TITLE_ICONS: Record<AchievementTitle, string> = {
  'Combat Grandmaster': 'https://mctiers.com/titles/combat_grandmaster.webp',
  'Combat Master': 'https://mctiers.com/titles/combat_master.webp',
  'Combat Ace': 'https://mctiers.com/titles/combat_ace.svg',
  'Combat Specialist': 'https://mctiers.com/titles/combat_specialist.svg',
  'Combat Cadet': 'https://mctiers.com/titles/combat_cadet.svg',
  'Combat Novice': 'https://mctiers.com/titles/combat_novice.svg',
  'Rookie': 'https://mctiers.com/titles/rookie.svg',
};

export const PLACEMENT_PLATES: Record<string, string> = {
  '1': 'https://mctiers.com/placements/1-shimmer.svg',
  '2': 'https://mctiers.com/placements/2-shimmer.svg',
  '3': 'https://mctiers.com/placements/3-shimmer.svg',
  'other': 'https://mctiers.com/placements/other.svg',
};

export const PLAYERS: Player[] = [
  {
    id: '1',
    name: 'Marlowww',
    rank: 1,
    region: 'NA',
    title: 'Combat Grandmaster',
    points: 450,
    tiers: {
      Sword: 'HT1',
      SMP: 'HT1',
      Mace: 'LT1',
      NethPot: 'HT1',
      Pot: 'HT1',
      Vanilla: 'HT1',
      UHC: 'LT1',
      Axe: 'LT1'
    },
    skinLink: 'https://mc-heads.net/avatar/Marlowww/48',
    modelLink: 'https://mc-heads.net/body/Marlowww/right',
    lastActive: '2026-05-01'
  },
  {
    id: '2',
    name: 'ItzRealMe',
    rank: 2,
    region: 'NA',
    title: 'Combat Master',
    points: 330,
    tiers: {
      Sword: 'HT3',
      Pot: 'HT1',
      SMP: 'HT1',
      Vanilla: 'HT1',
      NethPot: 'HT1',
      Axe: 'LT2',
      UHC: 'LT2',
      Mace: 'LT2'
    },
    skinLink: 'https://mc-heads.net/avatar/ItzRealMe/48',
    modelLink: 'https://mc-heads.net/body/ItzRealMe/right',
    lastActive: '2026-05-02'
  },
  {
    id: '3',
    name: 'coldified',
    rank: 3,
    region: 'EU',
    title: 'Combat Master',
    points: 326,
    tiers: {
      Pot: 'LT1',
      Mace: 'LT1',
      Vanilla: 'HT3',
      UHC: 'HT1',
      SMP: 'HT1',
      Axe: 'LT1',
      Sword: 'LT1',
      NethPot: 'LT2'
    },
    skinLink: 'https://mc-heads.net/avatar/coldified/48',
    modelLink: 'https://mc-heads.net/body/coldified/right',
    lastActive: '2026-04-30'
  }
];

export const GAMEMODES: Gamemode[] = ['Sword', 'UHC', 'Vanilla', 'SMP', 'Pot', 'NethPot', 'Axe', 'Mace'];

export const TIER_CONFIG: Record<Tier, { label: string, color: string, glow: string }> = {
  HT1: { label: 'HT1', color: 'text-yellow-400', glow: 'shadow-[0_0_10px_rgba(250,204,21,0.3)]' },
  HT2: { label: 'HT2', color: 'text-red-500', glow: 'shadow-[0_0_10px_rgba(239,68,68,0.3)]' },
  HT3: { label: 'HT3', color: 'text-orange-400', glow: 'shadow-[0_0_10px_rgba(251,146,60,0.3)]' },
  HT4: { label: 'HT4', color: 'text-purple-400', glow: 'shadow-[0_0_10px_rgba(168,85,247,0.3)]' },
  HT5: { label: 'HT5', color: 'text-cyan-400', glow: 'shadow-[0_0_10px_rgba(34,211,238,0.3)]' },
  LT1: { label: 'LT1', color: 'text-yellow-700/80', glow: '' },
  LT2: { label: 'LT2', color: 'text-gray-400', glow: '' },
  LT3: { label: 'LT3', color: 'text-orange-900/60', glow: '' },
  LT4: { label: 'LT4', color: 'text-blue-300/60', glow: '' },
  LT5: { label: 'LT5', color: 'text-slate-600', glow: '' },
  '-': { label: '-', color: 'text-slate-700', glow: '' },
};
