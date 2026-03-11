'use client' // This component uses browser APIs (scroll, state) so must be a Client Component
             // Think of it like adding @rendermode InteractiveWebAssembly in Blazor

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.css'

const links = [
  { href: '#hero',  label: 'Home'  },
  { href: '#about', label: 'About' },
  { href: '#shop',  label: 'Shop'  },
  { href: '#gigs',  label: 'Shows' },
]

export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false)
  const [active,   setActive]   = useState('hero')

  // Highlight nav link based on scroll position
  // Equivalent to the IntersectionObserver in your Blazor initReveal.js
  useEffect(() => {
    const sections  = document.querySelectorAll('section[id]')
    const observer  = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.4 }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect() // cleanup on unmount — like IDisposable in C#
  }, [])

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>ULTIMA</Link>

        <ul className={styles.links}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={active === href.slice(1) ? styles.active : ''}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://open.spotify.com/artist/16covOFVavN0LYXTOcu86z"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          Listen Now
        </a>

        <button
          className={`${styles.hamburger} ${isOpen ? styles.open : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}>
        <ul>
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={() => setIsOpen(false)}>{label}</a>
            </li>
          ))}
          <li>
            <a href="https://open.spotify.com/artist/16covOFVavN0LYXTOcu86z"
               target="_blank" rel="noopener noreferrer"
               onClick={() => setIsOpen(false)}>
              Listen Now
            </a>
          </li>
        </ul>
      </div>

      {isOpen && <div className={styles.backdrop} onClick={() => setIsOpen(false)} />}
    </nav>
  )
}
