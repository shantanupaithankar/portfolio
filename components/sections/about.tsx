"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, Database, Server, Cloud, GraduationCap, Heart, Zap, Target, Rocket } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code following SOLID principles",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Architecting efficient PostgreSQL & MySQL schemas with optimization",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Server,
    title: "API Development",
    description: "Building robust RESTful APIs and microservices architecture",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Cloud,
    title: "Cloud Deployment",
    description: "Deploying and scaling on AWS, Netlify, Railway & more",
    color: "from-orange-500 to-amber-500",
  },
]

const stats = [
  { value: 2, label: "Years Experience", suffix: "+" },
  { value: 10, label: "Projects Completed", suffix: "+" },
  { value: 15, label: "Technologies", suffix: "+" },
  { value: 100, label: "Commitment", suffix: "%" },
]

const philosophies = [
  { icon: Target, title: "Problem Solver", desc: "Breaking complex challenges into elegant solutions" },
  { icon: Heart, title: "Clean Code Advocate", desc: "Code should be readable, maintainable, and beautiful" },
  { icon: Rocket, title: "Continuous Learner", desc: "Always exploring new technologies and methodologies" },
  { icon: Zap, title: "Performance Focused", desc: "Optimizing every millisecond for the best UX" },
]

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const [counters, setCounters] = useState(stats.map(() => 0))
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  // Animated counters with easing
  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat, index) => {
        const target = stat.value
        const duration = 2500
        const startTime = Date.now()

        const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

        const timer = setInterval(() => {
          const elapsed = Date.now() - startTime
          const progress = Math.min(elapsed / duration, 1)
          const easedProgress = easeOutQuart(progress)
          const current = Math.floor(easedProgress * target)

          setCounters((prev) => {
            const newCounters = [...prev]
            newCounters[index] = current
            return newCounters
          })

          if (progress >= 1) clearInterval(timer)
        }, 16)
      })
    }
  }, [isVisible])

  return (
    <section id="about" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-1/2 -right-64 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-0 -left-64 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "-7s" }}
        />
      </div>

      <div className="container-wrapper relative z-10">
        {/* Section Header */}
        <div
          className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">01. Who I Am</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            A passionate developer transforming ideas into elegant, scalable solutions
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Story */}
          <div
            className={`lg:col-span-2 space-y-8 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Bio Card */}
            <div className="glass-card-strong glow-box rounded-3xl p-8 lg:p-10 space-y-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <Heart className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">My Journey</h3>
                  <p className="text-muted-foreground">The story behind the code</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed text-lg">
                I'm a <span className="text-foreground font-semibold">Full-Stack Developer</span> currently pursuing my
                Bachelor's in Computer Applications from Mysore University. With hands-on experience at{" "}
                <span className="text-primary font-semibold">BAAP Company</span>, I've built enterprise-grade
                applications that solve real-world challenges at scale.
              </p>

              <p className="text-muted-foreground leading-relaxed text-lg">
                My expertise lies in <span className="text-foreground font-semibold">backend development</span> with
                Node.js, Express, and Fastify. I'm passionate about designing efficient database schemas, building
                scalable APIs, and deploying applications that perform flawlessly under heavy load.
              </p>

              {/* Philosophy Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                {philosophies.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className={`glass-card glow-box rounded-2xl p-6 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="font-bold text-foreground text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats & Education */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="glass-card glow-box rounded-2xl p-6 text-center group cursor-default">
                  <p className="text-4xl lg:text-5xl font-bold gradient-text group-hover:scale-110 transition-transform">
                    {counters[index]}
                    {stat.suffix}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Education Card */}
            <div className="glass-card-strong glow-box rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-emerald-500 flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-foreground text-lg">Education</h4>
              </div>

              <div className="space-y-5">
                <div className="relative pl-6 border-l-2 border-primary">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50" />
                  <p className="font-bold text-foreground">BCA (Pursuing 3rd Year)</p>
                  <p className="text-sm text-muted-foreground mb-1">Mysore University</p>
                  <a
                    href="https://online.uni-mysore.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:text-accent transition-colors font-medium inline-flex items-center gap-1"
                  >
                    View University
                    <span className="text-[10px]">→</span>
                  </a>
                </div>
                <div className="relative pl-6 border-l-2 border-accent">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent shadow-lg shadow-accent/50" />
                  <p className="font-bold text-foreground">HSC - Science (70%)</p>
                  <p className="text-sm text-muted-foreground">Swami Muktanand Vidyalaya, Pune</p>
                </div>
              </div>
            </div>

            {/* Current Focus */}
            <div className="glass-card glow-box rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center shadow-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-foreground text-lg">Current Focus</h4>
              </div>
              <ul className="space-y-3">
                {[
                  "Microservices Architecture",
                  "System Design Patterns",
                  "Cloud Infrastructure (AWS)",
                  "Performance Optimization",
                  "TypeScript Best Practices",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground group">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent group-hover:scale-150 transition-transform" />
                    <span className="group-hover:text-foreground transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
