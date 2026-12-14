'use client'

import { useEffect } from 'react'

// Shown instead of a blank crash page when something fails to render
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md mx-auto px-6">
        <h1 className="font-heading text-3xl text-foreground mb-4">Something went wrong</h1>
        <p className="text-muted font-body mb-8">
          This page didn&apos;t load properly. Please try again in a moment.
        </p>
        <button
          onClick={reset}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-all font-body"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
