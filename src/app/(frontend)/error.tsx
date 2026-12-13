'use client'

import { useEffect } from 'react'

import { Button, Container } from '@/components/ui'

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  return (
    <Container className="section-y max-w-2xl">
      <h1 className="text-4xl">Something went wrong</h1>
      <p className="mt-4 text-muted">Please try again. If the problem continues, contact us{error.digest ? ` and mention reference ${error.digest}` : ''}.</p>
      <Button className="mt-8" onClick={reset}>Try again</Button>
    </Container>
  )
}
