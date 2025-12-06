"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, Github, Linkedin, Mail, Sparkles } from "lucide-react"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Calculate scroll progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalScroll) * 100
      setScrollProgress(progress)

      // Determine active section
      const sections = navLinks.map((link) => link.href.replace("#", ""))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [mobileMenuOpen])

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 z-[60] transition-all duration-150"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, oklch(0.7 0.18 220), oklch(0.75 0.15 160))",
          boxShadow: "0 0 20px oklch(0.7 0.18 220 / 0.5)",
        }}
      />

      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/70 backdrop-blur-2xl border-b border-border/50 shadow-2xl shadow-background/50"
            : "bg-transparent"
        }`}
      >
        <div className="container-wrapper">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link href="#home" className="group relative">
              <div className="relative flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-lg text-primary-foreground group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/30">
                  SP
                </div>
                <div className="hidden sm:block">
                  <span className="font-bold text-foreground group-hover:text-primary transition-colors text-lg">
                    Shantanu
                  </span>
                  <span className="block text-xs text-muted-foreground">Full-Stack Developer</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                    activeSection === item.href.replace("#", "")
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  {item.name}
                  {activeSection === item.href.replace("#", "") && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary shadow-lg shadow-primary/50" />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Social & CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex items-center gap-1">
                <a
                  href="https://github.com/shantanupaithankar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/shantanu-paithankar007/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-all duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <Link href="#contact" className="btn-primary text-sm group">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Hire Me
                </span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-3 rounded-xl text-foreground hover:bg-secondary transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed inset-0 top-20 bg-background/95 backdrop-blur-2xl transition-all duration-500 ${
            mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="container-wrapper py-8 space-y-4 h-full overflow-y-auto">
            {navLinks.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                  activeSection === item.href.replace("#", "")
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
                style={{
                  opacity: mobileMenuOpen ? 1 : 0,
                  transform: mobileMenuOpen ? "translateX(0)" : "translateX(-20px)",
                  transition: `all 0.4s ease ${index * 50}ms`,
                }}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-border flex items-center gap-4">
              <a
                href="https://github.com/shantanupaithankar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 rounded-xl bg-secondary text-center font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5 mx-auto mb-1" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/shantanu-paithankar007/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 p-4 rounded-xl bg-secondary text-center font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5 mx-auto mb-1" />
                LinkedIn
              </a>
              <a
                href="mailto:shantanupaithankar12@gmail.com"
                className="flex-1 p-4 rounded-xl bg-secondary text-center font-medium text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5 mx-auto mb-1" />
                Email
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
