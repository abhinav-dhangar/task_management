'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const mockTasks = [
  { title: 'Review design mockups', status: 'done', due: 'Today' },
  { title: 'Update Supabase schema', status: 'in_progress', due: 'Today' },
  { title: 'Write release notes', status: 'todo', due: 'Tomorrow' },
  { title: 'Deploy to production', status: 'todo', due: 'Apr 18' },
]

export default function ManifestoSection() {
  return (
    <section className="bg-black py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-white/30 mb-5">Philosophy</p>
            <h2
              className="font-bold text-white tracking-[-0.04em] leading-[1.05] mb-8"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)' }}
            >
              Built for one.
              <br />
              <span className="text-white/40">Perfected for you.</span>
            </h2>
            <p className="text-white/45 leading-relaxed mb-6">
              Most productivity apps are designed for enterprise teams. Urvashi ke Task is different — 
              it&apos;s built for the solo creator who thinks fast, moves faster, and needs a tool 
              that gets out of the way.
            </p>
            <p className="text-white/30 leading-relaxed text-sm">
              No slack integrations. No permission levels. No noise. 
              Just you and your tasks, in perfect clarity.
            </p>
          </motion.div>

          {/* Task list mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute -inset-4 bg-[#0071e3]/5 rounded-3xl blur-2xl" />
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                <span className="text-white/70 text-sm font-medium">My Tasks</span>
                <span className="text-[#0071e3] text-xs">+ New task</span>
              </div>
              {/* Task rows */}
              <div className="px-6 py-4 space-y-1">
                {mockTasks.map((task, i) => (
                  <motion.div
                    key={task.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 py-3"
                  >
                    <div
                      className={`w-4 h-4 rounded-full border flex-shrink-0 flex items-center justify-center ${
                        task.status === 'done'
                          ? 'bg-[#0071e3] border-[#0071e3]'
                          : task.status === 'in_progress'
                          ? 'border-[#0071e3]/50 bg-[#0071e3]/10'
                          : 'border-white/15'
                      }`}
                    >
                      {task.status === 'done' && <Check className="w-2.5 h-2.5 text-white" />}
                    </div>
                    <span
                      className={`flex-1 text-sm ${
                        task.status === 'done' ? 'text-white/20 line-through' : 'text-white/70'
                      }`}
                    >
                      {task.title}
                    </span>
                    <span className="text-white/20 text-xs">{task.due}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
