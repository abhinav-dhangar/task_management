'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'

export default function VerifiedPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.08]"
          style={{ background: 'radial-gradient(circle, #0071e3 0%, transparent 70%)' }}
        />
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] w-[500px] opacity-0"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0,113,227,0.5), transparent)',
              top: `${25 + i * 25}%`,
              left: '-10%',
              transform: 'rotate(-10deg)',
              animation: `beam-move ${5 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`,
            }}
          />
        ))}
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-md mx-auto">
        {/* Success icon with ring animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative inline-flex items-center justify-center mb-10"
        >
          {/* Outer pulse rings */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0.4 }}
              animate={{ scale: 1.5 + i * 0.3, opacity: 0 }}
              transition={{
                duration: 1.8,
                delay: i * 0.3,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="absolute w-16 h-16 rounded-full border border-[#0071e3]/40"
            />
          ))}

          {/* Icon container */}
          <div className="relative w-20 h-20 rounded-full bg-[#0071e3]/15 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-[#0071e3]/20 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#0071e3]" />
            </div>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/50 text-xs font-medium mb-6 tracking-widest uppercase">
            <Sparkles className="w-3 h-3 text-[#0071e3]" />
            Email verified
          </div>

          <h1 className="text-white font-bold tracking-[-0.05em] leading-[1.04] mb-4"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
            You&apos;re all set.
          </h1>

          <p className="text-white/40 text-base leading-relaxed mb-10 max-w-xs mx-auto">
            Your account is verified and ready to go. Start organizing your world.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <Link
            href="/login"
            id="verified-go-to-signin"
            className="group inline-flex items-center gap-2.5 bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,113,227,0.5)] text-sm"
          >
            Sign in to your workspace
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href="/"
            className="text-white/25 text-xs hover:text-white/50 transition-colors"
          >
            Back to home
          </Link>
        </motion.div>

        {/* What awaits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-4"
        >
          {[
            { emoji: '✓', label: 'Tasks' },
            { emoji: '⬛', label: 'Boards' },
            { emoji: '📅', label: 'Calendar' },
          ].map(({ emoji, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 py-4 rounded-xl border border-white/5 bg-white/[0.02]">
              <span className="text-lg">{emoji}</span>
              <span className="text-white/25 text-xs font-medium">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
