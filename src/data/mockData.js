// src/data/mockData.js — All static mock data for Nexus Hub
// Acts as our fake backend / JSON database

/* ─── Featured Tournament ─────────────────────────────────── */
export const featuredTournament = {
  id: 'nt-2024-001',
  name: 'Nexus Championship Series',
  game: 'Valorant',
  prize: '$25,000',
  region: 'Global',
  // Countdown target: 3 days from "now" (relative, computed at runtime)
  endsInMs: Date.now() + 3 * 24 * 60 * 60 * 1000,
  teams: 64,
  spotsLeft: 12,
  tag: 'LIVE',
}

/* ─── Players (for bracket stats drawer) ────────────────────────── */
// Each player has a `color` hue (0–360) used to derive their avatar gradient
export const players = {
  'shadow-ops': [
    { id: 'p1',  name: 'ZenithStrike',  role: 'IGL',    kd: 2.41, rank: 'Radiant',   winRate: 68, color: 260 },
    { id: 'p2',  name: 'NightPhantom',  role: 'Entry',  kd: 1.97, rank: 'Immortal',  winRate: 61, color: 220 },
    { id: 'p3',  name: 'VoidRunner',    role: 'Support',kd: 1.55, rank: 'Immortal',  winRate: 59, color: 190 },
    { id: 'p4',  name: 'CryptoAim',     role: 'Lurker', kd: 2.10, rank: 'Radiant',   winRate: 65, color: 280 },
    { id: 'p5',  name: 'SilentScope',   role: 'AWPer',  kd: 1.88, rank: 'Immortal',  winRate: 57, color: 200 },
  ],
  'apex-legends': [
    { id: 'p6',  name: 'StormBreaker',  role: 'IGL',    kd: 2.21, rank: 'Diamond',   winRate: 63, color: 35  },
    { id: 'p7',  name: 'IronWolf',      role: 'Entry',  kd: 1.80, rank: 'Platinum',  winRate: 58, color: 165 },
    { id: 'p8',  name: 'CrystalEye',   role: 'Support', kd: 1.42, rank: 'Diamond',   winRate: 55, color: 210 },
    { id: 'p9',  name: 'ByteRaider',    role: 'Sniper', kd: 1.95, rank: 'Diamond',   winRate: 60, color: 20  },
    { id: 'p10', name: 'FluxCore',      role: 'Lurker', kd: 1.72, rank: 'Platinum',  winRate: 54, color: 140 },
  ],
  'neon-raiders': [
    { id: 'p11', name: 'QuasarX',       role: 'IGL',    kd: 2.05, rank: 'Immortal',  winRate: 66, color: 300 },
    { id: 'p12', name: 'Plasma9',       role: 'Entry',  kd: 1.88, rank: 'Diamond',   winRate: 62, color: 45  },
    { id: 'p13', name: 'ArcLight',      role: 'Support',kd: 1.48, rank: 'Diamond',   winRate: 57, color: 170 },
    { id: 'p14', name: 'VectorKay',     role: 'AWPer',  kd: 2.33, rank: 'Immortal',  winRate: 64, color: 240 },
    { id: 'p15', name: 'NullByte',      role: 'Lurker', kd: 1.61, rank: 'Platinum',  winRate: 53, color: 10  },
  ],
  'viper-squad': [
    { id: 'p16', name: 'ToxicAce',      role: 'IGL',    kd: 1.95, rank: 'Diamond',   winRate: 60, color: 130 },
    { id: 'p17', name: 'ViperBite',     role: 'Entry',  kd: 1.74, rank: 'Platinum',  winRate: 56, color: 90  },
    { id: 'p18', name: 'SerpentX',      role: 'Support',kd: 1.38, rank: 'Gold',      winRate: 51, color: 150 },
    { id: 'p19', name: 'FangMaster',    role: 'ATK',    kd: 1.82, rank: 'Diamond',   winRate: 59, color: 50  },
    { id: 'p20', name: 'CobraKing',     role: 'Lurker', kd: 1.66, rank: 'Platinum',  winRate: 55, color: 340 },
  ],
  'void-walkers': [
    { id: 'p21', name: 'DarkMatter',    role: 'IGL',    kd: 2.18, rank: 'Radiant',   winRate: 70, color: 230 },
    { id: 'p22', name: 'EventHorizon',  role: 'Entry',  kd: 1.91, rank: 'Immortal',  winRate: 63, color: 190 },
    { id: 'p23', name: 'GravityWell',   role: 'Support',kd: 1.52, rank: 'Diamond',   winRate: 58, color: 270 },
    { id: 'p24', name: 'QuantumLeap',   role: 'Sniper', kd: 2.28, rank: 'Immortal',  winRate: 67, color: 310 },
    { id: 'p25', name: 'BlackHole',     role: 'Lurker', kd: 1.79, rank: 'Diamond',   winRate: 61, color: 200 },
  ],
  'cyber-wolves': [
    { id: 'p26', name: 'PackAlpha',     role: 'IGL',    kd: 2.02, rank: 'Diamond',   winRate: 64, color: 30  },
    { id: 'p27', name: 'HexByte',       role: 'Entry',  kd: 1.85, rank: 'Diamond',   winRate: 60, color: 250 },
    { id: 'p28', name: 'GridRunner',    role: 'Support',kd: 1.44, rank: 'Platinum',  winRate: 55, color: 180 },
    { id: 'p29', name: 'NanoStrike',    role: 'ATK',    kd: 1.98, rank: 'Diamond',   winRate: 62, color: 330 },
    { id: 'p30', name: 'WireFrame',     role: 'Lurker', kd: 1.63, rank: 'Platinum',  winRate: 52, color: 160 },
  ],
  'phoenix-rise': [
    { id: 'p31', name: 'AshBorn',       role: 'IGL',    kd: 2.30, rank: 'Radiant',   winRate: 69, color: 15  },
    { id: 'p32', name: 'EmberWing',     role: 'Entry',  kd: 2.05, rank: 'Immortal',  winRate: 65, color: 40  },
    { id: 'p33', name: 'CinderBlaze',   role: 'Support',kd: 1.60, rank: 'Immortal',  winRate: 60, color: 25  },
    { id: 'p34', name: 'FlameReaper',   role: 'Sniper', kd: 2.18, rank: 'Radiant',   winRate: 67, color: 355 },
    { id: 'p35', name: 'InfernoX',      role: 'Lurker', kd: 1.88, rank: 'Immortal',  winRate: 62, color: 5   },
  ],
  'thunder-clan': [
    { id: 'p36', name: 'BoltMaster',    role: 'IGL',    kd: 1.88, rank: 'Diamond',   winRate: 61, color: 55  },
    { id: 'p37', name: 'StrikeForce',   role: 'Entry',  kd: 1.70, rank: 'Platinum',  winRate: 57, color: 210 },
    { id: 'p38', name: 'RainMaker',     role: 'Support',kd: 1.34, rank: 'Platinum',  winRate: 52, color: 195 },
    { id: 'p39', name: 'VoltSurge',     role: 'ATK',    kd: 1.80, rank: 'Diamond',   winRate: 59, color: 65  },
    { id: 'p40', name: 'ThunderCrash',  role: 'Lurker', kd: 1.55, rank: 'Gold',      winRate: 50, color: 80  },
  ],
}

/* ─── Tournament Bracket ─────────────────────────────────── */
// Full 8-team single-elimination bracket
export const bracket = {
  quarterFinals: [
    { id: 'qf1', team1: { name: 'Shadow Ops',   key: 'shadow-ops',   score: 13 }, team2: { name: 'Apex Legends', key: 'apex-legends', score: 9  }, winner: 'shadow-ops'  },
    { id: 'qf2', team1: { name: 'Neon Raiders',  key: 'neon-raiders', score: 13 }, team2: { name: 'Viper Squad',  key: 'viper-squad',  score: 11 }, winner: 'neon-raiders' },
    { id: 'qf3', team1: { name: 'Void Walkers',  key: 'void-walkers', score: 13 }, team2: { name: 'Cyber Wolves', key: 'cyber-wolves', score: 7  }, winner: 'void-walkers' },
    { id: 'qf4', team1: { name: 'Phoenix Rise',  key: 'phoenix-rise', score: 13 }, team2: { name: 'Thunder Clan', key: 'thunder-clan', score: 8  }, winner: 'phoenix-rise' },
  ],
  semiFinals: [
    { id: 'sf1', team1: { name: 'Shadow Ops',   key: 'shadow-ops',   score: 13 }, team2: { name: 'Neon Raiders',  key: 'neon-raiders', score: 10 }, winner: 'shadow-ops'  },
    { id: 'sf2', team1: { name: 'Void Walkers', key: 'void-walkers', score: 11 }, team2: { name: 'Phoenix Rise',  key: 'phoenix-rise', score: 13 }, winner: 'phoenix-rise' },
  ],
  finals: [
    { id: 'f1', team1: { name: 'Shadow Ops',  key: 'shadow-ops',   score: null }, team2: { name: 'Phoenix Rise', key: 'phoenix-rise', score: null }, winner: null, live: true },
  ],
}

/* ─── Notifications ──────────────────────────────────────── */
export const notifications = [
  { id: 'n1', type: 'match',  title: 'Shadow Ops won Quarter Final',      time: '2m ago',  read: false },
  { id: 'n2', type: 'clan',   title: 'NightPhantom joined your clan',     time: '12m ago', read: false },
  { id: 'n3', type: 'market', title: 'Your listing sold for 450 NC',      time: '1h ago',  read: true  },
  { id: 'n4', type: 'system', title: 'New season pass now available',     time: '3h ago',  read: true  },
  { id: 'n5', type: 'match',  title: 'Tournament round starts in 1 hour', time: '5h ago',  read: true  },
]

/* ─── Teammates (Matchmaking) ────────────────────────────── */
export const teammates = [
  { id: 't1', name: 'AceVoid',     game: 'Valorant', rank: 'Radiant',   kd: 2.4,  region: 'NA', online: true,  winRate: 72, roles: ['Entry', 'IGL'],       color: 260 },
  { id: 't2', name: 'StormCaller', game: 'CS2',      rank: 'Global',    kd: 1.95, region: 'EU', online: true,  winRate: 65, roles: ['AWPer', 'Lurker'],    color: 195 },
  { id: 't3', name: 'NeonBlade',   game: 'Valorant', rank: 'Immortal',  kd: 1.78, region: 'NA', online: false, winRate: 61, roles: ['Support', 'Entry'],   color: 310 },
  { id: 't4', name: 'GridSpectre', game: 'League',   rank: 'Challenger',kd: null, region: 'KR', online: true,  winRate: 68, roles: ['Mid', 'Jungle'],      color: 50  },
  { id: 't5', name: 'PixelRage',   game: 'CS2',      rank: 'Supreme',   kd: 1.62, region: 'NA', online: true,  winRate: 58, roles: ['Rifler', 'Support'],  color: 20  },
  { id: 't6', name: 'CyberSage',   game: 'League',   rank: 'Master',    kd: null, region: 'EU', online: false, winRate: 63, roles: ['Top', 'Support'],     color: 140 },
]

/* ─── Clan Chat Messages ─────────────────────────────────── */
// `color` is a hue (0–360) used to generate a deterministic avatar background
export const clanMessages = [
  { id: 'c1', user: 'ZenithStrike', color: 260, msg: 'gg ez, see you in the semis',          time: '11:48' },
  { id: 'c2', user: 'NightPhantom', color: 220, msg: 'warmup in 10, everyone on server',      time: '11:52' },
  { id: 'c3', user: 'AshBorn',      color: 15,  msg: 'Phoenix Rise warming up too, watch out',time: '11:55' },
  { id: 'c4', user: 'VoidRunner',   color: 190, msg: 'lets go!! we got this',                 time: '12:01' },
  { id: 'c5', user: 'CryptoAim',    color: 280, msg: 'strats ready, comms locked',            time: '12:03' },
]

/* ─── Rank color map ─────────────────────────────────────── */
export const rankColors = {
  Radiant:    'text-yellow-300',
  Immortal:   'text-purple-400',
  Diamond:    'text-blue-400',
  Platinum:   'text-cyan-400',
  Gold:       'text-yellow-500',
  Global:     'text-red-400',
  Supreme:    'text-orange-400',
  Challenger: 'text-yellow-300',
  Master:     'text-purple-300',
}
