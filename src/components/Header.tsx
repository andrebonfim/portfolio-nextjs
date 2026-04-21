'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const navItems = [
  { href: '#about',    label: 'sobre' },
  { href: '#projects', label: 'projetos' },
  { href: '#stack',    label: 'stack' },
  { href: '#contact',  label: 'contato' },
]

export default function Header() {
  const [menuOpen, setMenuOpen]       = useState(false)
  const [activeSection, setActive]    = useState('hero')
  const mobileNavRef                  = useRef<HTMLElement>(null)
  const burgerRef                     = useRef<HTMLButtonElement>(null)

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  /* Close mobile menu on outside click */
  useEffect(() => {
    if (!menuOpen) return
    const handler = (e: MouseEvent) => {
      if (
        mobileNavRef.current &&
        burgerRef.current &&
        !mobileNavRef.current.contains(e.target as Node) &&
        !burgerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [menuOpen])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0a]/90 backdrop-blur-sm">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-6 h-14 flex items-center justify-between">

          {/* Logo — prompt style */}
          <Link href="#hero" className="flex items-center gap-2.5 select-none" aria-label="Home">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3 5.5L8.5 9L3 12.5" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="10" y1="12.5" x2="15.5" y2="12.5" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
            </svg>
            <span style={{ fontFamily: 'var(--font-inter), sans-serif', fontSize: 14, fontWeight: 500, letterSpacing: '-0.03em', color: '#d4d4d4' }}>
              andre<span style={{ color: 'var(--accent)' }}>bonfim</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-7">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`nav-link text-sm text-[#a1a1a1]${activeSection === href.slice(1) ? ' active' : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            ref={burgerRef}
            className="sm:hidden flex flex-col gap-[4.5px] cursor-pointer p-1"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className="block w-5 bg-[#888] rounded-sm transition-all duration-200"
              style={{
                height: '1.5px',
                transform: menuOpen ? 'translateY(6px) rotate(45deg)' : undefined,
                background: menuOpen ? '#fff' : undefined,
              }}
            />
            <span
              className="block w-5 bg-[#888] rounded-sm transition-all duration-200"
              style={{ height: '1.5px', opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-5 bg-[#888] rounded-sm transition-all duration-200"
              style={{
                height: '1.5px',
                transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : undefined,
                background: menuOpen ? '#fff' : undefined,
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile nav */}
      {menuOpen && (
        <nav
          ref={mobileNavRef}
          className="fixed top-14 left-0 right-0 bg-[#0a0a0a] border-b border-[#141414] px-6 pt-4 pb-5 z-[49] flex flex-col sm:hidden"
          aria-label="Mobile navigation"
        >
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-[13px] border-b border-[#111] last:border-b-0 text-[15px] text-[#a1a1a1] hover:text-[color:var(--accent)] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}
