"use client"

import { motion } from "framer-motion"
import { HiHeart } from "react-icons/hi"
import { FaGithub, FaLinkedin, FaTwitter, FaDribbble, FaEnvelope } from "react-icons/fa"

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/johndoe",
    color: "hover:text-gray-400",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: "https://linkedin.com/in/johndoe",
    color: "hover:text-blue-400",
  },
  {
    name: "Twitter",
    icon: FaTwitter,
    href: "https://twitter.com/johndoe",
    color: "hover:text-blue-400",
  },
  {
    name: "Dribbble",
    icon: FaDribbble,
    href: "https://dribbble.com/johndoe",
    color: "hover:text-pink-400",
  },
  {
    name: "Email",
    icon: FaEnvelope,
    href: "mailto:john.doe@example.com",
    color: "hover:text-green-400",
  },
]

const quickLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-secondary/10 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-foreground mb-4">Sachin Karunarathna</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Software Engineer passionate about creating exceptional digital experiences through clean code and
              thoughtful design.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-muted-foreground transition-colors ${social.color}`}
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-foreground mb-4">Get In Touch</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Colombo, Sri Lanka</p>
              <p>
                <a
                  href="mailto:sachinkaru.tm@gmail.com"
                  className="hover:text-primary transition-colors"
                >
                  sachinkaru.tm@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+94763901594"
                  className="hover:text-primary transition-colors"
                >
                  +94 (76) 390-1594
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {currentYear} Sachin Karunarathna. Made with <HiHeart className="w-4 h-4 text-red-500" /> using Next.js & Three.js
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
