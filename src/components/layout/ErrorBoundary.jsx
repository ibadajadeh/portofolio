import { Component } from 'react'
import Button from '../ui/Button'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background px-5">
          <div className="flex max-w-md flex-col items-center gap-5 rounded-3xl border border-line bg-surface p-10 text-center shadow-card">
            <p className="font-mono text-5xl font-bold text-primary">Oops</p>
            <h1 className="font-display text-xl font-bold text-ink">
              Something went wrong
            </h1>
            <p className="text-sm text-muted">
              An unexpected error occurred. Please reload the page.
            </p>
            <Button onClick={() => window.location.reload()}>Reload</Button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
