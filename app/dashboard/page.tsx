import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Get user's bookings
  const { data: bookings } = await supabase
    .from("bookings")
    .select(`
      *,
      services:service_id (name, price, duration, category)
    `)
    .eq("user_id", data.user.id)
    .order("appointment_date", { ascending: true })

  // Separate upcoming and past bookings
  const today = new Date().toISOString().split("T")[0]
  const upcomingBookings = bookings?.filter((booking: any) => booking.appointment_date >= today) || []
  const pastBookings = bookings?.filter((booking: any) => booking.appointment_date < today) || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">Luxe Beauty</h1>
            </Link>
            <div className="flex items-center space-x-4">
              <Badge className="bg-secondary text-secondary-foreground">
                Welcome, {profile?.first_name || data.user.email}
              </Badge>
              <form action="/auth/signout" method="post">
                <Button variant="outline" size="sm">
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome to your Beauty Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your appointments, view your beauty journey, and discover new services.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/services">
                  <Button className="w-full bg-primary hover:bg-primary/90">Book New Appointment</Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" className="w-full bg-transparent">
                    Browse Services
                  </Button>
                </Link>
                <Button variant="outline" className="w-full bg-transparent">
                  Update Profile
                </Button>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Your Beauty Journey</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Appointments:</span>
                    <span className="font-semibold">{bookings?.length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Upcoming:</span>
                    <span className="font-semibold">{upcomingBookings.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Completed:</span>
                    <span className="font-semibold">
                      {pastBookings.filter((b: any) => b.status === "completed").length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Appointments */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled beauty treatments</CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking: any) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div>
                          <h4 className="font-semibold">{booking.services?.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(booking.appointment_date).toLocaleDateString("en-US", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}{" "}
                            at {booking.appointment_time}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            ${booking.services?.price} • {booking.services?.duration} minutes
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              booking.status === "confirmed"
                                ? "bg-green-100 text-green-800"
                                : booking.status === "pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-gray-100 text-gray-800"
                            }
                          >
                            {booking.status}
                          </Badge>
                          <div className="mt-2">
                            <Button variant="outline" size="sm">
                              Reschedule
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No Upcoming Appointments</h3>
                    <p className="text-muted-foreground mb-4">Book your next beauty treatment to get started.</p>
                    <Link href="/services">
                      <Button className="bg-primary hover:bg-primary/90">Book Appointment</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Past Appointments */}
            {pastBookings.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Appointment History</CardTitle>
                  <CardDescription>Your previous beauty treatments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pastBookings.slice(0, 5).map((booking: any) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-4 border border-border rounded-lg opacity-75"
                      >
                        <div>
                          <h4 className="font-semibold">{booking.services?.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(booking.appointment_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            className={
                              booking.status === "completed" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                            }
                          >
                            {booking.status}
                          </Badge>
                          {booking.status === "completed" && (
                            <div className="mt-2">
                              <Button variant="outline" size="sm">
                                Leave Review
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
