import { createContext, useContext, type Dispatch } from 'react'
import type { AppState } from '../types/cv'
import type { CVAction } from './cvReducer'

interface CVContextValue {
  state: AppState
  dispatch: Dispatch<CVAction>
}

export const CVContext = createContext<CVContextValue | null>(null)

export function useCV() {
  const context = useContext(CVContext)
  if (!context) throw new Error('useCV must be used inside CVProvider')
  return context
}
