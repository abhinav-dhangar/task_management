'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Zap, Shield, Clock } from 'lucide-react'

const floatingTasks = [
  { title: 'Complete MCA project submission', status: 'done', x: '10%', y: '20%', delay: 0 },
  { title: 'Review Supabase schema design', status: 'progress', x: '65%', y: '15%', delay: 0.3 },
  { title: 'Push v2.0 to production', status: 'todo', x: '75%', y: '65%', delay: 0.6 },
  { title: 'Update portfolio with new project', status: 'done', x: '5%', y: '70%', delay: 0.9 },
]

const stats = [
  { icon: Zap, value: '10x', label: 'Faster planning' },
  { icon: CheckCircle2, value: '100%', label: 'Task clarity' },
  { icon: Shield, value: 'Zero', label: 'Distractions' },
  { icon: Clock, value: '∞', label: 'Projects' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Rich background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Main glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-[900px] h-[900px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,113,227,0.12) 0%, transparent 65%)' }}
        />
        {/* Secondary glow */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(100,50,255,0.06) 0%, transparent 70%)' }}
        />
        {/* Animated beams */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-[1px] w-[700px] opacity-0"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(0,113,227,0.35), transparent)',
              top: `${15 + i * 17}%`,
              left: '-20%',
              transform: 'rotate(-12deg)',
              animation: `beam-move ${7 + i * 1.3}s ease-in-out infinite`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}
        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Floating task cards (decorative) */}
        {floatingTasks.map((task, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ delay: 1.2 + task.delay, duration: 0.8 }}
            className="absolute hidden xl:block"
            style={{ left: task.x, top: task.y }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4 + i, ease: 'easeInOut', delay: i * 0.5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/8 rounded-xl px-4 py-2.5 flex items-center gap-2.5 whitespace-nowrap"
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                task.status === 'done' ? 'bg-[#0071e3]' : task.status === 'progress' ? 'bg-yellow-400' : 'bg-white/20'
              }`} />
              <span className={`text-xs font-medium ${task.status === 'done' ? 'text-white/30 line-through' : 'text-white/60'}`}>
                {task.title}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#0071e3]/30 bg-[#0071e3]/10 text-[#5ba5ff] text-xs font-medium mb-10 tracking-widest uppercase"
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 rounded-full bg-[#0071e3]"
          />
          Your personal task sanctuary
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold leading-[1.02] tracking-[-0.05em] mb-6"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
        >
          <span className="text-white">Urvashi ke</span>
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(135deg, #0071e3 0%, #5ba5ff 50%, #a78bfa 100%)' }}
          >
            Task
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-white/45 text-lg md:text-xl font-light max-w-sm mx-auto mb-14 leading-relaxed tracking-[-0.01em]"
        >
          Your tasks. Your way.<br />No noise. Just flow.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <Link
            href="/signup"
            id="hero-cta-signup"
            className="group relative inline-flex items-center gap-2 bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,113,227,0.55)] text-sm overflow-hidden"
          >
            <span className="relative z-10">Get started — it&apos;s free</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white/80 font-medium px-6 py-4 rounded-full border border-white/8 hover:border-white/20 transition-all duration-300 text-sm backdrop-blur-sm"
          >
            See how it works
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-2xl mx-auto"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2 py-4 px-3 rounded-2xl border border-white/6 bg-white/[0.02] backdrop-blur-sm">
              <Icon className="w-4 h-4 text-[#0071e3]" />
              <span className="text-white font-bold text-xl tracking-[-0.03em]">{value}</span>
              <span className="text-white/30 text-xs">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* App preview mockup */}
      <motion.div
        initial={{ opacity: 0, y: 70, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-6 max-w-4xl w-full"
      >
        {/* Glow behind mockup */}
        <div
          className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl"
          style={{ background: 'linear-gradient(135deg, #0071e3, #a78bfa)' }}
        />
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: '#0d0d0d',
            boxShadow: '0 40px 120px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.07)',
          }}
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-green-500/70" />
            <div className="flex-1 mx-4 h-5 rounded-full bg-white/5 flex items-center px-3">
              <span className="text-white/20 text-xs">urvashi.tasks/dashboard</span>
            </div>
          </div>
          {/* App content */}
          <div className="flex h-72">
            {/* Sidebar */}
            <div className="w-48 border-r border-white/5 p-4 flex flex-col gap-1">
              <div className="flex items-center gap-2 px-2 py-1.5 mb-3">
                <div className="w-5 h-5 rounded-full bg-[#0071e3]" />
                <span className="text-white/50 text-xs font-medium">Urvashi ke Task</span>
              </div>
              {['Dashboard', 'My Tasks', 'Board', 'Calendar'].map((item, i) => (
                <div
                  key={item}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all ${
                    i === 1
                      ? 'bg-[#0071e3]/20 text-[#0071e3]'
                      : 'text-white/25 hover:text-white/50'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${i === 1 ? 'bg-[#0071e3]' : 'bg-white/10'}`} />
                  {item}
                </div>
              ))}
              {/* User at bottom */}
              <div className="mt-auto flex items-center gap-2 px-2">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-[9px] font-bold">US</div>
                <div>
                  <div className="text-white/40 text-[10px] font-medium">Urvashi</div>
                  <div className="text-white/20 text-[9px]">Online</div>
                </div>
              </div>
            </div>
            {/* Main content */}
            <div className="flex-1 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-white/20 text-[10px] uppercase tracking-widest mb-1">Today · April 16</div>
                  <div className="text-white/70 text-base font-semibold tracking-[-0.02em]">My Tasks</div>
                </div>
                <div className="bg-[#0071e3] text-white text-[10px] font-semibold px-3 py-1.5 rounded-full">+ New task</div>
              </div>
              {[
                { title: 'Design new landing page', tag: 'Design', done: true },
                { title: 'Set up Supabase database', tag: 'Backend', done: true },
                { title: 'Build Kanban board component', tag: 'Dev', done: false },
                { title: 'Write project documentation', tag: 'Docs', done: false },
              ].map((task, i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/4 last:border-0">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                    task.done ? 'bg-[#0071e3] border-[#0071e3]' : 'border-white/15'
                  }`}>
                    {task.done && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                  <span className={`text-xs flex-1 ${task.done ? 'text-white/20 line-through' : 'text-white/65'}`}>
                    {task.title}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/25">{task.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="relative z-10 mt-16 flex flex-col items-center gap-2 pb-12"
      >
        <span className="text-white/20 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  )
}
