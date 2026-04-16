'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Calendar, Shield, LogOut, Camera, Loader2, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import { cn } from '@/lib/utils'

function UserAvatar({ email, size = 'lg' }: { email: string; size?: 'sm' | 'lg' }) {
  const initials = email.slice(0, 2).toUpperCase()
  const hue = email.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360
  const dim = size === 'lg' ? 'w-20 h-20 text-2xl' : 'w-10 h-10 text-sm'
  return (
    <div
      className={cn('rounded-full flex items-center justify-center text-white font-bold', dim)}
      style={{ background: `hsl(${hue}, 65%, 45%)` }}
    >
      {initials}
    </div>
  )
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [savingPassword, setSavingPassword] = useState(false)
  const [passwordSuccess, setPasswordSuccess] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setLoading(false)
    })
  }, [])

  const email = user?.email ?? ''
  const displayName = user?.user_metadata?.full_name || email.split('@')[0] || ''
  const joinedAt = user?.created_at ? format(new Date(user.created_at), 'MMMM d, yyyy') : '—'
  const lastSignIn = user?.last_sign_in_at ? format(new Date(user.last_sign_in_at), 'MMM d, yyyy · h:mm a') : '—'

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault()
    if (newPassword !== confirmPassword) {
      toast.error("Passwords don't match")
      return
    }
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    setSavingPassword(true)
    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setSavingPassword(false)
    if (error) {
      toast.error(error.message)
    } else {
      setPasswordSuccess(true)
      setNewPassword('')
      setConfirmPassword('')
      toast.success('Password updated!')
      setTimeout(() => setPasswordSuccess(false), 3000)
    }
  }

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    toast.success('See you soon!')
    router.push('/')
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-full flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-black/20" />
      </div>
    )
  }

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="px-8 pt-10 pb-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs text-black/30 uppercase tracking-widest mb-1">Account</p>
          <h1 className="text-3xl font-bold text-black tracking-[-0.04em]">Profile</h1>
        </motion.div>
      </div>

      <div className="px-8 pb-12 space-y-5 max-w-2xl">

        {/* Identity card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl overflow-hidden"
          style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 16px' }}
        >
          {/* Banner */}
          <div
            className="h-24 w-full"
            style={{
              background: `linear-gradient(135deg, hsl(${email.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 360}, 60%, 40%) 0%, hsl(${(email.split('').reduce((a, c) => a + c.charCodeAt(0), 0) + 60) % 360}, 55%, 35%) 100%)`,
            }}
          />

          <div className="px-6 pb-6">
            {/* Avatar overlapping banner */}
            <div className="flex items-end justify-between -mt-10 mb-4">
              <div className="relative">
                <UserAvatar email={email} size="lg" />
                <div className="absolute bottom-0 right-0 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer">
                  <Camera className="w-3 h-3 text-black/40" />
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 text-xs text-black/35 hover:text-black/60 transition-colors px-3 py-1.5 rounded-lg hover:bg-black/4"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>

            <h2 className="text-xl font-bold text-black tracking-[-0.03em]">{displayName}</h2>
            <p className="text-sm text-black/40 mt-0.5">{email}</p>
          </div>
        </motion.div>

        {/* Account info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6"
          style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 16px' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider text-black/30 mb-4">
            Account info
          </h3>
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: email },
              { icon: Calendar, label: 'Member since', value: joinedAt },
              { icon: Shield, label: 'Last sign in', value: lastSignIn },
              {
                icon: User,
                label: 'Email verified',
                value: user?.email_confirmed_at ? '✓ Verified' : 'Not verified',
                accent: user?.email_confirmed_at,
              },
            ].map(({ icon: Icon, label, value, accent }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-black/4 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-black/35" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-black/35 mb-0.5">{label}</p>
                  <p className={cn('text-sm font-medium', accent !== undefined ? (accent ? 'text-[#0071e3]' : 'text-black/50') : 'text-black/80')}>
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Change password */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl p-6"
          style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 16px' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider text-black/30 mb-4">
            Change password
          </h3>

          <form onSubmit={handlePasswordChange} className="space-y-3">
            <div>
              <label className="block text-xs text-black/40 mb-1.5">New password</label>
              <input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full text-sm text-black/80 outline-none bg-black/3 rounded-xl px-4 py-3 placeholder-black/20 focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs text-black/40 mb-1.5">Confirm new password</label>
              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="w-full text-sm text-black/80 outline-none bg-black/3 rounded-xl px-4 py-3 placeholder-black/20 focus:ring-2 focus:ring-[#0071e3]/20 transition-all"
              />
            </div>
            <button
              type="submit"
              id="save-password-btn"
              disabled={savingPassword || !newPassword || !confirmPassword}
              className={cn(
                'flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200',
                passwordSuccess
                  ? 'bg-green-500/10 text-green-600'
                  : 'bg-[#0071e3] hover:bg-[#0077f0] text-white disabled:opacity-40'
              )}
            >
              {savingPassword ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : passwordSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Updated!
                </>
              ) : (
                'Update password'
              )}
            </button>
          </form>
        </motion.div>

        {/* Danger zone */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6"
          style={{ boxShadow: 'rgba(0,0,0,0.04) 0 2px 16px' }}
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider text-red-400/70 mb-4">
            Danger zone
          </h3>
          <p className="text-sm text-black/40 mb-4">
            Once you sign out you'll need your credentials to get back in.
          </p>
          <button
            onClick={handleSignOut}
            id="profile-signout-btn"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-red-50 hover:bg-red-100 text-red-500 transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign out of all devices
          </button>
        </motion.div>
      </div>
    </div>
  )
}
