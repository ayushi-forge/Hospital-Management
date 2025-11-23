"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { patientAPI, doctorAPI, appointmentAPI, billAPI } from "@/lib/api"
import { formatINRWithSymbol } from "@/lib/currency"
import { Users, Stethoscope, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

export function DashboardPage() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    todayAppointments: 0,
    totalRevenue: 0,
  })

  useEffect(() => {
    const patients = patientAPI.getAll()
    const doctors = doctorAPI.getAll()
    const appointments = appointmentAPI.getAll()
    const bills = billAPI.getAll()

    const today = new Date().toISOString().split("T")[0]
    const todayAppts = appointments.filter((a) => a.date === today).length

    setStats({
      totalPatients: patients.length,
      totalDoctors: doctors.length,
      todayAppointments: todayAppts,
      totalRevenue: bills.reduce((sum, bill) => sum + bill.total, 0),
    })
  }, [])

  const statCards = [
    {
      title: "Total Patients",
      value: stats.totalPatients,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Doctors",
      value: stats.totalDoctors,
      icon: Stethoscope,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments,
      icon: Calendar,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Total Revenue",
      value: formatINRWithSymbol(stats.totalRevenue),
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to Hospital Management System</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/patients?action=add">
            <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">Add New Patient</Button>
          </Link>
          <Link href="/doctors?action=add">
            <Button className="w-full h-12 bg-green-600 hover:bg-green-700">Add New Doctor</Button>
          </Link>
          <Link href="/appointments?action=add">
            <Button className="w-full h-12 bg-orange-600 hover:bg-orange-700">Book Appointment</Button>
          </Link>
        </div>
      </div>

      {/* Recent Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4">Recent Appointments</h3>
          <p className="text-sm text-muted-foreground">Latest appointments will be displayed here</p>
        </Card>

        {/* Revenue Trend */}
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4">Revenue Summary</h3>
          <p className="text-sm text-muted-foreground">Total: {formatINRWithSymbol(stats.totalRevenue)}</p>
        </Card>
      </div>
    </div>
  )
}
