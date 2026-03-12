'use client'; // This component uses useState — must be a Client Component
// In Blazor terms: @code { private bool isOpen; } → useState(false)

import { useState, useEffect } from 'react';
import styles from './Nav.module.css';

const links = [
  { label: 'Home',  href: '#hero'  },
  { label: 'About', href: '#about' },
  { label: 'Shop',  href: '#shop'  },
  { label: 'Shows', href: '#gigs'  },
];

export default function Nav() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [active,   setActive]   = useState('hero');

  // Track active section on scroll — same IntersectionObserver logic as before
  useEffect(() => {
    const sections  = document.querySelectorAll('section[id]');
    const observer  = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect(); // cleanup — like IDisposable in C#
  }, []);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
          {/*<a className={styles.logo} href="/">*/}
          {/*    <img*/}
          {/*        src="/images/UltimaWhite.png"*/}
          {/*        alt="Ultima"*/}
          {/*        className={styles.logoImg}*/}
          {/*    />*/}
          {/*</a>*/}

        <ul className={styles.links}>
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={active === l.href.slice(1) ? styles.active : ''}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://open.spotify.com/artist/16covOFVavN0LYXTOcu86z"
          target="_blank"
          rel="noreferrer"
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
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setIsOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          href="https://open.spotify.com/artist/16covOFVavN0LYXTOcu86z"
          target="_blank" rel="noreferrer"
          onClick={() => setIsOpen(false)}
        >
          Listen Now
        </a>
      </div>

      {isOpen && (
        <div className={styles.backdrop} onClick={() => setIsOpen(false)} />
      )}
    </nav>
  );
}
