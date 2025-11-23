"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { type Appointment, appointmentAPI, patientAPI, doctorAPI } from "@/lib/api"
import { Trash2, Plus, Search } from "lucide-react"
import { AppointmentFormModal } from "./appointment-form-modal"

export function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<string>("")
  const [showModal, setShowModal] = useState(false)
  const [editingAppt, setEditingAppt] = useState<Appointment | null>(null)

  useEffect(() => {
    loadAppointments()
  }, [])

  const loadAppointments = () => {
    setAppointments(appointmentAPI.getAll())
  }

  const filteredAppointments = appointments.filter((a) => {
    const patient = patientAPI.getById(a.patientId)
    const doctor = doctorAPI.getById(a.doctorId)
    const matchesSearch =
      patient?.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor?.name.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = !status || a.status === status
    return matchesSearch && matchesStatus
  })

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this appointment?")) {
      appointmentAPI.delete(id)
      loadAppointments()
    }
  }

  const handleSave = () => {
    loadAppointments()
    setShowModal(false)
    setEditingAppt(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Appointments</h1>
        <Button
          onClick={() => {
            setEditingAppt(null)
            setShowModal(true)
          }}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Book Appointment
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search by patient or doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 border border-border rounded-lg bg-background"
        >
          <option value="">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Patient</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Doctor</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Date & Time</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredAppointments.map((appt) => {
                const patient = patientAPI.getById(appt.patientId)
                const doctor = doctorAPI.getById(appt.doctorId)
                return (
                  <tr key={appt.id} className="hover:bg-muted/50">
                    <td className="px-6 py-4">{patient?.name}</td>
                    <td className="px-6 py-4">{doctor?.name}</td>
                    <td className="px-6 py-4">
                      {appt.date} {appt.time}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          appt.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : appt.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {appt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(appt.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal */}
      {showModal && (
        <AppointmentFormModal
          appointment={editingAppt || undefined}
          onClose={() => {
            setShowModal(false)
            setEditingAppt(null)
          }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
