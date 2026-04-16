'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  GitFork,
  Globe,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  Code2,
  ArrowRight,
} from 'lucide-react'
import Image from 'next/image'

const skills = {
  'Languages': ['C', 'Python', 'Core Java', 'JavaScript'],
  'Web Dev': ['HTML5', 'CSS3', 'React.js', 'Node.js', 'REST APIs'],
  'Database': ['SQL', 'MongoDB'],
  'Tools': ['VS Code', 'Postman', 'GitHub'],
  'Concepts': ['DSA', 'Operating Systems', 'Computer Networks', 'OOPs'],
}

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Pranveer Singh Institute of Technology, Kanpur',
    period: 'Sep 2024 – Present',
    cgpa: '8.3',
    current: true,
  },
  {
    degree: 'Bachelor of Science (B.Sc.)',
    institution: 'Chhatrapati Shahu Ji Maharaj University, Kanpur',
    period: 'Aug 2021 – Jul 2024',
    cgpa: '8.81',
    current: false,
  },
]

const projects = [
  {
    name: 'Urvashi ke Task',
    description: 'Full-stack personal task management app with Kanban boards, calendar views, file attachments, and Supabase auth.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'TailwindCSS', 'Framer Motion'],
    current: true,
  },
  {
    name: 'Task Management App',
    description: 'MERN stack application with user authentication and CRUD functionality. Designed REST APIs and built a responsive UI.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'TailwindCSS'],
    current: false,
  },
  {
    name: 'Portfolio Website',
    description: 'Personal portfolio showcasing projects and skills with smooth animations and SEO optimization.',
    stack: ['Next.js', 'TailwindCSS', 'Framer Motion'],
    current: false,
  },
]

const certifications = [
  { title: 'OOPs Programming using Python', issuer: 'Infosys Springboard', year: '2024' },
  { title: 'Full Stack Developer using MERN', issuer: 'AiZone Bootcamp', year: '2025' },
  { title: 'Programming in Java', issuer: 'NPTEL', badge: 'Elite' },
  { title: 'Cyber Job Simulation', issuer: 'Deloitte' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: 'easeOut' as const },
  }),
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ background: 'radial-gradient(ellipse at 60% 50%, #0071e3, transparent 60%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row items-center md:items-start gap-10"
          >
            {/* Photo */}
            <div className="relative flex-shrink-0">
              {/* Glow ring */}
              <div
                className="absolute -inset-1 rounded-full opacity-60 blur-md"
                style={{ background: 'linear-gradient(135deg, #0071e3, #a78bfa)' }}
              />
              <div className="relative w-36 h-36 rounded-full overflow-hidden ring-2 ring-white/10">
                {/* Replace /urvashi.jpg with the actual photo file placed in /public/ */}
                <Image
                  src="/urvashi.jpg"
                  alt="Urvashi Sachan"
                  width={144}
                  height={144}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    // Fallback: show initials if photo not found
                    e.currentTarget.style.display = 'none'
                  }}
                />
                {/* Fallback initials (shown until photo is added) */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-4xl font-bold">
                  US
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="text-center md:text-left">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0071e3]/15 border border-[#0071e3]/30 text-[#5ba5ff] text-xs font-medium mb-4 tracking-wider"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3] animate-pulse" />
                MCA Student · Full-Stack Developer
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.04em] mb-2">Urvashi Sachan</h1>
              <div className="flex items-center gap-1.5 justify-center md:justify-start text-white/40 text-sm mb-5">
                <MapPin className="w-3.5 h-3.5" />
                Kanpur, Uttar Pradesh, India
              </div>
              <p className="text-white/50 text-base leading-relaxed max-w-lg mb-6">
                Motivated MCA fresher with a strong foundation in computer science and full-stack web development.
                Skilled in frontend development and UI design, with good command over Data Structures and Algorithms.
                Currently building scalable web applications and exploring backend architecture.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <a
                  href="mailto:urvashisachaninspire@gmail.com"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/6 hover:bg-white/10 border border-white/8 text-white/60 hover:text-white text-sm transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/6 hover:bg-white/10 border border-white/8 text-white/60 hover:text-white text-sm transition-all"
                >
                  <Globe className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/6 hover:bg-white/10 border border-white/8 text-white/60 hover:text-white text-sm transition-all"
                >
                  <GitFork className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content sections */}
      <div className="max-w-5xl mx-auto px-6 pb-24 space-y-16">

        {/* Skills */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          custom={0}
          variants={fadeUp}
        >
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-5 h-5 text-[#0071e3]" />
            <h2 className="text-xl font-bold tracking-[-0.03em]">Skills</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(skills).map(([category, items], i) => (
              <motion.div
                key={category}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl p-5 border border-white/7"
                style={{ background: 'rgba(255,255,255,0.025)' }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-[#0071e3] mb-3">{category}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-white/60 border border-white/6">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          custom={0}
          variants={fadeUp}
        >
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-5 h-5 text-[#0071e3]" />
            <h2 className="text-xl font-bold tracking-[-0.03em]">Education</h2>
          </div>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="relative rounded-2xl p-6 border border-white/7 overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.025)' }}
              >
                {edu.current && (
                  <div className="absolute top-4 right-4 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#0071e3]/20 text-[#5ba5ff] border border-[#0071e3]/30">
                    Current
                  </div>
                )}
                <p className="font-semibold text-white mb-1">{edu.degree}</p>
                <p className="text-white/45 text-sm mb-3">{edu.institution}</p>
                <div className="flex items-center gap-4 text-xs text-white/30">
                  <span>{edu.period}</span>
                  <span>·</span>
                  <span>CGPA: <span className="text-[#0071e3] font-semibold">{edu.cgpa}</span></span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          custom={0}
          variants={fadeUp}
        >
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-5 h-5 text-[#0071e3]" />
            <h2 className="text-xl font-bold tracking-[-0.03em]">Projects</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="group relative rounded-2xl p-6 border border-white/7 hover:border-[#0071e3]/30 transition-all duration-300 overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.025)' }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,113,227,0.08), transparent 70%)' }}
                />
                {project.current && (
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#0071e3]/15 text-[#5ba5ff] border border-[#0071e3]/25 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0071e3] animate-pulse" />
                    This app!
                  </div>
                )}
                <h3 className="font-semibold text-white mb-2 tracking-[-0.02em]">{project.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="text-[10px] px-2 py-0.5 rounded-full bg-white/4 text-white/35 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          custom={0}
          variants={fadeUp}
        >
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-[#0071e3]" />
            <h2 className="text-xl font-bold tracking-[-0.03em]">Certifications</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-start gap-4 rounded-xl p-4 border border-white/7"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <div className="w-8 h-8 rounded-lg bg-[#0071e3]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Award className="w-4 h-4 text-[#0071e3]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80 leading-snug">{cert.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-white/35">{cert.issuer}</p>
                    {cert.badge && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/15 text-yellow-400/80 font-semibold">
                        {cert.badge}
                      </span>
                    )}
                    {cert.year && <span className="text-[10px] text-white/25">· {cert.year}</span>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-8"
        >
          <p className="text-white/30 text-sm mb-4">Built this entire app as a personal project ✨</p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-[#0071e3] hover:bg-[#0077f0] text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,113,227,0.5)] text-sm"
          >
            Try Urvashi ke Task
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
