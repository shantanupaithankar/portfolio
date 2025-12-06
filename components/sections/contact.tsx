"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  ExternalLink,
  CheckCircle,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "shantanupaithankar12@gmail.com",
    href: "mailto:shantanupaithankar12@gmail.com",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9699484087",
    href: "tel:+919699484087",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
    href: null,
    color: "from-violet-500 to-purple-500",
  },
]

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/shantanupaithankar",
    username: "@shantanupaithankar",
    color: "hover:bg-gray-800",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shantanu-paithankar007/",
    username: "shantanu-paithankar007",
    color: "hover:bg-blue-600",
  },
  {
    icon: ExternalLink,
    label: "BAAP Company",
    href: "https://baapcompany.com/",
    username: "baapcompany.com",
    color: "hover:bg-primary",
  },
]

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" })
      setSubmitted(false)
    }, 4000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-1/2 -right-64 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-0 -left-64 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="container-wrapper relative z-10">
        {/* Section Header */}
        <div
          className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">05. Get In Touch</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Contact Info */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  className="glass-card-strong glow-box rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(-30px)",
                    transition: `all 0.6s ease ${300 + index * 100}ms`,
                  }}
                >
                  <div className="flex items-center gap-5">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                    >
                      <method.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{method.label}</p>
                      {method.href ? (
                        <a
                          href={method.href}
                          className="font-semibold text-foreground hover:text-primary transition-colors text-lg inline-flex items-center gap-2"
                        >
                          {method.value}
                          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <p className="font-semibold text-foreground text-lg">{method.value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="glass-card-strong glow-box rounded-2xl p-6">
              <h4 className="font-bold text-foreground mb-5 text-lg">Connect with me</h4>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all duration-300 group ${social.color}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-background/50 flex items-center justify-center group-hover:bg-background transition-colors">
                      <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {social.label}
                      </p>
                      <p className="text-sm text-muted-foreground">{social.username}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-4 rounded-2xl glass-card border border-accent/30">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <span className="font-medium text-accent">Currently available for new opportunities</span>
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div
            className={`transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="glass-card-strong glow-box rounded-3xl p-8 lg:p-10">
              <h4 className="text-2xl font-bold text-foreground mb-2">Send me a message</h4>
              <p className="text-muted-foreground mb-8">Fill out the form below and I'll get back to you shortly.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="John Doe"
                      className={`w-full bg-secondary border-2 rounded-xl px-5 py-4 text-foreground placeholder-muted-foreground focus:outline-none transition-all duration-300 ${
                        focused === "name" ? "border-primary shadow-lg shadow-primary/20" : "border-transparent"
                      }`}
                    />
                  </div>
                  <div className="relative">
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      required
                      placeholder="john@example.com"
                      className={`w-full bg-secondary border-2 rounded-xl px-5 py-4 text-foreground placeholder-muted-foreground focus:outline-none transition-all duration-300 ${
                        focused === "email" ? "border-primary shadow-lg shadow-primary/20" : "border-transparent"
                      }`}
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    required
                    placeholder="Project Inquiry"
                    className={`w-full bg-secondary border-2 rounded-xl px-5 py-4 text-foreground placeholder-muted-foreground focus:outline-none transition-all duration-300 ${
                      focused === "subject" ? "border-primary shadow-lg shadow-primary/20" : "border-transparent"
                    }`}
                  />
                </div>

                <div className="relative">
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    required
                    placeholder="Tell me about your project..."
                    rows={5}
                    className={`w-full bg-secondary border-2 rounded-xl px-5 py-4 text-foreground placeholder-muted-foreground focus:outline-none transition-all duration-300 resize-none ${
                      focused === "message" ? "border-primary shadow-lg shadow-primary/20" : "border-transparent"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className={`btn-primary w-full group ${submitted ? "!bg-accent" : ""}`}
                >
                  <span className="flex items-center justify-center gap-3">
                    {submitted ? (
                      <>
                        <CheckCircle className="w-5 h-5" />
                        Message Sent Successfully!
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        Send Message
                      </>
                    )}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
