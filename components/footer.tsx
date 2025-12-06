"use client"

import { ArrowUp, Heart, Github, Linkedin, Mail, ExternalLink, Sparkles } from "lucide-react"

const footerLinks = {
  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
  ],
  social: [
    { name: "GitHub", href: "https://github.com/shantanupaithankar", icon: Github },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/shantanu-paithankar007/", icon: Linkedin },
    { name: "Email", href: "mailto:shantanupaithankar12@gmail.com", icon: Mail },
  ],
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[250px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container-wrapper relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-xl text-primary-foreground shadow-lg shadow-primary/30">
                SP
              </div>
              <div>
                <h3 className="font-bold text-foreground text-2xl">Shantanu Paithankar</h3>
                <p className="text-sm text-muted-foreground">Full-Stack Developer & Backend Specialist</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md text-lg">
              Building scalable web applications and solving complex problems with clean, efficient code. Let's create
              something amazing together.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {footerLinks.social.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-foreground mb-6 text-lg">Get in Touch</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:shantanupaithankar12@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm block"
                >
                  shantanupaithankar12@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919699484087"
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  +91 9699484087
                </a>
              </li>
              <li>
                <a
                  href="https://baapcompany.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm group"
                >
                  BAAP Company
                  <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
              <li className="pt-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/30">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  <span className="text-xs font-medium text-accent">Available for hire</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground flex items-center gap-2 flex-wrap justify-center">
            <span>© {new Date().getFullYear()} Shantanu Paithankar.</span>
            <span className="flex items-center gap-1">
              Built with <Heart className="w-4 h-4 text-red-500 animate-pulse inline" /> using Next.js
            </span>
            <Sparkles className="w-4 h-4 text-primary" />
          </p>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors px-4 py-2 rounded-xl hover:bg-secondary"
          >
            Back to top
            <span className="w-10 h-10 rounded-xl glass-card flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/50 transition-all">
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
