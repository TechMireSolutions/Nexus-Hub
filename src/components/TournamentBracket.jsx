// src/components/TournamentBracket.jsx — Interactive bracket: QF → SF → Finals
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Swords } from 'lucide-react'
import { bracket } from '../data/mockData'
import PlayerDrawer from './PlayerDrawer'

// ── Single match card ─────────────────────────────────────────────────
function MatchCard({ match, round, onTeamClick }) {
  const isLive = match.live

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200 }}
      className={`
        relative rounded-2xl overflow-hidden border
        ${isLive
          ? 'border-red-500/40 animate-pulse_glow'
          : 'border-white/8'
        }
        bg-bg-card shadow-card min-w-[200px]
      `}
    >
      {/* Round label */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5 bg-bg-elevated">
        <Swords size={11} className="text-text-muted" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">
          {round}
        </span>
        {isLive && (
          <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-red-400">
            <Flame size={10} /> LIVE
          </span>
        )}
      </div>

      {/* Teams */}
      {[match.team1, match.team2].map((team, i) => {
        const isWinner = match.winner === team.key
        return (
          <motion.button
            key={team.key}
            whileHover={{ backgroundColor: 'rgba(139, 92, 246, 0.08)', x: 2 }}
            onClick={() => onTeamClick(team.key, team.name)}
            className={`
              w-full flex items-center justify-between px-3 py-2.5
              text-left transition-colors duration-200 cursor-pointer
              ${i === 0 ? 'border-b border-white/5' : ''}
              ${isWinner ? 'bg-neon-violet/8' : ''}
            `}
          >
            <div className="flex items-center gap-2.5">
              {/* Winner indicator */}
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                match.winner
                  ? isWinner ? 'bg-neon-violet shadow-glow-violet' : 'bg-white/15'
                  : 'bg-elec-blue/60 animate-pulse'
              }`} />
              <span className={`text-sm font-semibold truncate max-w-[100px] ${
                isWinner ? 'text-neon-violet text-glow-violet' : 'text-text-primary'
              }`}>
                {team.name}
              </span>
            </div>
            {/* Score */}
            <span className={`font-mono text-sm font-bold ${
              isWinner ? 'text-neon-violet' : 'text-text-muted'
            }`}>
              {team.score !== null ? team.score : '—'}
            </span>
          </motion.button>
        )
      })}
    </motion.div>
  )
}

// ── Connecting line between rounds ─────────────────────────────────────
function Connector() {
  return (
    <div className="flex items-center self-stretch w-8 flex-shrink-0">
      <div className="h-full w-full flex flex-col items-center justify-center">
        <div className="flex-1 w-px bg-gradient-to-b from-neon-violet/30 to-transparent" />
        <div className="w-8 h-px bg-neon-violet/30" />
        <div className="flex-1 w-px bg-gradient-to-t from-neon-violet/30 to-transparent" />
      </div>
    </div>
  )
}

export default function TournamentBracket() {
  // State for the player stats drawer
  const [selectedTeam, setSelectedTeam] = useState(null) // { key, name }

  const handleTeamClick = (key, name) => {
    setSelectedTeam({ key, name })
  }

  return (
    <section className="mb-8">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-6 rounded-full bg-gradient-to-b from-neon-violet to-elec-blue" />
        <h2 className="text-xl font-bold text-text-primary">Live Tournament Brackets</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-neon-violet/20 to-transparent" />
        <span className="text-xs text-text-muted font-medium">Click a team for stats →</span>
      </div>

      {/* Bracket canvas — horizontal scroll on small screens */}
      <div className="overflow-x-auto pb-4 -mx-4 px-4">
        <div className="flex items-center gap-0 min-w-[720px]">

          {/* ── Quarter Finals ──────────────────────── */}
          <div className="flex flex-col gap-6">
            {bracket.quarterFinals.map(match => (
              <MatchCard
                key={match.id}
                match={match}
                round="Quarter Final"
                onTeamClick={handleTeamClick}
              />
            ))}
          </div>

          {/* ── Connector ────────────────────────────── */}
          <div className="flex flex-col gap-6 self-stretch">
            <Connector />
            <Connector />
            <Connector />
            <Connector />
          </div>

          {/* ── Semi Finals ──────────────────────────── */}
          <div className="flex flex-col justify-around flex-1 gap-16 py-8">
            {bracket.semiFinals.map(match => (
              <MatchCard
                key={match.id}
                match={match}
                round="Semi Final"
                onTeamClick={handleTeamClick}
              />
            ))}
          </div>

          {/* ── Connector ────────────────────────────── */}
          <div className="flex flex-col gap-0 self-stretch w-8">
            <div className="flex-1 flex flex-col items-center">
              <div className="flex-1" />
              <div className="w-8 h-px bg-gradient-to-r from-neon-violet/30 to-elec-blue/30" />
              <div className="flex-1" />
            </div>
          </div>

          {/* ── Finals ──────────────────────────────── */}
          <div className="flex flex-col justify-center">
            {bracket.finals.map(match => (
              <div key={match.id} className="flex flex-col items-center gap-3">
                <div className="
                  flex items-center gap-2 px-3 py-1.5 rounded-xl
                  bg-gradient-to-r from-neon-violet/20 to-elec-blue/20
                  border border-neon-violet/30
                ">
                  <Flame size={14} className="text-yellow-400" />
                  <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">Grand Finals</span>
                </div>
                <MatchCard
                  match={match}
                  round="Grand Finals"
                  onTeamClick={handleTeamClick}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Player stats slide-over drawer */}
      {selectedTeam && (
        <PlayerDrawer
          teamKey={selectedTeam.key}
          teamName={selectedTeam.name}
          onClose={() => setSelectedTeam(null)}
        />
      )}
    </section>
  )
}
