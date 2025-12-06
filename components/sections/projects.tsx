"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Github, Calendar, ArrowRight, Layers, Users, TrendingUp, Zap } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Enterprise ERP System",
    subtitle: "Full-Stack Enterprise Resource Planning",
    description:
      "Comprehensive ERP application managing employees, inventory, sales, and customer data with real-time analytics dashboards, interactive charts, and automated reporting capabilities that helped streamline business operations.",
    image: "/erp-dashboard.png",
    technologies: ["Node.js", "React.js", "PostgreSQL", "RESTful APIs", "Chart.js", "Express.js"],
    link: "https://development.d3kq8oy4csoq2n.amplifyapp.com/",
    github: "https://github.com/shantanupaithankar",
    duration: "July 2024 - Sep 2024",
    highlights: [
      { icon: Users, text: "Employee Management" },
      { icon: Layers, text: "Inventory Tracking" },
      { icon: TrendingUp, text: "Sales Analytics" },
      { icon: Zap, text: "Real-time Reports" },
    ],
    featured: true,
    stats: { users: "500+", uptime: "99.9%", queries: "10K+" },
  },
  {
    title: "E-Commerce Platform",
    subtitle: "Complete Online Shopping Solution",
    description:
      "Full-featured e-commerce solution with product management, inventory control, order processing, and customer management. Includes advanced sales analytics, real-time order tracking, and optimized database handling 25,000+ data rows.",
    image: "/ecommerce-platform-with-products-and-cart.jpg",
    technologies: ["Node.js", "React.js", "MySQL", "Express.js", "Stripe", "Redis"],
    link: "https://development.d3kq8oy4csoq2n.amplifyapp.com/",
    github: "https://github.com/shantanupaithankar",
    duration: "Oct 2024 - Dec 2024",
    highlights: [
      { icon: Layers, text: "Product Catalog" },
      { icon: Zap, text: "Fast Checkout" },
      { icon: TrendingUp, text: "Order Tracking" },
      { icon: Users, text: "Customer Portal" },
    ],
    featured: true,
    stats: { products: "1000+", orders: "5K+", rows: "25K+" },
  },
  {
    title: "Task Management System",
    subtitle: "Collaborative Project Tracking",
    description:
      "Modern task management application featuring real-time updates, team collaboration tools, performance metrics, and microservices architecture designed for scalability and reliability.",
    image: "/task-management-kanban.png",
    technologies: ["Express.js", "React.js", "PostgreSQL", "WebSockets", "Docker", "Redis"],
    link: "https://github.com/shantanupaithankar",
    github: "https://github.com/shantanupaithankar",
    duration: "Ongoing",
    highlights: [
      { icon: Zap, text: "Real-time Sync" },
      { icon: Users, text: "Team Collab" },
      { icon: TrendingUp, text: "Progress Track" },
      { icon: Layers, text: "Notifications" },
    ],
    featured: false,
    stats: { tasks: "∞", teams: "Multi", sync: "Real-time" },
  },
]

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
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

  return (
    <section id="projects" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-1/3 -right-64 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute bottom-1/4 -left-64 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "-8s" }}
        />
      </div>

      <div className="container-wrapper relative z-10">
        {/* Section Header */}
        <div
          className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">03. My Work</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Enterprise-grade applications built with modern technologies and best practices
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className={`glass-card-strong glow-box rounded-3xl overflow-hidden ${project.featured ? "lg:grid lg:grid-cols-2" : ""}`}
              >
                {/* Project Image */}
                {project.featured && (
                  <div className="relative h-72 lg:h-auto overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent lg:bg-gradient-to-r" />

                    {/* Duration Badge */}
                    <div className="absolute top-6 left-6 flex items-center gap-2 glass-card rounded-full px-4 py-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">{project.duration}</span>
                    </div>

                    {/* Stats Overlay */}
                    <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                      {Object.entries(project.stats).map(([key, value], i) => (
                        <div key={i} className="glass-card rounded-xl px-4 py-2 text-center flex-1">
                          <p className="text-lg font-bold gradient-text">{value}</p>
                          <p className="text-xs text-muted-foreground capitalize">{key}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Project Content */}
                <div className="p-8 lg:p-10">
                  {!project.featured && (
                    <div className="flex items-center gap-2 mb-4">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground font-medium">{project.duration}</span>
                    </div>
                  )}

                  <div className="mb-2">
                    <span className="text-sm text-primary font-medium">{project.subtitle}</span>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-6 text-lg">{project.description}</p>

                  {/* Highlights */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {project.highlights.map((highlight, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-sm text-muted-foreground p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group/item"
                      >
                        <highlight.icon className="w-4 h-4 text-primary group-hover/item:scale-110 transition-transform" />
                        <span className="group-hover/item:text-foreground transition-colors">{highlight.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech, i) => (
                      <span key={i} className="skill-pill text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm group/btn"
                    >
                      <span className="flex items-center gap-2">
                        View Live Demo
                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      </span>
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 group/github"
                      aria-label="View source code"
                    >
                      <Github className="w-5 h-5 group-hover/github:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div
          className={`mt-20 text-center transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <p className="text-muted-foreground mb-6 text-lg">Interested in seeing more of my work?</p>
          <a
            href="https://github.com/shantanupaithankar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-3 group"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}
