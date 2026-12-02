import { useEffect, useState } from 'react'
import { LoadingContext, type LoadingProviderProps } from './LoadingContext'

export function LoadingProvider({ children, minDurationMs = 1800 }: LoadingProviderProps) {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isReady, setIsReady] = useState<boolean>(false)
  const [progress, setProgress] = useState<number>(0)

  useEffect(() => {
    let isMounted = true
    const startTime = performance.now()

    // 1. Check critical web fonts readiness
    const checkFontsReady = async (): Promise<boolean> => {
      try {
        if (typeof document !== 'undefined' && 'fonts' in document) {
          await document.fonts.ready
        }
        return true
      } catch {
        return true
      }
    }

    // 2. Smooth progress ticker combining asset readiness with minimum duration
    const fontPromise = checkFontsReady()

    const interval = setInterval(async () => {
      if (!isMounted) return

      const elapsed = performance.now() - startTime
      const timeProgress = Math.min(100, Math.floor((elapsed / minDurationMs) * 100))

      setProgress(timeProgress)

      if (timeProgress >= 100) {
        clearInterval(interval)
        await fontPromise
        if (isMounted) {
          setIsReady(true)
        }
      }
    }, 16)

    // 3. Safety failsafe fallback (max 3.5s) to guarantee the app is never stuck
    const failsafeTimer = setTimeout(async () => {
      if (!isMounted) return
      clearInterval(interval)
      setProgress(100)
      setIsReady(true)
    }, 3500)

    return () => {
      isMounted = false
      clearInterval(interval)
      clearTimeout(failsafeTimer)
    }
  }, [minDurationMs])

  const markLoaded = () => {
    setIsLoading(false)
  }

  return (
    <LoadingContext.Provider value={{ isLoading, isReady, progress, markLoaded }}>
      {children}
    </LoadingContext.Provider>
  )
}
