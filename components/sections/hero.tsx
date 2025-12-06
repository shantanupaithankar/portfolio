"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import Link from "next/link"
import Image from "next/image"
import { Download, ExternalLink, Sparkles } from "lucide-react"

const roles = ["Full-Stack Developer", "Backend Architect", "Node.js Expert", "Database Engineer", "API Specialist"]

const floatingTechIcons = [
  { text: "{ }", x: 15, y: 20, delay: 0 },
  { text: "</>", x: 85, y: 25, delay: 0.5 },
  { text: "JS", x: 10, y: 70, delay: 1 },
  { text: "TS", x: 90, y: 65, delay: 1.5 },
  { text: "SQL", x: 20, y: 45, delay: 2 },
  { text: "API", x: 80, y: 80, delay: 2.5 },
]

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Typewriter effect with improved timing
  useEffect(() => {
    const role = roles[currentRole]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2500)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setCurrentRole((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 40 : 80,
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentRole])

  // Parallax mouse effect
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        x: (e.clientX - rect.left - rect.width / 2) / 50,
        y: (e.clientY - rect.top - rect.height / 2) / 50,
      })
    }
  }, [])

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [handleMouseMove])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-20 relative overflow-hidden noise-overlay"
      ref={containerRef}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main Gradient Orbs */}
        <div
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, oklch(0.7 0.18 220 / 0.25), transparent 70%)",
            transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full blur-3xl animate-blob"
          style={{
            background: "radial-gradient(circle, oklch(0.75 0.15 160 / 0.2), transparent 70%)",
            animationDelay: "-5s",
            transform: `translate(${-mousePosition.x * 2}px, ${-mousePosition.y * 2}px)`,
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl animate-pulse-glow"
          style={{
            background: "radial-gradient(circle, oklch(0.7 0.18 220 / 0.08), transparent 60%)",
          }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(oklch(0.7 0.18 220 / 0.5) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.7 0.18 220 / 0.5) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Floating Tech Icons */}
        {floatingTechIcons.map((icon, index) => (
          <div
            key={index}
            className="absolute opacity-15 animate-float-slow"
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              animationDelay: `${icon.delay}s`,
              transform: `translate(${mousePosition.x * (index + 1) * 0.5}px, ${mousePosition.y * (index + 1) * 0.5}px)`,
            }}
          >
            <div className="w-16 h-16 rounded-2xl glass-card flex items-center justify-center text-xl font-mono text-primary border border-primary/20">
              {icon.text}
            </div>
          </div>
        ))}

        {/* Animated Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.7 0.18 220)" stopOpacity="0" />
              <stop offset="50%" stopColor="oklch(0.7 0.18 220)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="oklch(0.7 0.18 220)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="30%" x2="100%" y2="70%" stroke="url(#lineGradient)" strokeWidth="1">
            <animate attributeName="opacity" values="0;0.3;0" dur="4s" repeatCount="indefinite" />
          </line>
          <line x1="100%" y1="20%" x2="0" y2="80%" stroke="url(#lineGradient)" strokeWidth="1">
            <animate attributeName="opacity" values="0;0.3;0" dur="5s" repeatCount="indefinite" />
          </line>
        </svg>
      </div>

      <div className="container-wrapper relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`space-y-8 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass-card border border-accent/30 shimmer">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              <span className="text-sm font-medium text-accent">Available for opportunities</span>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <p className="text-lg text-muted-foreground font-medium">Hello, I'm</p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight">
                <span className="gradient-text text-glow">Shantanu</span>
                <br />
                <span className="text-foreground">Paithankar</span>
              </h1>

              {/* Typewriter Role */}
              <div className="h-14 flex items-center">
                <span className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-light">
                  {displayText}
                  <span className="inline-block w-1 h-10 bg-primary ml-1 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Crafting <span className="text-foreground font-medium">robust, scalable backend systems</span> and
              seamless user experiences. Specialized in <span className="text-primary font-semibold">Node.js</span>,{" "}
              <span className="text-accent font-semibold">React.js</span>, and{" "}
              <span className="text-primary font-semibold">PostgreSQL</span> — building enterprise-grade applications
              that drive business growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="#projects" className="btn-primary group">
                <span className="flex items-center gap-2">
                  View My Work
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
              </Link>
              <Link href="#resume" className="btn-secondary group">
                <span className="flex items-center gap-2">
                  <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                  Download CV
                </span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              {[
                { value: "2+", label: "Years Experience" },
                { value: "10+", label: "Projects Delivered" },
                { value: "15+", label: "Technologies" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center sm:text-left group cursor-default"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <p className="text-4xl md:text-5xl font-bold gradient-text group-hover:scale-110 transition-transform origin-left">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Profile Image */}
          <div className={`relative ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div
              className="relative max-w-lg mx-auto perspective-1000"
              style={{
                transform: `rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              {/* Decorative Elements */}
              <div className="absolute -inset-8 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 rounded-3xl blur-3xl animate-pulse-glow" />
              <div className="absolute -inset-2 bg-gradient-to-r from-primary via-accent to-primary rounded-3xl opacity-40 animate-morph" />

              {/* Image Container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-border/50 glass-card-strong">
                <Image
                  src="/images/shantanu.jpeg"
                  alt="Shantanu Paithankar - Full-Stack Developer"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 right-6 glass-card-strong rounded-2xl p-5 border border-border/30">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                      <span className="text-2xl">💼</span>
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-lg">Software Developer</p>
                      <p className="text-sm text-muted-foreground">BAAP Company</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-6 -right-6 glass-card-strong rounded-2xl p-5 animate-float border border-primary/30">
                <div className="text-center">
                  <p className="text-3xl font-bold gradient-text">2+</p>
                  <p className="text-xs text-muted-foreground font-medium">Years Exp.</p>
                </div>
              </div>

              {/* Tech Badge */}
              <div className="absolute -bottom-4 -left-4 glass-card-strong rounded-2xl p-4 animate-float-delayed border border-accent/30">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                    <span className="text-sm font-mono text-accent">JS</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Node.js Expert</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-sm text-muted-foreground font-medium">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 rounded-full bg-primary animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
