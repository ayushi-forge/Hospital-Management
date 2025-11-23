"use client"

import { Mail, Phone, MapPin, Stethoscope, Users, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sidebar } from "@/components/sidebar"
import { TopNavbar } from "@/components/top-navbar"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNavbar />
        <main className="flex-1 overflow-auto">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-12">
            <div className="max-w-4xl mx-auto">
              <h1 className="text-4xl font-bold text-foreground mb-4">About MediCare Hub</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                MediCare Hub is a comprehensive Hospital Management System designed to streamline healthcare operations
                and improve patient care quality. Our platform integrates patient management, doctor scheduling,
                appointment booking, and billing systems into one unified solution.
              </p>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="px-6 py-12">
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
              <Card className="p-8 border-l-4 border-l-primary">
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To revolutionize healthcare administration by providing hospitals and clinics with innovative
                  technology solutions that enhance operational efficiency, improve patient outcomes, and empower
                  healthcare professionals to deliver exceptional care.
                </p>
              </Card>

              <Card className="p-8 border-l-4 border-l-primary">
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To create a world where healthcare management is seamless, accessible, and patient-centric. We
                  envision a future where technology eliminates administrative barriers, allowing healthcare providers
                  to focus entirely on what matters most: patient care.
                </p>
              </Card>
            </div>
          </section>

          {/* Core Values */}
          <section className="bg-muted/50 px-6 py-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Our Core Values</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 text-center">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Patient Care</h3>
                  <p className="text-sm text-muted-foreground">
                    Patient safety and well-being are at the heart of everything we do.
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Innovation</h3>
                  <p className="text-sm text-muted-foreground">
                    Continuous improvement and technological advancement drive our development.
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Collaboration</h3>
                  <p className="text-sm text-muted-foreground">
                    We work together with healthcare professionals to create solutions that work.
                  </p>
                </Card>
              </div>
            </div>
          </section>

          {/* Features */}
          <section className="px-6 py-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Why Choose MediCare Hub?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground">Comprehensive System</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      All-in-one solution for patient management, appointments, billing, and more.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground">User-Friendly Interface</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Intuitive design that requires minimal training for healthcare staff.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground">Secure & Reliable</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Enterprise-grade security to protect sensitive patient information.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground">24/7 Support</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Dedicated customer support team available round the clock.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-muted/50 px-6 py-12">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Get In Touch</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="p-6 text-center">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Email</h3>
                  <p className="text-sm text-muted-foreground break-all">
                    <a href="mailto:info@medicarehub.com" className="text-primary hover:underline">
                      info@medicarehub.com
                    </a>
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                  <p className="text-sm text-muted-foreground">
                    <a href="tel:+1-555-0123" className="text-primary hover:underline">
                      +1 (555) 012-3456
                    </a>
                  </p>
                </Card>

                <Card className="p-6 text-center">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Address</h3>
                  <p className="text-sm text-muted-foreground">123 Healthcare Ave, Medical City, MC 12345</p>
                </Card>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-primary text-primary-foreground px-6 py-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Healthcare Operations?</h2>
              <p className="text-lg mb-8 opacity-90">
                Join hundreds of healthcare facilities using MediCare Hub to streamline their operations.
              </p>
              <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Request a Demo
              </Button>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
