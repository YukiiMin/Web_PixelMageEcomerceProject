import { getCookie, removeToken } from '@/lib/auth-utils'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Role = 'CUSTOMER' | 'ADMIN' | 'STAFF'

export interface UserProfile {
  accountId: number
  email: string
  firstName: string
  lastName: string
  roles: Role[]
  imageUrl?: string
}

interface AuthState {
  user: UserProfile | null
  isAuthenticated: boolean
  setUser: (user: UserProfile | null) => void
  logout: () => void
  checkAuth: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
        }),

      logout: () => {
        removeToken()
        set({ user: null, isAuthenticated: false })
      },

      checkAuth: () => {
        // Quick check client-side
        const token = getCookie('pm_token')
        if (!token) {
          set({ user: null, isAuthenticated: false })
          return false
        }
        return get().isAuthenticated
      },
    }),
    {
      name: 'pm-auth-storage', // Tên key trong localStorage
    }
  )
)
