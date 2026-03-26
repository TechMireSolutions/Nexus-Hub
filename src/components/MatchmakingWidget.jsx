// src/components/MatchmakingWidget.jsx — Find a Teammate section
// Includes filter chips for game, skill-level slider, and teammate cards with skeleton loader
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wifi, WifiOff, Star, Crosshair, Users } from 'lucide-react'
import { teammates, rankColors } from '../data/mockData'

// ── Skill level labels map ─────────────────────────────────────────────
const SKILL_LABELS = ['Any', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Radiant']

// ── Game filter options ────────────────────────────────────────────────
const GAMES = ['All', 'Valorant', 'CS2', 'League']

// ── Skeleton loader for a teammate card ───────────────────────────────
function SkeletonCard() {
  return (
    <div className="rounded-3xl bg-bg-card border border-white/5 p-5 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-2xl bg-bg-elevated" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 bg-bg-elevated rounded-full w-3/4" />
          <div className="h-2.5 bg-bg-elevated rounded-full w-1/2" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[1,2,3].map(i => (
          <div key={i} className="h-14 bg-bg-elevated rounded-xl" />
        ))}
      </div>
    </div>
  )
}

// ── Single teammate card ───────────────────────────────────────────────
function TeammateCard({ player, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 200 }}
      className="gradient-border p-px rounded-3xl"
    >
      <div className="bg-bg-card rounded-3xl p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          {/* Avatar with online indicator */}
          <div className="relative">
            <div className="
              w-11 h-11 rounded-2xl bg-gradient-to-br from-neon-violet/40 to-elec-blue/40
              border border-neon-violet/20 flex items-center justify-center
              text-text-primary font-bold text-sm
            ">
              {player.name.slice(0, 2).toUpperCase()}
            </div>
            {/* Online dot */}
            <div className={`
              absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-bg-card
              ${player.online ? 'bg-green-400' : 'bg-text-muted'}
            `} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <p className="font-bold text-text-primary truncate">{player.name}</p>
              {player.online
                ? <Wifi size={12} className="text-green-400 flex-shrink-0" />
                : <WifiOff size={12} className="text-text-muted flex-shrink-0" />
              }
            </div>
            <p className={`text-xs font-semibold ${rankColors[player.rank] || 'text-text-secondary'}`}>
              {player.rank} · {player.region}
            </p>
          </div>

          {/* Game badge */}
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-neon-violet/15 text-neon-violet border border-neon-violet/20">
            {player.game}
          </span>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {player.kd && (
            <div className="flex flex-col items-center p-2.5 rounded-xl bg-bg-elevated gap-1">
              <Crosshair size={13} className="text-neon-violet" />
              <span className="text-sm font-bold font-mono text-text-primary">{player.kd}</span>
              <span className="text-[9px] text-text-muted uppercase tracking-wide">K/D</span>
            </div>
          )}
          <div className="flex flex-col items-center p-2.5 rounded-xl bg-bg-elevated gap-1">
            <Star size={13} className="text-yellow-400" />
            <span className="text-sm font-bold font-mono text-text-primary">{player.winRate}%</span>
            <span className="text-[9px] text-text-muted uppercase tracking-wide">Win Rate</span>
          </div>
          <div className="flex flex-col items-center p-2.5 rounded-xl bg-bg-elevated gap-1">
            <Users size={13} className="text-elec-blue" />
            <span className="text-sm font-bold text-text-primary">{player.roles.length}</span>
            <span className="text-[9px] text-text-muted uppercase tracking-wide">Roles</span>
          </div>
        </div>

        {/* Roles */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {player.roles.map(role => (
            <span key={role} className="text-[10px] font-semibold px-2.5 py-1 rounded-lg
                                           bg-elec-blue/10 text-elec-blue border border-elec-blue/20">
              {role}
            </span>
          ))}
        </div>

        {/* Invite button */}
        <motion.button
          id={`invite-btn-${player.id}`}
          whileHover={{ scale: 1.02, boxShadow: '0 0 16px rgba(139, 92, 246, 0.4)' }}
          whileTap={{ scale: 0.97 }}
          className="
            w-full py-2.5 rounded-2xl text-sm font-bold
            bg-gradient-to-r from-neon-violet/20 to-elec-blue/20
            text-neon-violet border border-neon-violet/30
            hover:from-neon-violet hover:to-elec-blue hover:text-white
            transition-all duration-300
          "
        >
          Send Invite
        </motion.button>
      </div>
    </motion.div>
  )
}

export default function MatchmakingWidget() {
  const [selectedGame, setSelectedGame] = useState('All')
  const [skillLevel, setSkillLevel] = useState(4)          // Index into SKILL_LABELS
  const [loading, setLoading] = useState(false)

  // Filtered teammate list
  const filtered = teammates.filter(t =>
    (selectedGame === 'All' || t.game === selectedGame)
  )

  // Simulate a loading state when filters change
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(timer)
  }, [selectedGame, skillLevel])

  return (
    <section className="mb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-6 rounded-full bg-gradient-to-b from-elec-blue to-neon-violet" />
        <h2 className="text-xl font-bold text-text-primary">Find a Teammate</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-elec-blue/20 to-transparent" />
        <span className="text-xs text-text-muted">{filtered.length} players online</span>
      </div>

      {/* ── Filters row ─────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        {/* Game filter chips */}
        <div className="flex items-center gap-2">
          {GAMES.map(game => (
            <motion.button
              key={game}
              id={`game-filter-${game.toLowerCase()}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedGame(game)}
              className={`
                px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-300
                ${selectedGame === game
                  ? 'bg-neon-violet text-white shadow-glow-violet'
                  : 'bg-bg-elevated text-text-secondary border border-white/5 hover:border-neon-violet/30 hover:text-neon-violet'
                }
              `}
            >
              {game}
            </motion.button>
          ))}
        </div>

        {/* Skill level slider */}
        <div className="flex-1 flex items-center gap-3 min-w-[200px]">
          <span className="text-xs text-text-muted whitespace-nowrap">Skill:</span>
          <input
            type="range"
            min={0}
            max={SKILL_LABELS.length - 1}
            value={skillLevel}
            onChange={e => setSkillLevel(Number(e.target.value))}
            aria-label="Skill level filter"
            className="flex-1"
          />
          <span className="
            text-xs font-bold min-w-[64px] text-center px-2.5 py-1 rounded-xl
            bg-neon-violet/15 text-neon-violet border border-neon-violet/25
          ">
            {SKILL_LABELS[skillLevel]}
          </span>
        </div>
      </div>

      {/* ── Teammate grid ─────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence mode="wait">
          {loading
            ? // Show 3 skeleton loaders while "fetching"
              [0,1,2].map(i => <SkeletonCard key={`sk-${i}`} />)
            : filtered.map((player, i) => (
                <TeammateCard key={player.id} player={player} index={i} />
              ))
          }
        </AnimatePresence>
        {!loading && filtered.length === 0 && (
          <div className="col-span-3 text-center py-12 text-text-muted">
            No players match this filter. Try a different game.
          </div>
        )}
      </div>
    </section>
  )
}
