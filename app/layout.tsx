import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Luxe Beauty Salon - Premium Beauty Services & Spa Treatments",
  description:
    "Experience luxury beauty treatments at Luxe Beauty Salon. Professional skincare, makeup, hair styling, nail care, and wellness services. Book your appointment today for premium beauty care.",
  keywords: [
    "beauty salon",
    "spa treatments",
    "skincare",
    "hair styling",
    "makeup artist",
    "nail care",
    "facial treatments",
    "luxury beauty",
    "wellness massage",
    "beauty services",
  ],
  authors: [{ name: "Luxe Beauty Salon" }],
  creator: "Luxe Beauty Salon",
  publisher: "Luxe Beauty Salon",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://luxebeauty.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Luxe Beauty Salon - Premium Beauty Services & Spa Treatments",
    description:
      "Experience luxury beauty treatments at our premium salon. Professional skincare, makeup, hair styling, and wellness services. Book your appointment today.",
    url: "https://luxebeauty.com",
    siteName: "Luxe Beauty Salon",
    images: [
      {
        url: "/luxury-beauty-salon.png",
        width: 1200,
        height: 630,
        alt: "Luxe Beauty Salon - Premium Beauty Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxe Beauty Salon - Premium Beauty Services",
    description:
      "Experience luxury beauty treatments at our premium salon. Professional skincare, makeup, hair styling, and wellness services.",
    images: ["/luxury-beauty-salon.png"],
    creator: "@luxebeauty",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              name: "Luxe Beauty Salon",
              description:
                "Premium beauty salon offering luxury skincare, hair styling, makeup, nail care, and wellness services.",
              url: "https://luxebeauty.com",
              telephone: "+1-555-123-4567",
              email: "info@luxebeauty.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Beauty Street",
                addressLocality: "New York",
                addressRegion: "NY",
                postalCode: "10001",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "40.7128",
                longitude: "-74.0060",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "18:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Saturday"],
                  opens: "09:00",
                  closes: "17:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Sunday"],
                  opens: "10:00",
                  closes: "16:00",
                },
              ],
              priceRange: "$45-$125",
              image: "https://luxebeauty.com/luxury-beauty-salon.png",
              sameAs: [
                "https://www.facebook.com/luxebeauty",
                "https://www.instagram.com/luxebeauty",
                "https://www.twitter.com/luxebeauty",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Beauty Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Facial Treatments",
                      description: "Rejuvenating facials with premium skincare products",
                    },
                    price: "120",
                    priceCurrency: "USD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Hair Styling",
                      description: "Professional cuts, colors, and styling",
                    },
                    price: "80",
                    priceCurrency: "USD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Makeup Artistry",
                      description: "Expert makeup application for special events",
                    },
                    price: "90",
                    priceCurrency: "USD",
                  },
                ],
              },
            }),
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#8B5CF6" />
        <meta name="color-scheme" content="light dark" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
