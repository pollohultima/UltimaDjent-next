'use client';
import { useScrollReveal } from '../lib/useScrollReveal';

// Thin wrapper that activates scroll reveal across the whole app
// Add this to layout.jsx wrapping {children}
export default function RevealProvider({ children }) {
  useScrollReveal();
  return <>{children}</>;
}
