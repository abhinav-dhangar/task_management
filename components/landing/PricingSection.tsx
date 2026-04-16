'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const planFeatures = [
  'Unlimited tasks',
  'Kanban boards',
  'Calendar view',
  'File attachments (up to 50MB)',
  'Supabase cloud sync',
  'All future features',
]

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-black/30 mb-4">Pricing</p>
          <h2 className="font-bold text-black tracking-[-0.04em]" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Simple pricing.
            <br />
            <span className="text-black/30">No surprises.</span>
          </h2>
        </motion.div>

        {/* Plan card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md mx-auto"
        >
          <div
            className="rounded-3xl p-10 relative overflow-hidden"
            style={{ background: 'black' }}
          >
            {/* Accent glow */}
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #0071e3, transparent 70%)', transform: 'translate(30%, -30%)' }}
            />

            <div className="relative z-10">
              {/* Badge */}
              <span className="inline-block bg-[#0071e3]/20 text-[#0071e3] text-xs font-semibold px-3 py-1 rounded-full mb-6 tracking-wide">
                Free Forever
              </span>

              {/* Price */}
              <div className="mb-2">
                <span className="text-white font-bold text-6xl tracking-[-0.04em]">₹0</span>
                <span className="text-white/30 text-sm ml-2">/month</span>
              </div>
              <p className="text-white/40 text-sm mb-10">Everything you need. Forever.</p>

              {/* Features */}
              <ul className="space-y-3 mb-10">
                {planFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#0071e3] flex-shrink-0" />
                    <span className="text-white/60 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/signup"
                className="block w-full bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold py-3.5 rounded-full text-center text-sm transition-all duration-200 hover:shadow-[0_0_30px_rgba(0,113,227,0.4)]"
              >
                Get started — it&apos;s free
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
