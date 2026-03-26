// src/components/StatsRow.jsx — At-a-glance stat cards row in the dashboard header
import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Users, Star, TrendingUp } from 'lucide-react'

// Stat cards data (mock)
const stats = [
  { id: 's1', icon: Trophy,     label: 'Active Tournaments', value: '12',   delta: '+3 this week',  color: 'violet' },
  { id: 's2', icon: Users,      label: 'Clan Members',       value: '2,841', delta: '+128 new',      color: 'blue'   },
  { id: 's3', icon: Star,       label: 'Your Rank',          value: '#142',  delta: '↑ 14 places',   color: 'violet' },
  { id: 's4', icon: TrendingUp, label: 'Win Rate',           value: '67%',   delta: '+4% this season', color: 'blue' },
]

// Animation: stagger each card
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200 } },
}

export default function StatsRow() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
    >
      {stats.map(({ id, icon: Icon, label, value, delta, color }) => {
        const accentCls = color === 'violet'
          ? 'text-neon-violet bg-neon-violet/10 shadow-glow-violet border-neon-violet/20'
          : 'text-elec-blue  bg-elec-blue/10  shadow-glow-blue  border-elec-blue/20'
        const textCls   = color === 'violet' ? 'text-neon-violet' : 'text-elec-blue'

        return (
          <motion.div
            key={id}
            variants={cardVariants}
            whileHover={{ y: -4, boxShadow: color === 'violet'
              ? '0 8px 32px rgba(139, 92, 246, 0.2)'
              : '0 8px 32px rgba(6, 182, 212, 0.2)'
            }}
            className="bg-bg-card rounded-3xl p-5 border border-white/5 transition-all duration-300 cursor-default"
          >
            {/* Icon */}
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-4 border ${accentCls}`}>
              <Icon size={18} />
            </div>
            {/* Value */}
            <p className={`text-3xl font-extrabold font-mono mb-1 ${textCls}`}>{value}</p>
            {/* Label */}
            <p className="text-sm text-text-secondary font-medium mb-1">{label}</p>
            {/* Delta badge */}
            <p className="text-xs text-green-400 font-semibold">{delta}</p>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
