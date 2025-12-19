import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import type { UserDTO } from '@/types/user'
import * as authService from '@/services/authService'
import type { ApiError } from '@/lib/apiError'
import { logout as clearAuthCredentials } from '@/services/authService'

type AuthContextValue = {
  user: UserDTO | null
  isAuthenticated: boolean
  isLoading: boolean
  lastError: ApiError | null
  login: (username: string, password: string) => Promise<void>
  register: (input: {
    name: string
    username: string
    phone: number
    email: string
    password: string
    role: 'ADMIN' | 'MEMBER' | 'ACCOUNTANT'
  }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserDTO | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [lastError, setLastError] = useState<ApiError | null>(null)

  const login = useCallback(async (username: string, password: string) => {
    setIsLoading(true)
    setLastError(null)
    try {
      const result = await authService.login(username, password)
      setUser(result.user)
    } catch (error) {
      setLastError(error as ApiError)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const register = useCallback<AuthContextValue['register']>(async (input) => {
    setIsLoading(true)
    setLastError(null)
    try {
      const result = await authService.register({
        ...input,
        phone: Number(input.phone),
      })
      setUser(result.user)
    } catch (error) {
      setLastError(error as ApiError)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    clearAuthCredentials()
    setUser(null)
    setLastError(null)
  }, [])

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      lastError,
      login,
      register,
      logout,
    }),
    [user, isLoading, lastError, login, register, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}


