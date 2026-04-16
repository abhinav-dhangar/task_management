'use client'

import { motion } from 'framer-motion'
import { LayoutList, Kanban, CalendarDays } from 'lucide-react'

const features = [
  {
    icon: LayoutList,
    title: 'Task Studio',
    description: 'Create tasks with rich descriptions and file attachments. Your thoughts, filed instantly. Nothing lost, nothing cluttered.',
  },
  {
    icon: Kanban,
    title: 'Kanban Boards',
    description: 'Drag, drop, done. Visual project flow your way — from idea to shipped. Three columns, infinite clarity.',
  },
  {
    icon: CalendarDays,
    title: 'Calendar View',
    description: 'Deadlines at a glance. Know what\'s due before it\'s overdue. Your month, your pace, no surprises.',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-[#f5f5f7] py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-black/40 mb-4">Features</p>
          <h2 className="font-bold text-black tracking-[-0.04em] leading-[1.05]" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
            Everything you need.
            <br />
            <span className="text-black/35">Nothing more.</span>
          </h2>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group bg-white rounded-2xl p-8 relative overflow-hidden"
              style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 24px' }}
            >
              {/* Hover accent */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0071e3]/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

              <div className="w-11 h-11 rounded-xl bg-black flex items-center justify-center mb-6">
                <feature.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-semibold text-black text-lg tracking-[-0.02em] mb-3">{feature.title}</h3>
              <p className="text-black/50 leading-relaxed text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
