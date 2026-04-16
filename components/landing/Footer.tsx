import Link from 'next/link'
import { CheckSquare } from 'lucide-react'

const footerLinks = {
  Product: ['Features', 'Pricing'],
  Account: ['Sign in', 'Sign up'],
}

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-full bg-[#0071e3] flex items-center justify-center">
                <CheckSquare className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-semibold text-sm">Urvashi ke Task</span>
            </div>
            <p className="text-white/30 text-sm max-w-xs leading-relaxed">
              Your tasks. Your way. No noise.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <p className="text-white/20 text-xs uppercase tracking-widest mb-4">{section}</p>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <Link
                        href={link === 'Sign in' ? '/login' : link === 'Sign up' ? '/signup' : `#${link.toLowerCase()}`}
                        className="text-white/40 hover:text-white text-sm transition-colors duration-200"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">© 2026 Urvashi ke Task. All rights reserved.</p>
          <p className="text-white/15 text-xs">Made with ♡ for Urvashi</p>
        </div>
      </div>
    </footer>
  )
}
