"use client"

import type React from "react"

import { SidebarNav } from "@/components/sidebar-nav"
import { useAuth } from "@/context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/")
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <SidebarNav />
      <main className="flex-1 lg:ml-64 bg-background">
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  )
}
