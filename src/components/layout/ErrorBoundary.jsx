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
          <div className="glass flex max-w-md flex-col items-center gap-5 rounded-3xl p-10 text-center shadow-card-hover">
            <p className="font-mono text-5xl font-bold text-gradient">Oops</p>
            <h1 className="font-display text-xl font-semibold text-white">
              Something went wrong
            </h1>
            <p className="text-sm text-white/50">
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
