// src/components/Sidebar.jsx — Floating glassmorphism sidebar with nav icons
import React from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Trophy,
  MessageSquare,
  ShoppingBag,
  Zap,
  Settings,
  LogOut,
} from 'lucide-react'

// Navigation items config
const navItems = [
  { id: 'dashboard',    label: 'Dashboard',   icon: LayoutDashboard },
  { id: 'tournaments',  label: 'Tournaments', icon: Trophy          },
  { id: 'clan',         label: 'Clan Chat',   icon: MessageSquare   },
  { id: 'market',       label: 'Market',      icon: ShoppingBag     },
]

// Animation variants for the sidebar slide-in
const sidebarVariants = {
  hidden:  { x: -80, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 260, damping: 26, delay: 0.1 },
  },
}

// Stagger children items
const itemVariants = {
  hidden:  { x: -20, opacity: 0 },
  visible: (i) => ({
    x: 0,
    opacity: 1,
    transition: { delay: 0.2 + i * 0.07, type: 'spring', stiffness: 200 },
  }),
}

export default function Sidebar({ activePage, onPageChange }) {
  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      className="
        fixed left-4 top-1/2 -translate-y-1/2 z-50
        flex flex-col items-center gap-3 py-6 px-3
        glass rounded-3xl shadow-sidebar
        border border-neon-violet/10
      "
    >
      {/* Logo mark */}
      <motion.div
        className="mb-4 w-10 h-10 rounded-2xl bg-gradient-to-br from-neon-violet to-elec-blue
                   flex items-center justify-center shadow-glow-violet"
        whileHover={{ scale: 1.1, rotate: 8 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <Zap size={20} className="text-white" />
      </motion.div>

      {/* Main nav icons */}
      {navItems.map(({ id, label, icon: Icon }, i) => {
        const isActive = activePage === id
        return (
          <motion.button
            key={id}
            custom={i}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onPageChange(id)}
            title={label}
            aria-label={label}
            className={`
              relative w-11 h-11 rounded-2xl flex items-center justify-center
              transition-all duration-300 group
              ${isActive
                ? 'bg-neon-violet/20 text-neon-violet shadow-glow-violet'
                : 'text-text-secondary hover:text-neon-violet hover:bg-neon-violet/10'
              }
            `}
          >
            <Icon size={20} />
            {/* Active indicator dot */}
            {isActive && (
              <motion.div
                layoutId="active-dot"
                className="absolute -right-1 w-2 h-2 rounded-full bg-neon-violet shadow-glow-violet"
              />
            )}
            {/* Tooltip */}
            <span className="
              absolute left-14 bg-bg-elevated text-text-primary text-xs font-medium
              py-1.5 px-3 rounded-xl whitespace-nowrap pointer-events-none
              opacity-0 group-hover:opacity-100 transition-opacity duration-200
              border border-neon-violet/20 shadow-card
            ">
              {label}
            </span>
          </motion.button>
        )
      })}

      {/* Divider */}
      <div className="w-6 h-px bg-neon-violet/20 my-2" />

      {/* Bottom utility icons */}
      {[
        { icon: Settings, label: 'Settings' },
        { icon: LogOut,   label: 'Sign Out' },
      ].map(({ icon: Icon, label }, i) => (
        <motion.button
          key={label}
          title={label}
          aria-label={label}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          className="
            w-11 h-11 rounded-2xl flex items-center justify-center
            text-text-muted hover:text-elec-blue hover:bg-elec-blue/10
            transition-all duration-300 group relative
          "
        >
          <Icon size={18} />
          <span className="
            absolute left-14 bg-bg-elevated text-text-primary text-xs font-medium
            py-1.5 px-3 rounded-xl whitespace-nowrap pointer-events-none
            opacity-0 group-hover:opacity-100 transition-opacity duration-200
            border border-elec-blue/20 shadow-card
          ">
            {label}
          </span>
        </motion.button>
      ))}
    </motion.aside>
  )
}
