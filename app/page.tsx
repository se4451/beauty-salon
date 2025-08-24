import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">Luxe Beauty</h1>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/services" className="text-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#gallery" className="text-foreground hover:text-primary transition-colors">
                Gallery
              </Link>
              <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/services">
                <Button size="sm">Book Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/hero-salon.png')`,
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 animate-fade-in-up">
          <Badge className="mb-6 bg-secondary text-secondary-foreground">Premium Beauty Experience</Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover Your
            <span className="block text-secondary">Natural Beauty</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Experience luxury beauty treatments with our expert professionals. From skincare to styling, we bring out
            your best self.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" className="text-lg px-8 py-4 bg-primary hover:bg-primary/90">
                Book Appointment
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary">Our Services</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Premium Beauty Treatments</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Indulge in our comprehensive range of beauty services designed to enhance your natural radiance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Facial Treatments",
                description: "Rejuvenating facials with premium skincare products for glowing, healthy skin",
                image: "luxury+facial+treatment+spa+skincare",
                price: "From $120",
              },
              {
                title: "Hair Styling",
                description: "Professional cuts, colors, and styling for every occasion and hair type",
                image: "professional+hair+styling+salon+luxury",
                price: "From $80",
              },
              {
                title: "Makeup Artistry",
                description: "Expert makeup application for special events, photoshoots, and everyday glamour",
                image: "professional+makeup+artist+beauty+application",
                price: "From $90",
              },
              {
                title: "Nail Care",
                description: "Manicures, pedicures, and nail art with premium products and techniques",
                image: "luxury+nail+salon+manicure+pedicure",
                price: "From $60",
              },
              {
                title: "Eyebrow Shaping",
                description: "Precision eyebrow threading, waxing, and tinting for perfect brows",
                image: "eyebrow+threading+shaping+beauty+salon",
                price: "From $45",
              },
              {
                title: "Wellness Massage",
                description: "Relaxing therapeutic massages to rejuvenate your body and mind",
                image: "spa+massage+therapy+wellness+relaxation",
                price: "From $100",
              },
            ].map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={`/abstract-geometric-shapes.png?height=300&width=400&query=${service.image}`}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-secondary text-secondary-foreground">{service.price}</Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-secondary/10 text-secondary">About Luxe Beauty</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Where Beauty Meets Excellence</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over a decade, Luxe Beauty has been the premier destination for discerning clients seeking
                exceptional beauty services. Our team of certified professionals combines artistry with the latest
                techniques to deliver transformative results.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe that true beauty comes from confidence, and our mission is to help every client discover and
                embrace their unique radiance through personalized treatments and expert care.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">5000+</div>
                  <div className="text-sm text-muted-foreground">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Expert Staff</div>
                </div>
              </div>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Meet Our Team
              </Button>
            </div>
            <div className="relative">
              <img
                src="/luxury-beauty-salon.png"
                alt="Luxe Beauty Salon Interior"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-6 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">Premium</div>
                <div className="text-sm">Beauty Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary">Testimonials</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover why thousands of clients trust us with their beauty needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Fashion Designer",
                content:
                  "Absolutely incredible experience! The facial treatment left my skin glowing for weeks. The staff is professional and the atmosphere is so relaxing.",
                rating: 5,
              },
              {
                name: "Emily Chen",
                role: "Marketing Executive",
                content:
                  "I've been coming here for 2 years and never disappointed. The hair styling is always perfect and the makeup for my wedding was flawless!",
                rating: 5,
              },
              {
                name: "Maria Rodriguez",
                role: "Photographer",
                content:
                  "The attention to detail is amazing. Every service feels personalized and the results exceed expectations. Highly recommend to anyone!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-secondary text-lg">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <span className="text-primary font-semibold">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Look?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book your appointment today and experience the luxury beauty treatment you deserve
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
                Book Appointment
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Call Us Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">Luxe Beauty</h3>
              <p className="text-muted-foreground mb-4">
                Your premier destination for luxury beauty treatments and professional care.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary">f</span>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary">i</span>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary">t</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Facial Treatments</li>
                <li>Hair Styling</li>
                <li>Makeup Artistry</li>
                <li>Nail Care</li>
                <li>Eyebrow Shaping</li>
                <li>Wellness Massage</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#about">About Us</Link>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="#gallery">Gallery</Link>
                </li>
                <li>
                  <Link href="/auth/login">Login</Link>
                </li>
                <li>
                  <Link href="/auth/sign-up">Sign Up</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>123 Beauty Street</li>
                <li>New York, NY 10001</li>
                <li>+1 (555) 123-4567</li>
                <li>info@luxebeauty.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Luxe Beauty Salon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
