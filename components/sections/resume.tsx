"use client"

import { useEffect, useRef, useState } from "react"
import { Download, Award, GraduationCap, Briefcase, CheckCircle, ExternalLink } from "lucide-react"

const certifications = [
  {
    title: "Full-Stack Development Bootcamp",
    description: "Comprehensive training in Node.js, React.js, Express.js, and PostgreSQL with hands-on projects",
    year: "2024",
    icon: Award,
  },
  {
    title: "Frontend Development Certificate",
    description: "Advanced responsive UI development with React.js and modern CSS frameworks",
    year: "2024",
    icon: CheckCircle,
  },
  {
    title: "Best Final Year Project Award",
    description: "Recognition for outstanding full-stack ERP dashboard implementation",
    year: "2025",
    icon: Award,
  },
]

export default function Resume() {
  const [isVisible, setIsVisible] = useState(false)
  const [downloading, setDownloading] = useState(false)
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

  const handleDownloadResume = async () => {
    setDownloading(true)

    const resumeContent = `
═══════════════════════════════════════════════════════════════════════════════
                              SHANTANU PAITHANKAR
                    Full-Stack Developer | Backend Specialist
═══════════════════════════════════════════════════════════════════════════════

📱 +91-9699484087
📧 shantanupaithankar12@gmail.com
🔗 github.com/shantanupaithankar
🔗 linkedin.com/in/shantanu-paithankar007/

───────────────────────────────────────────────────────────────────────────────
                                  SUMMARY
───────────────────────────────────────────────────────────────────────────────

Full-Stack Developer skilled in building scalable web applications using 
Node.js, React.js, Fastify/Express, PostgreSQL, and MySQL. Experienced in 
developing ERP, CRM, e-commerce, and task management systems with expertise 
in RESTful APIs, microservices architecture, database design, backend and 
frontend development, and performance optimization.

Proficient in Git, Docker, API integration, cloud deployment (AWS, Netlify), 
and Agile methodologies. Passionate about problem-solving, clean code, and 
delivering high-quality, maintainable software solutions.

───────────────────────────────────────────────────────────────────────────────
                              TECHNICAL SKILLS
───────────────────────────────────────────────────────────────────────────────

LANGUAGES:        JavaScript, TypeScript, HTML5, CSS3, SQL
FRONTEND:         React.js, Bootstrap, Tailwind CSS
BACKEND:          Node.js, Express.js, Fastify, RESTful APIs, Microservices
DATABASES:        PostgreSQL, MySQL, MongoDB, Sequelize ORM
TOOLS:            Git, GitHub, Docker, Postman, VS Code, AWS (EC2, S3), 
                  Netlify, Railway
METHODOLOGIES:    Agile, Clean Code, Performance Optimization, Debugging

───────────────────────────────────────────────────────────────────────────────
                          PROFESSIONAL EXPERIENCE
───────────────────────────────────────────────────────────────────────────────

SOFTWARE DEVELOPER | BAAP COMPANY
April 2024 - November 2024

• Developed and maintained web applications and backend APIs using Node.js 
  and React.js
• Designed and optimized SQL database queries, improving data retrieval 
  performance by 40%
• Collaborated with cross-functional teams in Agile environment
• Integrated RESTful APIs and third-party services
• Implemented authentication, authorization, and security best practices

───────────────────────────────────────────────────────────────────────────────
                                 PROJECTS
───────────────────────────────────────────────────────────────────────────────

ERP SYSTEM DEVELOPMENT (July 2024 - September 2024)
Technologies: Node.js, React.js, PostgreSQL

• Developed full-stack ERP application managing employees, inventory, sales, 
  and customer data
• Built React.js dashboards for real-time analytics and reporting
• Designed backend APIs using Node.js and PostgreSQL for secure data handling
• Analyzed customer data to identify patterns and generate actionable insights

E-COMMERCE PLATFORM (October 2024 - December 2024)
Technologies: React.js, Node.js, MySQL

• Developed full-stack e-commerce app managing products, inventory, orders, 
  and customers
• Built backend APIs with Node.js and MySQL for secure data handling
• Created React.js dashboards for sales analytics and order tracking
• Optimized SQL datasets (25,000+ rows) and generated business insights

───────────────────────────────────────────────────────────────────────────────
                                 EDUCATION
───────────────────────────────────────────────────────────────────────────────

BACHELOR OF COMPUTER APPLICATIONS (BCA) - Pursuing 3rd Year
Mysore University

HIGHER SECONDARY (HSC) - Science | 70%
Swami Muktanand Vidyalaya, Pune

───────────────────────────────────────────────────────────────────────────────
                        CERTIFICATIONS & ACHIEVEMENTS
───────────────────────────────────────────────────────────────────────────────

• Full-Stack Development Bootcamp (2024)
  Hands-on projects with Node.js, React.js, Express.js, PostgreSQL

• Best Final Year Project Award (2025)
  Full-stack ERP dashboard recognized for excellence

• Frontend Development Certificate (2024)
  Responsive UI development with React.js

═══════════════════════════════════════════════════════════════════════════════
`

    const element = document.createElement("a")
    const file = new Blob([resumeContent], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = "Shantanu-Paithankar-Resume.txt"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    setTimeout(() => setDownloading(false), 2000)
  }

  return (
    <section id="resume" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-1/3 -left-64 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-wrapper relative z-10">
        {/* Section Header */}
        <div
          className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-mono text-sm tracking-wider">04. CREDENTIALS</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            Resume & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            A comprehensive overview of my qualifications and accomplishments
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Download & Summary */}
          <div
            className={`lg:col-span-2 space-y-8 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Resume Download Card */}
            <div className="relative glass-card rounded-2xl p-8 overflow-hidden">
              {/* Decorative Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Download My Resume</h3>
                    <p className="text-muted-foreground">
                      Get a detailed overview of my experience, skills, and qualifications
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadResume}
                    disabled={downloading}
                    className="btn-primary group whitespace-nowrap"
                  >
                    <span className="flex items-center gap-2">
                      <Download
                        className={`w-5 h-5 ${downloading ? "animate-bounce" : "group-hover:-translate-y-1"} transition-transform`}
                      />
                      {downloading ? "Downloading..." : "Download CV"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card glow-box rounded-xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold gradient-text">1+</p>
                <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
              </div>
              <div className="glass-card glow-box rounded-xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-accent" />
                </div>
                <p className="text-3xl font-bold gradient-text">BCA</p>
                <p className="text-sm text-muted-foreground mt-1">Degree Pursuing</p>
              </div>
              <div className="glass-card glow-box rounded-xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <p className="text-3xl font-bold gradient-text">3+</p>
                <p className="text-sm text-muted-foreground mt-1">Certifications</p>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="glass-card glow-box rounded-xl p-8">
              <h4 className="text-xl font-bold text-foreground mb-6">Key Highlights</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Backend development with Node.js, Express.js, Fastify",
                  "Database design with PostgreSQL & MySQL",
                  "RESTful API development & integration",
                  "Cloud deployment on AWS, Netlify, Railway",
                  "Agile methodology & team collaboration",
                  "Clean code practices & performance optimization",
                ].map((highlight, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Certifications */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h4 className="text-xl font-bold text-foreground flex items-center gap-3">
              <Award className="w-5 h-5 text-primary" />
              Certifications & Awards
            </h4>

            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass-card glow-box rounded-xl p-6 group hover:scale-[1.02] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <cert.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {cert.title}
                      </h5>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{cert.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{cert.description}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* View More */}
            <a
              href="https://www.linkedin.com/in/shantanu-paithankar007/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors py-4"
            >
              <span className="text-sm font-medium">View all on LinkedIn</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
