import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Beauty Services - Luxe Beauty Salon | Premium Spa Treatments",
  description:
    "Discover our comprehensive range of luxury beauty services including facial treatments, hair styling, makeup artistry, nail care, and wellness massage. Book your appointment today.",
  keywords: [
    "beauty services",
    "facial treatments",
    "hair styling",
    "makeup artistry",
    "nail care",
    "spa treatments",
    "luxury beauty",
    "wellness massage",
  ],
  openGraph: {
    title: "Beauty Services - Luxe Beauty Salon",
    description:
      "Discover our comprehensive range of luxury beauty services. Professional treatments for skincare, hair, makeup, nails, and wellness.",
    images: ["/luxury-beauty-salon.png"],
  },
}

export default async function ServicesPage() {
  const supabase = await createClient()

  // Get all active services
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("category", { ascending: true })

  // Group services by category
  const servicesByCategory = services?.reduce((acc: any, service: any) => {
    if (!acc[service.category]) {
      acc[service.category] = []
    }
    acc[service.category].push(service)
    return acc
  }, {})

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
              <Link href="/auth/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-6 bg-secondary text-secondary-foreground">Our Services</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Premium Beauty Treatments</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of luxury beauty services designed to enhance your natural radiance and
            boost your confidence.
          </p>
        </div>
      </section>

      {/* Services by Category */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {servicesByCategory &&
          Object.entries(servicesByCategory).map(([category, categoryServices]: [string, any]) => (
            <section key={category} className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 capitalize">{category} Services</h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryServices.map((service: any) => (
                  <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={
                          service.image_url ||
                          `/placeholder.svg?height=300&width=400&query=${service.category || "/placeholder.svg"}+${service.name.replace(/\s+/g, "+")}`
                        }
                        alt={`${service.name} - ${service.category} service at Luxe Beauty Salon`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-secondary text-secondary-foreground">From ${service.price}</Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="group-hover:text-primary transition-colors">{service.name}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">{service.duration} minutes</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Price:</span>
                          <span className="font-semibold text-lg">${service.price}</span>
                        </div>
                        <Link href={`/book?service=${service.id}`}>
                          <Button className="w-full bg-primary hover:bg-primary/90 group-hover:shadow-lg transition-all">
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}

        {(!services || services.length === 0) && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4">Services Coming Soon</h3>
            <p className="text-muted-foreground">
              We're preparing our amazing beauty services for you. Please check back soon!
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
