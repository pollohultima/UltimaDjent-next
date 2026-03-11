'use client'

import { useEffect } from 'react'

// This is a tiny Client Component whose only job is to run
// the IntersectionObserver after the page mounts.
// In Blazor this was initReveal() called from OnAfterRenderAsync.
export default function RevealInit() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      }),
      { threshold: 0.15 }
    )

    document.querySelectorAll('.reveal:not(.visible)')
            .forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Renders nothing — purely a side-effect component
  return null
}
