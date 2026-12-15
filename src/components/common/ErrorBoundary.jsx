import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('Application render error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F7F8FA] px-5 text-center">
          <div className="max-w-md rounded-xl bg-white p-8 shadow-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C9A044]">Something went wrong</p>
            <h1 className="mt-3 text-2xl font-bold text-[#102440]">We could not load this page</h1>
            <p className="mt-3 text-sm leading-6 text-[#707B8C]">Please return home. The rest of the website is still available.</p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="mt-6 rounded-md bg-[#C9A044] px-6 py-3 text-sm font-bold text-white"
            >
              Return Home
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
