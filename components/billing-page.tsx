"use client";

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { type Bill, billAPI, patientAPI } from "@/lib/api"
import { formatINRWithSymbol } from "@/lib/currency"
import { Plus } from "lucide-react"
import { BillFormModal } from "./bill-form-modal"

export function BillingPage() {
  const [bills, setBills] = useState<Bill[]>([])
  const [showModal, setShowModal] = useState(false)
  const [totalRevenue, setTotalRevenue] = useState(0)

  useEffect(() => {
    loadBills()
  }, [])

  const loadBills = () => {
    const allBills = billAPI.getAll()
    setBills(allBills)
    setTotalRevenue(allBills.reduce((sum, bill) => sum + bill.total, 0))
  }

  const handleSave = () => {
    loadBills()
    setShowModal(false)
  }

  const handlePrint = (bill: Bill) => {
    const patient = patientAPI.getById(bill.patientId)
    const printWindow = window.open("", "", "width=800,height=600")
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Bill ${bill.id}</title>
            <style>
              body { font-family: Arial; margin: 20px; }
              .invoice { max-width: 600px; margin: 0 auto; }
              .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
              .details { margin: 20px 0; }
              .detail-row { display: flex; justify-content: space-between; margin: 10px 0; }
              .total { font-weight: bold; font-size: 18px; margin-top: 20px; padding-top: 20px; border-top: 2px solid #333; }
            </style>
          </head>
          <body>
            <div class="invoice">
              <div class="header">
                <h1>MediCare Hub</h1>
                <p>Invoice #${bill.id}</p>
              </div>
              <div class="details">
                <div class="detail-row">
                  <span>Patient:</span>
                  <span>${patient?.name || "N/A"}</span>
                </div>
                <div class="detail-row">
                  <span>Doctor Fee:</span>
                  <span>₹${bill.doctorFee.toLocaleString("en-IN")}</span>
                </div>
                <div class="detail-row">
                  <span>Medicine Fee:</span>
                  <span>₹${bill.medicineFee.toLocaleString("en-IN")}</span>
                </div>
                <div class="detail-row total">
                  <span>Total Amount:</span>
                  <span>₹${bill.total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">बिलिंग (Billing)</h1>
        <Button onClick={() => setShowModal(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Generate Bill
        </Button>
      </div>

      {/* Revenue Summary */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
            <p className="text-4xl font-bold text-primary">{formatINRWithSymbol(totalRevenue)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Bills Generated</p>
            <p className="text-3xl font-bold">{bills.length}</p>
          </div>
        </div>
      </Card>

      {/* Bills Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Bill ID</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Patient</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Doctor Fee</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Medicine Fee</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Total</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bills.map((bill) => {
                const patient = patientAPI.getById(bill.patientId)
                return (
                  <tr key={bill.id} className="hover:bg-muted/50">
                    <td className="px-6 py-4 font-mono text-sm">{bill.id}</td>
                    <td className="px-6 py-4">{patient?.name}</td>
                    <td className="px-6 py-4">{formatINRWithSymbol(bill.doctorFee)}</td>
                    <td className="px-6 py-4">{formatINRWithSymbol(bill.medicineFee)}</td>
                    <td className="px-6 py-4 font-bold">{formatINRWithSymbol(bill.total)}</td>
                    <td className="px-6 py-4">
                      <Button size="sm" variant="outline" onClick={() => handlePrint(bill)}>
                        Print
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
      {showModal && <BillFormModal onClose={() => setShowModal(false)} onSave={handleSave} />}
    </div>
  )
}
