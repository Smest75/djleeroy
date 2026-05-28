'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/om-dj-leeroy', label: 'Bli kjent' },
  { href: '/kontakt', label: 'Kontakt' },
]

export default function NavBar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16"
        aria-label="Hovednavigasjon"
      >
        <Link
          href="/"
          className="text-xl font-bold tracking-widest uppercase text-white hover:text-[#c9a227] transition-colors"
          aria-label="DJ Leeroy – til forsiden"
        >
          DJ LEEROY
        </Link>

        {/* Desktop nav */}
        <ul className="hidden sm:flex gap-8 list-none m-0 p-0" role="list">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`text-sm uppercase tracking-wide transition-colors ${
                  pathname === href
                    ? 'text-[#c9a227] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden text-white p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]"
          aria-label={open ? 'Lukk meny' : 'Åpne meny'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Lukk meny' : 'Åpne meny'}</span>
          {open ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="sm:hidden bg-black border-t border-white/10">
          <ul className="flex flex-col list-none m-0 p-0" role="list">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-6 py-4 text-sm uppercase tracking-wide border-b border-white/10 transition-colors ${
                    pathname === href
                      ? 'text-[#c9a227] font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                  aria-current={pathname === href ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
