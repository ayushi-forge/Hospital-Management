// Mock API layer with LocalStorage persistence
export interface Patient {
  id: string
  name: string
  age: number
  gender: "Male" | "Female"
  disease: string
  createdAt: string
}

export interface Doctor {
  id: string
  name: string
  specialization: string
  createdAt: string
}

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  date: string
  time: string
  status: "Pending" | "Completed" | "Cancelled"
  createdAt: string
}

export interface Bill {
  id: string
  patientId: string
  doctorFee: number
  medicineFee: number
  total: number
  createdAt: string
}

const STORAGE_KEYS = {
  patients: "hms_patients",
  doctors: "hms_doctors",
  appointments: "hms_appointments",
  bills: "hms_bills",
  authUser: "hms_auth_user",
}

// Initialize mock data
const initializeMockData = () => {
  if (typeof window === "undefined") return

  if (!localStorage.getItem(STORAGE_KEYS.patients)) {
    const mockPatients: Patient[] = [
      {
        id: "P001",
        name: "राज कुमार (Raj Kumar)",
        age: 45,
        gender: "Male",
        disease: "उच्च रक्तचाप (Hypertension)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "P002",
        name: "प्रिया शर्मा (Priya Sharma)",
        age: 32,
        gender: "Female",
        disease: "मधुमेह (Diabetes)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "P003",
        name: "अरुण सिंह (Arun Singh)",
        age: 58,
        gender: "Male",
        disease: "हृदय रोग (Heart Disease)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "P004",
        name: "निशा पटेल (Nisha Patel)",
        age: 28,
        gender: "Female",
        disease: "साधारण सर्दी (Common Cold)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "P005",
        name: "विजय शुक्ला (Vijay Shukla)",
        age: 55,
        gender: "Male",
        disease: "दमा (Asthma)",
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(mockPatients))
  }

  if (!localStorage.getItem(STORAGE_KEYS.doctors)) {
    const mockDoctors: Doctor[] = [
      {
        id: "D001",
        name: "डॉ. सारा वर्मा (Dr. Sarah Verma)",
        specialization: "कार्डियोलॉजी (Cardiology)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "D002",
        name: "डॉ. राजीव मेहता (Dr. Rajiv Mehta)",
        specialization: "तंत्रिका विज्ञान (Neurology)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "D003",
        name: "डॉ. अनीता गुप्ता (Dr. Anita Gupta)",
        specialization: "हड्डी रोग (Orthopedics)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "D004",
        name: "डॉ. कमल सिंह (Dr. Kamal Singh)",
        specialization: "सामान्य चिकित्सा (General Medicine)",
        createdAt: new Date().toISOString(),
      },
      {
        id: "D005",
        name: "डॉ. दीप्ति शर्मा (Dr. Deepti Sharma)",
        specialization: "बाल रोग (Pediatrics)",
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(mockDoctors))
  }

  if (!localStorage.getItem(STORAGE_KEYS.appointments)) {
    const mockAppointments: Appointment[] = [
      {
        id: "A001",
        patientId: "P001",
        doctorId: "D001",
        date: new Date().toISOString().split("T")[0],
        time: "10:00",
        status: "Pending",
        createdAt: new Date().toISOString(),
      },
      {
        id: "A002",
        patientId: "P002",
        doctorId: "D002",
        date: new Date().toISOString().split("T")[0],
        time: "14:00",
        status: "Completed",
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(mockAppointments))
  }

  if (!localStorage.getItem(STORAGE_KEYS.bills)) {
    const mockBills: Bill[] = [
      {
        id: "B001",
        patientId: "P001",
        doctorFee: 500,
        medicineFee: 200,
        total: 700,
        createdAt: new Date().toISOString(),
      },
      {
        id: "B002",
        patientId: "P002",
        doctorFee: 600,
        medicineFee: 300,
        total: 900,
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem(STORAGE_KEYS.bills, JSON.stringify(mockBills))
  }
}

// Patient API
export const patientAPI = {
  getAll: (): Patient[] => {
    initializeMockData()
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.patients) || "[]")
  },
  getById: (id: string): Patient | null => {
    const patients = patientAPI.getAll()
    return patients.find((p) => p.id === id) || null
  },
  create: (patient: Omit<Patient, "id" | "createdAt">): Patient => {
    const patients = patientAPI.getAll()
    const newPatient: Patient = { ...patient, id: `P${Date.now()}`, createdAt: new Date().toISOString() }
    patients.push(newPatient)
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(patients))
    return newPatient
  },
  update: (id: string, updates: Partial<Patient>): Patient | null => {
    const patients = patientAPI.getAll()
    const index = patients.findIndex((p) => p.id === id)
    if (index === -1) return null
    patients[index] = { ...patients[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(patients))
    return patients[index]
  },
  delete: (id: string): boolean => {
    const patients = patientAPI.getAll()
    const filtered = patients.filter((p) => p.id !== id)
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(filtered))
    return patients.length !== filtered.length
  },
}

// Doctor API
export const doctorAPI = {
  getAll: (): Doctor[] => {
    initializeMockData()
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.doctors) || "[]")
  },
  getById: (id: string): Doctor | null => {
    const doctors = doctorAPI.getAll()
    return doctors.find((d) => d.id === id) || null
  },
  create: (doctor: Omit<Doctor, "id" | "createdAt">): Doctor => {
    const doctors = doctorAPI.getAll()
    const newDoctor: Doctor = { ...doctor, id: `D${Date.now()}`, createdAt: new Date().toISOString() }
    doctors.push(newDoctor)
    localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(doctors))
    return newDoctor
  },
  update: (id: string, updates: Partial<Doctor>): Doctor | null => {
    const doctors = doctorAPI.getAll()
    const index = doctors.findIndex((d) => d.id === id)
    if (index === -1) return null
    doctors[index] = { ...doctors[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(doctors))
    return doctors[index]
  },
  delete: (id: string): boolean => {
    const doctors = doctorAPI.getAll()
    const filtered = doctors.filter((d) => d.id !== id)
    localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(filtered))
    return doctors.length !== filtered.length
  },
}

// Appointment API
export const appointmentAPI = {
  getAll: (): Appointment[] => {
    initializeMockData()
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.appointments) || "[]")
  },
  create: (appointment: Omit<Appointment, "id" | "createdAt">): Appointment => {
    const appointments = appointmentAPI.getAll()
    const newAppointment: Appointment = { ...appointment, id: `A${Date.now()}`, createdAt: new Date().toISOString() }
    appointments.push(newAppointment)
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments))
    return newAppointment
  },
  update: (id: string, updates: Partial<Appointment>): Appointment | null => {
    const appointments = appointmentAPI.getAll()
    const index = appointments.findIndex((a) => a.id === id)
    if (index === -1) return null
    appointments[index] = { ...appointments[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments))
    return appointments[index]
  },
  delete: (id: string): boolean => {
    const appointments = appointmentAPI.getAll()
    const filtered = appointments.filter((a) => a.id !== id)
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(filtered))
    return appointments.length !== filtered.length
  },
}

// Bill API
export const billAPI = {
  getAll: (): Bill[] => {
    initializeMockData()
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.bills) || "[]")
  },
  getByPatientId: (patientId: string): Bill[] => {
    return billAPI.getAll().filter((b) => b.patientId === patientId)
  },
  create: (bill: Omit<Bill, "id" | "total" | "createdAt">): Bill => {
    const bills = billAPI.getAll()
    const newBill: Bill = {
      ...bill,
      id: `B${Date.now()}`,
      total: bill.doctorFee + bill.medicineFee,
      createdAt: new Date().toISOString(),
    }
    bills.push(newBill)
    localStorage.setItem(STORAGE_KEYS.bills, JSON.stringify(bills))
    return newBill
  },
}

// Auth API
export const authAPI = {
  login: (email: string, password: string): boolean => {
    if (email === "admin@hospital.com" && password === "admin123") {
      const user = { email, role: "admin" }
      localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(user))
      return true
    }
    return false
  },
  signup: (email: string, password: string): boolean => {
    // In this mock, accept any email/password combination except existing admin
    if (email === "admin@hospital.com") {
      return false  // cannot signup as admin email
    }
    const user = { email, role: "user" }
    localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(user))
    return true
  },
  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.authUser)
  },
  getUser: () => {
    if (typeof window === "undefined") return null
    const user = localStorage.getItem(STORAGE_KEYS.authUser)
    return user ? JSON.parse(user) : null
  },
}
