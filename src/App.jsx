// src/App.jsx — Root application component for Nexus Hub
// Wires together Sidebar, Topbar, and page-level content with tab navigation
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'

// ── Layout components ─────────────────────────────────────────────────
import Sidebar from './components/Sidebar'
import Topbar  from './components/Topbar'

// ── Feature sections ──────────────────────────────────────────────────
import StatsRow           from './components/StatsRow'
import HeroBanner         from './components/HeroBanner'
import TournamentBracket  from './components/TournamentBracket'
import MatchmakingWidget  from './components/MatchmakingWidget'
import ClanChat           from './components/ClanChat'

// ── Page transition variants ──────────────────────────────────────────
const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0,  transition: { type: 'spring', stiffness: 200, damping: 24 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

// ── Dashboard page — all main sections ───────────────────────────────
function DashboardPage() {
  return (
    <>
      <StatsRow />
      <HeroBanner />
      <TournamentBracket />
      <MatchmakingWidget />
      <ClanChat />
    </>
  )
}

// ── Tournaments page ──────────────────────────────────────────────────
function TournamentsPage() {
  return (
    <>
      <HeroBanner />
      <TournamentBracket />
    </>
  )
}

// ── Clan chat page ────────────────────────────────────────────────────
function ClanPage() {
  return (
    <>
      <StatsRow />
      <ClanChat />
    </>
  )
}

// ── Market page — placeholder ─────────────────────────────────────────
function MarketPage() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <div className="
        w-20 h-20 rounded-3xl bg-gradient-to-br from-neon-violet/30 to-elec-blue/30
        border border-neon-violet/20 flex items-center justify-center mb-6
        shadow-glow-violet
      ">
        {/* Lucide icon — consistent with the rest of the UI */}
        <ShoppingBag size={36} className="text-neon-violet" />
      </div>
      <h2 className="text-2xl font-bold text-text-primary mb-2">Market</h2>
      <p className="text-text-muted text-sm max-w-xs">
        Trade skins, weapon wraps, and in-game items with the Nexus community.
        <br /><span className="text-neon-violet font-semibold">Coming soon.</span>
      </p>
    </div>
  )
}

// ── Page router map ───────────────────────────────────────────────────
const PAGES = {
  dashboard:   DashboardPage,
  tournaments: TournamentsPage,
  clan:        ClanPage,
  market:      MarketPage,
}

// Live ticker items — plain text, no emoji
const tickerItems = [
  'Shadow Ops defeated Apex Legends 13–9 in Quarter Finals',
  'Neon Championship Series — Registration now open',
  'ZenithStrike climbs to #1 on the global leaderboard',
  'Phoenix Rise vs Void Walkers — Grand Finals LIVE',
  'New weapon skin collection now available in the Market',
]

function LiveTicker() {
  const doubled = [...tickerItems, ...tickerItems]
  return (
    <div className="overflow-hidden rounded-2xl bg-bg-elevated border border-white/5 mb-8">
      <div className="flex items-center">
        {/* Label */}
        <div className="flex-shrink-0 px-4 py-2.5 bg-neon-violet/20 border-r border-neon-violet/20">
          <span className="text-xs font-bold text-neon-violet uppercase tracking-widest">
            Live
          </span>
        </div>
        {/* Scrolling text */}
        <div className="flex-1 overflow-hidden py-2.5 px-4">
          <div className="flex gap-12 animate-ticker whitespace-nowrap w-max">
            {doubled.map((item, i) => (
              <span key={i} className="text-xs text-text-secondary font-medium">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const PageComponent = PAGES[activePage] || DashboardPage

  return (
    <div className="min-h-screen bg-bg-deep flex">
      {/* ── Floating Sidebar ─────────────────────────────── */}
      <Sidebar activePage={activePage} onPageChange={setActivePage} />

      {/* ── Main content area ─────────────────────────────── */}
      <main className="flex-1 min-h-screen pl-24 pr-6 pt-6 pb-10 max-w-screen-2xl mx-auto w-full">
        {/* Top navigation bar */}
        <Topbar />

        {/* Scrolling live ticker */}
        <LiveTicker />

        {/* Page content with animated transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <PageComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}
