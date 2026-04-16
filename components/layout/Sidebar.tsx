'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  ListTodo,
  Kanban,
  CalendarDays,
  FolderOpen,
  CheckSquare,
  LogOut,
  Plus,
  ChevronRight,
  UserCircle2,
} from 'lucide-react'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import type { User } from '@supabase/supabase-js'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/tasks', icon: ListTodo, label: 'My Tasks' },
  { href: '/projects', icon: FolderOpen, label: 'Projects' },
  { href: '/board', icon: Kanban, label: 'Boards' },
  { href: '/calendar', icon: CalendarDays, label: 'Calendar' },
]

function UserAvatar({ email }: { email: string }) {
  const initials = email.slice(0, 2).toUpperCase()
  // Generate a consistent accent color from email
  const hue = email.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360
  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
      style={{ background: `hsl(${hue}, 65%, 45%)` }}
    >
      {initials}
    </div>
  )
}

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success('See you soon!')
    router.push('/')
    router.refresh()
  }

  const email = user?.email ?? ''
  const displayName = user?.user_metadata?.full_name || email.split('@')[0] || 'You'

  return (
    <aside className="w-60 h-full flex flex-col bg-white border-r border-black/5">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-black/5">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#0071e3] flex items-center justify-center flex-shrink-0">
            <CheckSquare className="w-4 h-4 text-white" />
          </div>
          <p className="font-semibold text-black text-sm leading-tight tracking-[-0.01em]">
            Urvashi ke Task
          </p>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive =
            pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                isActive
                  ? 'text-[#0071e3] bg-[#0071e3]/8'
                  : 'text-black/50 hover:text-black/80 hover:bg-black/4'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-[#0071e3]/8 rounded-xl"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                />
              )}
              <Icon
                className={cn(
                  'w-4 h-4 flex-shrink-0 relative z-10',
                  isActive ? 'text-[#0071e3]' : ''
                )}
              />
              <span className="relative z-10">{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* New task shortcut */}
      <div className="px-3 pb-2">
        <Link
          href="/tasks"
          id="sidebar-new-task"
          className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[#0071e3] hover:bg-[#0071e3]/8 transition-all duration-150"
        >
          <Plus className="w-4 h-4" />
          New task
          <ChevronRight className="w-3 h-3 ml-auto opacity-50" />
        </Link>
      </div>

      {/* User profile strip */}
      <div className="px-3 py-3 border-t border-black/5">
        {/* Profile link */}
        <Link
          href="/profile"
          id="sidebar-profile"
          className={cn(
            'flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-150 group mb-1',
            pathname === '/profile'
              ? 'bg-[#0071e3]/8'
              : 'hover:bg-black/4'
          )}
        >
          {email ? (
            <UserAvatar email={email} />
          ) : (
            <UserCircle2 className="w-8 h-8 text-black/20" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-black/80 truncate leading-none mb-0.5">
              {displayName}
            </p>
            <p className="text-[11px] text-black/35 truncate leading-none">{email}</p>
          </div>
          <ChevronRight className="w-3 h-3 text-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
        </Link>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          id="sidebar-signout"
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-xs font-medium text-black/35 hover:text-black/60 hover:bg-black/4 transition-all duration-150"
        >
          <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
