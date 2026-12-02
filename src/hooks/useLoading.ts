import { useContext } from 'react'
import { LoadingContext, type LoadingContextValue } from '../context/LoadingContext'

export function useLoading(): LoadingContextValue {
  return useContext(LoadingContext)
}
