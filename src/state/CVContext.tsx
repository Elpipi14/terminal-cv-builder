import { useReducer, type ReactNode } from 'react'
import { cvReducer, initialState } from './cvReducer'
import { CVContext } from './useCV'

export function CVProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cvReducer, initialState)
  return <CVContext value={{ state, dispatch }}>{children}</CVContext>
}
