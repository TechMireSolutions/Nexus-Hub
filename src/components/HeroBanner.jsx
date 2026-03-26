// src/components/HeroBanner.jsx — Featured tournament hero section with countdown timer
import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Users, ChevronRight, Radio } from 'lucide-react'
import { featuredTournament } from '../data/mockData'

// ── Countdown hook: updates every second ─────────────────────────────
function useCountdown(targetMs) {
  const calc = () => {
    const diff = Math.max(0, targetMs - Date.now())
    return {
      days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [targetMs])
  return time
}

// ── Single countdown digit box ────────────────────────────────────────
function CountBox({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="
        w-16 h-16 rounded-2xl bg-black/40 border border-neon-violet/25
        flex items-center justify-center
        font-mono text-2xl font-bold text-neon-violet text-glow-violet
        shadow-glow-violet
      ">
        {String(value).padStart(2, '0')}
      </div>
      <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-widest text-text-muted">
        {label}
      </span>
    </div>
  )
}

export default function HeroBanner() {
  const { days, hours, minutes, seconds } = useCountdown(featuredTournament.endsInMs)

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 160, damping: 22 }}
      className="
        relative overflow-hidden rounded-4xl p-8 mb-8
        bg-gradient-to-br from-[#1a0a3b] via-[#0d1426] to-[#071628]
        border border-neon-violet/20 shadow-card
      "
    >
      {/* ── Decorative background glow orbs ──────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-4xl">
        <div className="absolute -top-16 -left-16 w-72 h-72 bg-neon-violet/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-10  w-80 h-80 bg-elec-blue/10  rounded-full blur-3xl" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(#8b5cf6 1px, transparent 1px), linear-gradient(90deg, #8b5cf6 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-8">
        {/* ── Left: Tournament info ─────────────────────── */}
        <div className="flex-1">
          {/* Live badge */}
          <div className="flex items-center gap-2 mb-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full
                         bg-red-500/20 border border-red-500/40"
            >
              <Radio size={12} className="text-red-400" />
              <span className="text-red-400 text-xs font-bold tracking-widest uppercase">
                Live
              </span>
            </motion.div>
            <span className="text-text-muted text-sm">{featuredTournament.game}</span>
          </div>

          {/* Tournament name */}
          <h2 className="text-4xl font-extrabold text-text-primary mb-2 leading-tight">
            {featuredTournament.name}
          </h2>

          {/* Meta chips */}
          <div className="flex items-center flex-wrap gap-3 mb-6">
            <Chip icon={Trophy}  label={`${featuredTournament.prize} Prize`} color="violet" />
            <Chip icon={Users}   label={`${featuredTournament.teams} Teams`} color="blue"   />
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl
                            bg-green-500/15 border border-green-500/30">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-medium">
                {featuredTournament.spotsLeft} spots left
              </span>
            </div>
          </div>

          {/* CTA button */}
          <motion.button
            id="hero-join-btn"
            whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(139, 92, 246, 0.6)' }}
            whileTap={{ scale: 0.97 }}
            className="
              flex items-center gap-2 px-7 py-3.5 rounded-2xl
              bg-gradient-to-r from-neon-violet to-elec-blue
              text-white font-bold text-sm shadow-glow-violet
              transition-all duration-300
            "
          >
            Join Now
            <ChevronRight size={18} />
          </motion.button>
        </div>

        {/* ── Right: Countdown widget ───────────────────── */}
        <div className="flex flex-col items-center lg:items-end gap-4">
          <p className="text-text-secondary text-sm font-medium">Tournament starts in</p>
          <div className="flex items-end gap-3">
            <CountBox value={days}    label="Days"    />
            <span className="text-neon-violet font-bold text-xl mb-4">:</span>
            <CountBox value={hours}   label="Hours"   />
            <span className="text-neon-violet font-bold text-xl mb-4">:</span>
            <CountBox value={minutes} label="Mins"    />
            <span className="text-neon-violet font-bold text-xl mb-4">:</span>
            <CountBox value={seconds} label="Secs"    />
          </div>
          <p className="text-text-muted text-xs">
            {featuredTournament.region} · Register before time runs out
          </p>
        </div>
      </div>
    </motion.section>
  )
}

// Small info chip sub-component
function Chip({ icon: Icon, label, color }) {
  const cls = color === 'violet'
    ? 'bg-neon-violet/15 border-neon-violet/30 text-neon-violet'
    : 'bg-elec-blue/15 border-elec-blue/30 text-elec-blue'
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border ${cls}`}>
      <Icon size={13} />
      <span className="text-xs font-semibold">{label}</span>
    </div>
  )
}
