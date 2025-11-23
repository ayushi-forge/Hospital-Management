"use client"

import { formatINRWithSymbol } from "@/lib/currency"
import { useState } from "react"
import { Search, Trash2, Plus, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Sidebar } from "@/components/sidebar"
import { TopNavbar } from "@/components/top-navbar"
import { BillFormModal } from "@/components/bill-form-modal"

const mockBills = [
  {
    id: 1,
    billNo: "BILL-001",
    date: "2025-01-10",
    patient: "John Doe",
    doctor: "Dr. Sarah Wilson",
    appointment: "A001",
    consultationFee: 100,
    testCost: 250,
    medicineCost: 150,
    totalAmount: "500.00",
  },
  {
    id: 2,
    billNo: "BILL-002",
    date: "2025-01-11",
    patient: "Jane Smith",
    doctor: "Dr. Michael Brown",
    appointment: "A002",
    consultationFee: 100,
    testCost: 300,
    medicineCost: 200,
    totalAmount: "600.00",
  },
  {
    id: 3,
    billNo: "BILL-003",
    date: "2025-01-12",
    patient: "Robert Johnson",
    doctor: "Dr. Emily Davis",
    appointment: "A003",
    consultationFee: 100,
    testCost: 150,
    medicineCost: 100,
    totalAmount: "350.00",
  },
]

export default function BillingPage() {
  const [bills, setBills] = useState(mockBills)
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredBills = bills.filter(
    (bill) =>
      bill.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.billNo.includes(searchTerm) ||
      bill.doctor.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleGenerateBill = (data: any) => {
    const newBill = {
      ...data,
      id: bills.length + 1,
      billNo: `BILL-${String(bills.length + 1).padStart(3, "0")}`,
    }
    setBills([newBill, ...bills])
    setIsModalOpen(false)
  }

  const handleDeleteBill = (id: number) => {
    setBills(bills.filter((bill) => bill.id !== id))
  }

  const totalRevenue = bills.reduce((sum, bill) => sum + Number.parseFloat(bill.totalAmount), 0)

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNavbar />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Billing Management</h1>
                <p className="text-muted-foreground mt-1">Generate and manage patient bills</p>
              </div>
              <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90 flex gap-2">
                <Plus className="w-4 h-4" />
                Generate Bill
              </Button>
            </div>

            {/* Revenue Card */}
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-primary/5">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-3xl font-bold text-primary mt-2">{formatINRWithSymbol(totalRevenue)}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-muted-foreground">Total Bills</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{bills.length}</p>
                </div>
              </div>
            </Card>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by patient name, doctor, or bill number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Bills Table */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Bills</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Bill No</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Patient</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Doctor</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Consultation</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Tests</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Medicines</th>
                      <th className="text-left py-3 px-4 font-medium text-muted-foreground">Total</th>
                      <th className="text-center py-3 px-4 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBills.length > 0 ? (
                      filteredBills.map((bill) => (
                        <tr key={bill.id} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 px-4 text-foreground font-semibold">{bill.billNo}</td>
                          <td className="py-3 px-4 text-foreground text-xs">{bill.date}</td>
                          <td className="py-3 px-4 text-foreground">{bill.patient}</td>
                          <td className="py-3 px-4 text-foreground">{bill.doctor}</td>
                          <td className="py-3 px-4 text-foreground">{formatINRWithSymbol(bill.consultationFee)}</td>
                          <td className="py-3 px-4 text-foreground">{formatINRWithSymbol(bill.testCost)}</td>
                          <td className="py-3 px-4 text-foreground">{formatINRWithSymbol(bill.medicineCost)}</td>
                          <td className="py-3 px-4 text-foreground font-semibold text-primary">{formatINRWithSymbol(
                            parseFloat(bill.totalAmount)
                          )}</td>
                          <td className="py-3 px-4 text-center">
                            <div className="flex justify-center gap-2">
                              <Button size="sm" variant="ghost" title="Download Bill">
                                <Download className="w-4 h-4 text-primary" />
                              </Button>
                              <Button size="sm" variant="ghost" onClick={() => handleDeleteBill(bill.id)}>
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-muted-foreground">
                          No bills found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>
      </div>

      <BillFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleGenerateBill} />
    </div>
  )
}
