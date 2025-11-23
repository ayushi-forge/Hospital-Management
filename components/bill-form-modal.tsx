"use client"

import type React from "react"
import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { billAPI, patientAPI } from "@/lib/api"
import { formatINRWithSymbol } from "@/lib/currency"

interface BillFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: () => void
}

export function BillFormModal({ isOpen, onClose, onSave }: BillFormModalProps) {
  const [formData, setFormData] = useState({
    patientId: "",
    doctorFee: 0,
    medicineFee: 0,
  })
  const [patients, setPatients] = useState(patientAPI.getAll())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      if (!formData.patientId || formData.doctorFee < 0 || formData.medicineFee < 0) {
        setError("Please fill all fields correctly")
        return
      }

      billAPI.create({
        patientId: formData.patientId,
        doctorFee: formData.doctorFee,
        medicineFee: formData.medicineFee,
      })

      onSave()
    } catch (err) {
      setError("Failed to generate bill")
    } finally {
      setLoading(false)
    }
  }

  const total = formData.doctorFee + formData.medicineFee

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Generate Bill</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="text-sm text-red-600 bg-red-50 p-2 rounded">{error}</div>}

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Patient</label>
            <select
              value={formData.patientId}
              onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
              required
            >
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3 bg-muted/50 p-4 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Doctor Fee</label>
              <div className="flex items-center">
                <span className="text-foreground">₹</span>
                <Input
                  type="number"
                  step="1"
                  value={formData.doctorFee}
                  onChange={(e) => setFormData({ ...formData, doctorFee: Number.parseInt(e.target.value) || 0 })}
                  placeholder="0"
                  className="ml-2"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Medicine Fee</label>
              <div className="flex items-center">
                <span className="text-foreground">₹</span>
                <Input
                  type="number"
                  step="1"
                  value={formData.medicineFee}
                  onChange={(e) => setFormData({ ...formData, medicineFee: Number.parseInt(e.target.value) || 0 })}
                  placeholder="0"
                  className="ml-2"
                />
              </div>
            </div>

            <div className="border-t border-border pt-3 mt-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-foreground">Total:</span>
                <span className="text-lg font-bold text-primary">{formatINRWithSymbol(total)}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={loading}>
              {loading ? "Generating..." : "Generate Bill"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
