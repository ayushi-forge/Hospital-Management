"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { authAPI } from "@/lib/api"

interface User {
  email: string
  role: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  signup: (email: string, password: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = authAPI.getUser()
    setUser(savedUser)
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    const success = authAPI.login(email, password)
    if (success) {
      const user = authAPI.getUser()
      setUser(user)
    }
    return success
  }

  const signup = async (email: string, password: string) => {
    const success = authAPI.signup(email, password)
    if (success) {
      const user = authAPI.getUser()
      setUser(user)
    }
    return success
  }

  const logout = () => {
    authAPI.logout()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, loading, login, logout, signup }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
