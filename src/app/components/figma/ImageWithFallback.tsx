import React, { useState } from 'react'

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: React.ReactNode
}

export default function ImageWithFallback({ src, alt, fallback, className, ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false)
  if (error || !src) {
    return fallback ? <>{fallback}</> : (
      <div className={`bg-muted flex items-center justify-center ${className}`}>
        <span className="text-muted-foreground text-xs">{alt || 'Image'}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} onError={() => setError(true)} {...props} />
}
