import { createContext, type ReactNode } from 'react'

export interface LoadingContextValue {
  readonly isLoading: boolean
  readonly isReady: boolean
  readonly progress: number
  readonly markLoaded: () => void
}

export const LoadingContext = createContext<LoadingContextValue>({
  isLoading: true,
  isReady: false,
  progress: 0,
  markLoaded: () => {},
})

export interface LoadingProviderProps {
  readonly children: ReactNode
  readonly minDurationMs?: number
}
