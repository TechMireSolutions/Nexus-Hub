// src/components/ClanChat.jsx — Clan chat feed with live messages
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Hash } from 'lucide-react'
import { clanMessages } from '../data/mockData'

// Returns the first two initials of a username for the avatar
function initials(name) {
  const parts = name.match(/[A-Za-z]/g) || []
  return (parts[0] + (parts[1] || '')).toUpperCase()
}

export default function ClanChat() {
  // Chat state — start with mock history and allow new messages
  const [messages, setMessages]  = useState(clanMessages)
  const [inputValue, setInputValue] = useState('')
  const bottomRef = useRef(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Handle sending a new message
  const handleSend = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    const newMessage = {
      id: `c${Date.now()}`,
      user: 'ZenithStrike',   // Current user
      color: 260,             // ZenithStrike's hue
      msg: trimmed,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => [...prev, newMessage])
    setInputValue('')
  }

  // Allow Enter key to send
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <section className="mb-8">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-6 rounded-full bg-gradient-to-b from-neon-violet to-elec-blue" />
        <h2 className="text-xl font-bold text-text-primary">Clan Chat</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-neon-violet/20 to-transparent" />
        <div className="flex items-center gap-1.5 text-xs text-green-400">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span>5 online</span>
        </div>
      </div>

      <div className="gradient-border p-px rounded-4xl">
        <div className="bg-bg-card rounded-4xl overflow-hidden">
          {/* Channel label */}
          <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5 bg-bg-elevated">
            <Hash size={14} className="text-neon-violet" />
            <span className="text-sm font-semibold text-text-secondary">general-strategy</span>
            <div className="ml-auto flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-text-muted">Live</span>
            </div>
          </div>

          {/* Message feed */}
          <div className="h-72 overflow-y-auto px-5 py-4 flex flex-col gap-3">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => {
                const isOwn = msg.user === 'ZenithStrike'
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, x: isOwn ? 8 : -8 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                    className={`flex items-start gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}
                  >
                    {/* Initials avatar — hue from msg.color */}
                    <div
                      className="w-8 h-8 rounded-xl flex-shrink-0
                                 flex items-center justify-center
                                 text-[10px] font-bold text-white tracking-wide
                                 border border-white/10"
                      style={{
                        background: `linear-gradient(135deg,
                          hsl(${msg.color}, 65%, 35%),
                          hsl(${(msg.color + 40) % 360}, 75%, 52%))`,
                      }}
                    >
                      {initials(msg.user)}
                    </div>
                    <div className={`flex flex-col gap-1 max-w-xs ${isOwn ? 'items-end' : ''}`}>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold ${isOwn ? 'text-neon-violet' : 'text-elec-blue'}`}>
                          {msg.user}
                        </span>
                        <span className="text-[10px] text-text-muted">{msg.time}</span>
                      </div>
                      {/* Message bubble */}
                      <div className={`
                        px-4 py-2.5 rounded-2xl text-sm text-text-primary
                        ${isOwn
                          ? 'bg-neon-violet/20 border border-neon-violet/25 rounded-tr-sm'
                          : 'bg-bg-elevated border border-white/5 rounded-tl-sm'
                        }
                      `}>
                        {msg.msg}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {/* Input row */}
          <div className="px-4 py-3 border-t border-white/5 flex items-center gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a message…"
              aria-label="Chat message input"
              className="
                flex-1 px-4 py-2.5 rounded-2xl bg-bg-elevated
                text-text-primary placeholder:text-text-muted text-sm
                border border-white/5 focus:outline-none focus:border-neon-violet/40
                transition-all duration-300
              "
            />
            <motion.button
              id="chat-send-btn"
              whileHover={{ scale: 1.08, boxShadow: '0 0 16px rgba(139, 92, 246, 0.5)' }}
              whileTap={{ scale: 0.94 }}
              onClick={handleSend}
              aria-label="Send message"
              className="
                w-10 h-10 rounded-2xl bg-neon-violet flex items-center justify-center
                text-white shadow-glow-violet flex-shrink-0 transition-all duration-300
              "
            >
              <Send size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
