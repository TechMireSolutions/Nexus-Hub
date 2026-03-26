// src/components/PlayerDrawer.jsx — Slide-over drawer showing player stats for a team
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sword, Shield, Star, TrendingUp } from 'lucide-react'
import { players, rankColors } from '../data/mockData'

// Drawer slide animation
const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
  exit:    { opacity: 0 },
}
const drawerVariants = {
  hidden:  { x: '100%', opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 280, damping: 28 } },
  exit:    { x: '100%', opacity: 0, transition: { duration: 0.2 } },
}

// ── Stat card within the drawer ───────────────────────────────────────
function StatBadge({ icon: Icon, label, value, color }) {
  return (
    <div className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-bg-deep">
      <Icon size={16} className={color} />
      <span className={`text-xl font-bold font-mono ${color}`}>{value}</span>
      <span className="text-[10px] text-text-muted uppercase tracking-wider">{label}</span>
    </div>
  )
}

// ── Role pill ────────────────────────────────────────────────────────
function RolePill({ role }) {
  const colors = {
    IGL:    'bg-neon-violet/20 text-neon-violet',
    Entry:  'bg-red-500/20     text-red-400',
    Support:'bg-elec-blue/20   text-elec-blue',
    AWPer:  'bg-yellow-500/20  text-yellow-400',
    Lurker: 'bg-purple-500/20  text-purple-400',
    Sniper: 'bg-green-500/20   text-green-400',
    ATK:    'bg-orange-500/20  text-orange-400',
  }
  return (
    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg ${colors[role] || 'bg-white/10 text-text-secondary'}`}>
      {role}
    </span>
  )
}

export default function PlayerDrawer({ teamKey, teamName, onClose }) {
  // Fetch player list for the selected team
  const teamPlayers = players[teamKey] || []

  return (
    <AnimatePresence>
      {teamKey && (
        <>
          {/* ── Backdrop ──────────────────────────────────────────── */}
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* ── Drawer panel ──────────────────────────────────────── */}
          <motion.div
            key="drawer"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              fixed right-0 top-0 h-full w-full max-w-md z-50
              bg-bg-surface border-l border-neon-violet/15
              overflow-y-auto shadow-sidebar
            "
          >
            {/* Drawer header */}
            <div className="sticky top-0 bg-bg-surface/90 backdrop-blur-glass z-10
                            flex items-center justify-between px-6 py-5
                            border-b border-white/5">
              <div>
                <p className="text-xs text-text-muted font-medium uppercase tracking-widest mb-1">
                  Team Roster
                </p>
                <h3 className="text-xl font-bold text-text-primary">{teamName}</h3>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close drawer"
                className="w-9 h-9 rounded-xl bg-bg-elevated border border-white/5
                           flex items-center justify-center text-text-muted
                           hover:text-white hover:border-neon-violet/30 transition-all"
              >
                <X size={18} />
              </motion.button>
            </div>

            {/* Player cards */}
            <div className="p-6 flex flex-col gap-4">
              {teamPlayers.map((player, i) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 200 }}
                  className="gradient-border p-px"
                >
                  <div className="bg-bg-card rounded-3xl p-5">
                    {/* Player header row */}
                    <div className="flex items-center gap-4 mb-4">
                      {/* Initials avatar — color derived from player.color hue */}
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center
                                   text-white font-bold text-sm tracking-wide flex-shrink-0
                                   border border-white/10"
                        style={{
                          background: `linear-gradient(135deg,
                            hsl(${player.color}, 70%, 40%),
                            hsl(${(player.color + 40) % 360}, 80%, 55%))`,
                        }}
                      >
                        {player.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-text-primary">{player.name}</p>
                          <RolePill role={player.role} />
                        </div>
                        <p className={`text-sm font-semibold ${rankColors[player.rank] || 'text-text-secondary'}`}>
                          {player.rank}
                        </p>
                      </div>
                    </div>

                    {/* Stats grid */}
                    <div className="grid grid-cols-3 gap-2">
                      <StatBadge
                        icon={Sword}
                        label="K/D Ratio"
                        value={player.kd.toFixed(2)}
                        color="text-neon-violet"
                      />
                      <StatBadge
                        icon={TrendingUp}
                        label="Win Rate"
                        value={`${player.winRate}%`}
                        color="text-elec-blue"
                      />
                      <StatBadge
                        icon={Star}
                        label="Rank Tier"
                        value={player.rank.slice(0, 3)}
                        color={rankColors[player.rank] || 'text-text-secondary'}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
