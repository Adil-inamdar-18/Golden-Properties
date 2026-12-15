import { useEffect, useState } from 'react'

export default function SitePreloader() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return undefined
    }

    const startedAt = Date.now()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    let completed = false
    let exitTimer
    let completionTimer
    let fallbackTimer
    let handleLoad
    const progressTimer = window.setInterval(() => {
      setProgress((current) => Math.min(current + Math.max(1, Math.ceil((90 - current) * 0.1)), 90))
    }, 60)

    const finish = () => {
      if (completed) return
      completed = true
      window.clearInterval(progressTimer)
      window.clearTimeout(fallbackTimer)
      window.removeEventListener('load', handleLoad)
      setProgress(100)
      completionTimer = window.setTimeout(() => {
        setLeaving(true)
        document.body.style.overflow = previousOverflow
        exitTimer = window.setTimeout(() => setVisible(false), 520)
      }, Math.max(0, 500 - (Date.now() - startedAt)))
    }

    handleLoad = () => finish()
    fallbackTimer = window.setTimeout(finish, 2200)

    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', handleLoad, { once: true })

    return () => {
      window.clearInterval(progressTimer)
      window.clearTimeout(fallbackTimer)
      window.clearTimeout(completionTimer)
      window.clearTimeout(exitTimer)
      window.removeEventListener('load', handleLoad)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`site-preloader${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite" aria-label="Loading Golden Properties">
      <div className="site-preloader-content">
        <span className="site-preloader-mark" aria-hidden="true">GP</span>
        <p className="site-preloader-brand">GOLDEN PROPERTIES</p>
        <span className="site-preloader-progress-label" aria-hidden="true">{progress}%</span>
        <span className="site-preloader-track" aria-hidden="true">
          <span className="site-preloader-fill" style={{ width: `${progress}%` }} />
        </span>
      </div>
    </div>
  )
}
