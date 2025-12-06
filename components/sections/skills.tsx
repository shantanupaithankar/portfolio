"use client"

import { useEffect, useRef, useState } from "react"
import { Code, Database, Server, Wrench, Terminal, GitBranch, Briefcase, Calendar, TrendingUp } from "lucide-react"

const skillCategories = [
  {
    icon: Code,
    title: "Frontend",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    skills: [
      { name: "React.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML5/CSS3", level: 95 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    icon: Server,
    title: "Backend",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
    skills: [
      { name: "Node.js", level: 95 },
      { name: "Express.js", level: 90 },
      { name: "Fastify", level: 85 },
      { name: "RESTful APIs", level: 95 },
      { name: "Microservices", level: 80 },
    ],
  },
  {
    icon: Database,
    title: "Databases",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-500/10",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 75 },
      { name: "Sequelize ORM", level: 85 },
      { name: "Database Design", level: 90 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & DevOps",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-500/10",
    skills: [
      { name: "Git/GitHub", level: 95 },
      { name: "Docker", level: 75 },
      { name: "AWS (EC2, S3)", level: 80 },
      { name: "Postman", level: 95 },
      { name: "VS Code", level: 95 },
    ],
  },
  {
    icon: Terminal,
    title: "Languages",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/10",
    skills: [
      { name: "JavaScript", level: 95 },
      { name: "TypeScript", level: 85 },
      { name: "SQL", level: 90 },
      { name: "Python", level: 60 },
    ],
  },
  {
    icon: GitBranch,
    title: "Methodologies",
    color: "from-indigo-500 to-blue-500",
    bgColor: "bg-indigo-500/10",
    skills: [
      { name: "Agile/Scrum", level: 85 },
      { name: "Clean Code", level: 90 },
      { name: "Performance Opt.", level: 85 },
      { name: "Debugging", level: 95 },
    ],
  },
]

const experienceHighlights = [
  "Developed and maintained web applications using Node.js and React.js",
  "Designed and optimized SQL database queries, improving data retrieval performance by 40%",
  "Collaborated with cross-functional teams in Agile environment",
  "Integrated RESTful APIs and third-party services for seamless data flow",
  "Implemented authentication, authorization, and security best practices",
  "Built scalable microservices handling thousands of concurrent requests",
]

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null)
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
    <section id="skills" className="py-32 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-1/4 -left-64 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl animate-blob" />
        <div
          className="absolute top-1/4 -right-64 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl animate-blob"
          style={{ animationDelay: "-10s" }}
        />
      </div>

      <div className="container-wrapper relative z-10">
        {/* Section Header */}
        <div
          className={`mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <span className="text-primary font-mono text-sm tracking-wider uppercase">02. What I Do</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`glass-card glow-box rounded-3xl p-6 lg:p-8 cursor-pointer transition-all duration-500 ${
                hoveredCategory === index ? "scale-[1.02] ring-2 ring-primary/50" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 80}ms` }}
              onMouseEnter={() => setHoveredCategory(index)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}
                >
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.skills.length} skills</p>
                </div>
              </div>

              {/* Skills with Progress Bars */}
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-foreground font-medium">{skill.name}</span>
                      <span className="text-sm font-bold text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${index * 100 + skillIndex * 80}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div
          className={`transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <Briefcase className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold">
                Professional <span className="gradient-text">Experience</span>
              </h3>
              <p className="text-muted-foreground">Where theory meets practice</p>
            </div>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent" />

            {/* Experience Card */}
            <div className="relative pl-20">
              {/* Timeline Dot */}
              <div className="absolute left-5 top-10 w-5 h-5 rounded-full bg-primary ring-4 ring-background animate-pulse-glow z-10" />

              <div className="glass-card-strong glow-box rounded-3xl p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                  <div>
                    <h4 className="text-2xl lg:text-3xl font-bold text-foreground">Software Developer</h4>
                    <a
                      href="https://baapcompany.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-primary font-semibold hover:text-accent transition-colors inline-flex items-center gap-2"
                    >
                      BAAP Company
                      <TrendingUp className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground glass-card px-5 py-3 rounded-full">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold">April 2024 - Nov 2024</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {experienceHighlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 text-muted-foreground group"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                        transition: `all 0.5s ease ${600 + i * 100}ms`,
                      }}
                    >
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                      <span className="group-hover:text-foreground transition-colors">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-6 border-t border-border">
                  {["Node.js", "React.js", "PostgreSQL", "Express.js", "RESTful APIs", "Git", "Docker", "AWS"].map(
                    (tech, i) => (
                      <span
                        key={i}
                        className="skill-pill"
                        style={{
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? "translateY(0)" : "translateY(10px)",
                          transition: `all 0.4s ease ${800 + i * 50}ms`,
                        }}
                      >
                        {tech}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
