import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MoreVertical } from "lucide-react"

const recentAppointments = [
  {
    id: 1,
    patient: "Priya Sharma",
    doctor: "Dr. Sarah Verma",
    date: "2025-01-15",
    time: "10:00 AM",
    status: "Confirmed",
  },
  {
    id: 2,
    patient: "Nisha Patel",
    doctor: "Dr. Rajiv Mehta",
    date: "2025-01-15",
    time: "11:30 AM",
    status: "Pending",
  },
  {
    id: 3,
    patient: "Payal Singh",
    doctor: "Dr. Anita Gupta",
    date: "2025-01-16",
    time: "2:00 PM",
    status: "Completed",
  },
  {
    id: 4,
    patient: "Namrata Bagria",
    doctor: "(Dr. Deepti Sharma",
    date: "2025-01-16",
    time: "3:30 PM",
    status: "Confirmed",
  },
]

const statusColors = {
  Confirmed: "bg-blue-100 text-blue-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
}

export function AppointmentsTable() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Appointments</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Patient</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Doctor</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Date</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Time</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
              <th className="text-center py-3 px-4 font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentAppointments.map((apt) => (
              <tr key={apt.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4 text-foreground">{apt.patient}</td>
                <td className="py-3 px-4 text-foreground">{apt.doctor}</td>
                <td className="py-3 px-4 text-foreground">{apt.date}</td>
                <td className="py-3 px-4 text-foreground">{apt.time}</td>
                <td className="py-3 px-4">
                  <Badge className={statusColors[apt.status as keyof typeof statusColors]}>{apt.status}</Badge>
                </td>
                <td className="py-3 px-4 text-center">
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
