"use client"

import { useEffect, useRef } from 'react'

interface WebGLFixProps {
  children: React.ReactNode
}

export function WebGLFix({ children }: WebGLFixProps) {
  const canvasRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Handle WebGL context loss
    const handleContextLost = (event: Event) => {
      event.preventDefault()
      console.log('WebGL context lost, attempting to restore...')
    }

    const handleContextRestored = () => {
      console.log('WebGL context restored')
    }

    // Add event listeners
    const canvas = canvasRef.current?.querySelector('canvas')
    if (canvas) {
      canvas.addEventListener('webglcontextlost', handleContextLost)
      canvas.addEventListener('webglcontextrestored', handleContextRestored)
    }

    // Cleanup
    return () => {
      if (canvas) {
        canvas.removeEventListener('webglcontextlost', handleContextLost)
        canvas.removeEventListener('webglcontextrestored', handleContextRestored)
      }
    }
  }, [])

  return (
    <div ref={canvasRef} className="w-full h-full">
      {children}
    </div>
  )
}
