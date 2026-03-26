// src/components/Topbar.jsx — Top navigation bar with search and notification center
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, User, Wifi, Trophy, ShoppingBag, Info } from 'lucide-react'
import { notifications } from '../data/mockData'

// Map notification type → icon component
const typeIcon = {
  match:  Trophy,
  clan:   User,
  market: ShoppingBag,
  system: Info,
}

// Dropdown animation variants
const dropdownVariants = {
  hidden:  { opacity: 0, y: -8, scale: 0.95 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  exit:    { opacity: 0, y: -8, scale: 0.95, transition: { duration: 0.15 } },
}

export default function Topbar() {
  // Toggle the notification dropdown
  const [notifOpen, setNotifOpen] = useState(false)

  // Count unread notifications
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="flex items-center justify-between gap-4 mb-8">
      {/* ── Left: Page title / greeting ────────────────── */}
      <div>
        <p className="text-text-secondary text-sm font-medium mb-0.5">Welcome back,</p>
        <h1 className="text-2xl font-bold text-text-primary">
          <span className="text-glow-violet text-neon-violet">Nexus</span> Hub
        </h1>
      </div>

      {/* ── Center: Search bar ─────────────────────────── */}
      <div className="flex-1 max-w-md relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          type="text"
          placeholder="Search players, tournaments..."
          aria-label="Global search"
          className="
            w-full pl-10 pr-4 py-2.5 rounded-2xl
            bg-bg-elevated border border-white/5
            text-text-primary placeholder:text-text-muted text-sm
            focus:outline-none focus:border-neon-violet/40 focus:shadow-glow-violet
            transition-all duration-300
          "
        />
      </div>

      {/* ── Right: Ping + Notifications + Avatar ────────── */}
      <div className="flex items-center gap-3">
        {/* Server ping indicator */}
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-bg-elevated border border-white/5">
          <Wifi size={14} className="text-green-400" />
          <span className="text-xs font-mono text-green-400">24ms</span>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <motion.button
            id="notif-btn"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setNotifOpen(prev => !prev)}
            aria-label="Toggle notifications"
            className="
              relative w-10 h-10 rounded-2xl bg-bg-elevated border border-white/5
              flex items-center justify-center text-text-secondary
              hover:text-neon-violet hover:border-neon-violet/30 hover:shadow-glow-violet
              transition-all duration-300
            "
          >
            <Bell size={18} />
            {/* Unread badge */}
            {unreadCount > 0 && (
              <span className="
                absolute -top-1 -right-1 w-5 h-5 rounded-full
                bg-neon-violet text-white text-[10px] font-bold
                flex items-center justify-center shadow-glow-violet animate-pulse
              ">
                {unreadCount}
              </span>
            )}
          </motion.button>

          {/* ── Notification Dropdown ─────────────────── */}
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                key="notif-dropdown"
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="
                  absolute right-0 top-14 w-80
                  glass rounded-3xl border border-neon-violet/15
                  shadow-card overflow-hidden z-50
                "
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
                  <span className="text-sm font-semibold text-text-primary">Notifications</span>
                  <span className="text-xs text-neon-violet font-medium cursor-pointer hover:underline">
                    Mark all read
                  </span>
                </div>

                {/* Notification list */}
                <div className="divide-y divide-white/5">
                  {notifications.map((n, i) => {
                    const Icon = typeIcon[n.type] || Bell
                    return (
                      <motion.div
                        key={n.id}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className={`
                          flex items-start gap-3 px-5 py-3.5 cursor-pointer
                          hover:bg-neon-violet/5 transition-colors duration-200
                          ${!n.read ? 'bg-neon-violet/5' : ''}
                        `}
                      >
                        {/* Icon badge */}
                        <div className="mt-0.5 w-8 h-8 rounded-xl bg-bg-elevated flex items-center justify-center flex-shrink-0">
                          <Icon size={14} className="text-neon-violet" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm leading-snug truncate ${!n.read ? 'text-text-primary font-medium' : 'text-text-secondary'}`}>
                            {n.title}
                          </p>
                          <p className="text-xs text-text-muted mt-0.5">{n.time}</p>
                        </div>
                        {/* Unread dot */}
                        {!n.read && (
                          <div className="mt-2 w-2 h-2 rounded-full bg-neon-violet flex-shrink-0" />
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User avatar */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          className="
            w-10 h-10 rounded-2xl bg-gradient-to-br from-neon-violet to-elec-blue
            flex items-center justify-center cursor-pointer
            shadow-glow-violet font-bold text-white text-sm
          "
        >
          ZS
        </motion.div>
      </div>
    </header>
  )
}
