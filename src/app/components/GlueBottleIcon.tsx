import React from 'react'

export default function GlueBottleIcon({ className = '', size = 32 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="11" y="2" width="10" height="6" rx="2" fill="currentColor" opacity="0.7"/>
      <path d="M8 10C8 8.895 8.895 8 10 8H22C23.105 8 24 8.895 24 10V26C24 27.105 23.105 28 22 28H10C8.895 28 8 27.105 8 26V10Z" fill="currentColor"/>
      <rect x="13" y="16" width="6" height="2" rx="1" fill="white" opacity="0.6"/>
      <rect x="14" y="13" width="4" height="8" rx="1" fill="white" opacity="0.3"/>
    </svg>
  )
}
