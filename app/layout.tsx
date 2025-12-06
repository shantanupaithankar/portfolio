import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Fira_Code } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://shantanupaithankar.dev"),
  title: {
    default: "Shantanu Paithankar | Full-Stack Developer & Backend Specialist",
    template: "%s | Shantanu Paithankar",
  },
  description:
    "Expert Full-Stack Developer specializing in Node.js, React.js, PostgreSQL, and scalable web applications. Building enterprise-grade ERP systems, e-commerce platforms, and microservices architecture.",
  keywords: [
    "Full-Stack Developer",
    "Backend Developer",
    "Node.js",
    "React.js",
    "PostgreSQL",
    "Software Engineer",
    "Web Developer",
    "API Development",
    "Microservices",
    "Shantanu Paithankar",
  ],
  authors: [{ name: "Shantanu Paithankar", url: "https://github.com/shantanupaithankar" }],
  creator: "Shantanu Paithankar",
  publisher: "Shantanu Paithankar",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shantanupaithankar.dev",
    title: "Shantanu Paithankar | Full-Stack Developer & Backend Specialist",
    description:
      "Expert Full-Stack Developer building scalable web applications, ERP systems, and e-commerce platforms with Node.js, React.js, and PostgreSQL.",
    siteName: "Shantanu Paithankar Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shantanu Paithankar - Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shantanu Paithankar | Full-Stack Developer",
    description: "Building scalable web applications with Node.js, React.js & PostgreSQL",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: "https://shantanupaithankar.dev",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0f172a" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Shantanu Paithankar",
              url: "https://shantanupaithankar.dev",
              jobTitle: "Full-Stack Developer",
              worksFor: {
                "@type": "Organization",
                name: "BAAP Company",
              },
              sameAs: ["https://github.com/shantanupaithankar", "https://www.linkedin.com/in/shantanu-paithankar007/"],
              knowsAbout: ["Node.js", "React.js", "PostgreSQL", "TypeScript", "Web Development"],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
