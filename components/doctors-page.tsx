"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { type Doctor, doctorAPI } from "@/lib/api"
import { Trash2, Edit2, Plus, Search } from "lucide-react"
import { DoctorFormModal } from "./doctor-form-modal"

export function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null)

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = () => {
    setDoctors(doctorAPI.getAll())
  }

  const filteredDoctors = doctors.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()))

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this doctor?")) {
      doctorAPI.delete(id)
      loadDoctors()
    }
  }

  const handleSave = () => {
    loadDoctors()
    setShowModal(false)
    setEditingDoctor(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Doctors</h1>
        <Button
          onClick={() => {
            setEditingDoctor(null)
            setShowModal(true)
          }}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Doctor
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Search doctors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Specialization</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">{doctor.name}</td>
                  <td className="px-6 py-4">{doctor.specialization}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingDoctor(doctor)
                        setShowModal(true)
                      }}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(doctor.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal */}
      {showModal && (
        <DoctorFormModal
          doctor={editingDoctor || undefined}
          onClose={() => {
            setShowModal(false)
            setEditingDoctor(null)
          }}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
