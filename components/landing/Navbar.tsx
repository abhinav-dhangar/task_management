'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckSquare, LayoutDashboard, User } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { User as SupabaseUser } from '@supabase/supabase-js'

function UserAvatarBubble({ email }: { email: string }) {
  const initials = email.slice(0, 2).toUpperCase()
  const hue = email.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360
  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-white/20"
      style={{ background: `hsl(${hue}, 65%, 45%)` }}
    >
      {initials}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [userLoaded, setUserLoaded] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setUserLoaded(true)
    })
    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'backdrop-blur-2xl bg-black/70 border-b border-white/6 shadow-[0_1px_40px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-full bg-[#0071e3] flex items-center justify-center group-hover:shadow-[0_0_12px_rgba(0,113,227,0.6)] transition-shadow">
            <CheckSquare className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-semibold text-sm tracking-tight">
            Urvashi ke Task
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: 'Features', href: '#features' },
            { label: 'About', href: '/about' },
            { label: 'Pricing', href: '#pricing' },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
            >
              {label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#0071e3] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Right CTAs — changes based on auth state */}
        <div className="hidden md:flex items-center gap-3">
          {userLoaded && (
            <>
              {user ? (
                // Logged in state
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2"
                >
                  <Link
                    href="/dashboard"
                    id="nav-dashboard-btn"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 border border-white/10"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    Dashboard
                  </Link>
                  <Link href="/profile" id="nav-profile-btn">
                    <UserAvatarBubble email={user.email ?? ''} />
                  </Link>
                </motion.div>
              ) : (
                // Logged out state
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3"
                >
                  <Link
                    href="/login"
                    className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200 px-4"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/signup"
                    className="relative bg-[#0071e3] hover:bg-[#0077f0] text-white text-sm font-medium px-5 py-2 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(0,113,227,0.5)] overflow-hidden group"
                  >
                    <span className="relative z-10">Start for free</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </Link>
                </motion.div>
              )}
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span className={`h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden backdrop-blur-2xl bg-black/80 border-t border-white/10 px-6 py-6 flex flex-col gap-4"
          >
            <Link href="#features" className="text-white/70 text-sm" onClick={() => setMobileOpen(false)}>Features</Link>
            <Link href="/about" className="text-white/70 text-sm" onClick={() => setMobileOpen(false)}>About</Link>
            <Link href="#pricing" className="text-white/70 text-sm" onClick={() => setMobileOpen(false)}>Pricing</Link>
            {user ? (
              <>
                <Link href="/dashboard" className="text-white/70 text-sm flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <Link href="/profile" className="flex items-center gap-3 text-white/70 text-sm" onClick={() => setMobileOpen(false)}>
                  <UserAvatarBubble email={user.email ?? ''} />
                  Profile
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="text-white/70 text-sm" onClick={() => setMobileOpen(false)}>Sign in</Link>
                <Link href="/signup" className="bg-[#0071e3] text-white text-sm font-medium px-5 py-2.5 rounded-full text-center" onClick={() => setMobileOpen(false)}>
                  Start for free
                </Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
