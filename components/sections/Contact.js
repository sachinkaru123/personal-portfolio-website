"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiPaperAirplane,
  HiClipboardCopy,
  HiCheck,
  HiExternalLink,
} from "react-icons/hi"
import { FaWhatsapp } from "react-icons/fa"

const WHATSAPP_NUMBER = "94763901594"
const EMAIL_ADDRESS = "sachinkaru.tm@gmail.com"

const contactInfo = [
  {
    icon: HiMail,
    label: "Email",
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
  },
  {
    icon: HiPhone,
    label: "Phone",
    value: "+94 76 390 1594",
    href: "tel:+94763901594",
  },
  {
    icon: HiLocationMarker,
    label: "Location",
    value: "Colombo, Sri Lanka",
    href: "#",
  },
]

const channels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: FaWhatsapp,
    accent: "#25D366",
    headline: "Chat on WhatsApp",
    note: "Fastest route to me. Good for quick questions, scoping calls and same-day replies.",
    action: "Open WhatsApp",
  },
  {
    id: "email",
    label: "Email",
    icon: HiMail,
    accent: "var(--primary)",
    headline: "Send an email",
    note: "Best for detailed briefs, requirements documents and anything with attachments.",
    action: "Open Email App",
  },
]

const topics = [
  { label: "Project inquiry", subject: "Project inquiry", starter: "I have a project I'd like to build. " },
  { label: "Job opportunity", subject: "Job opportunity", starter: "I'd like to discuss a role with you. " },
  { label: "Collaboration", subject: "Collaboration", starter: "I'd like to collaborate on something. " },
  { label: "Consultation", subject: "Technical consultation", starter: "I need advice on a technical decision. " },
]

export default function Contact() {
  const [channel, setChannel] = useState("whatsapp")
  const [form, setForm] = useState({ name: "", subject: "", message: "" })
  const [activeTopic, setActiveTopic] = useState(null)
  const [touched, setTouched] = useState(false)
  const [copied, setCopied] = useState(false)

  const activeChannel = channels.find((item) => item.id === channel)
  const isEmail = channel === "email"

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const applyTopic = (topic) => {
    const isSameTopic = activeTopic === topic.label
    setActiveTopic(isSameTopic ? null : topic.label)
    setForm((prev) => ({
      ...prev,
      subject: isSameTopic ? "" : topic.subject,
      message: isSameTopic ? prev.message : prev.message || topic.starter,
    }))
  }

  // The composed message is shared by both channels, so switching never loses typing.
  const composed = useMemo(() => {
    const name = form.name.trim()
    const subject = form.subject.trim() || "Portfolio enquiry"
    const message = form.message.trim()

    const greeting = name ? `Hi Sachin, this is ${name}.` : "Hi Sachin,"
    const signature = name ? `\n\n- ${name}` : ""

    return {
      subject,
      emailBody: `${greeting}\n\n${message}${signature}`,
      whatsappText: `${greeting}\n\n*${subject}*\n${message}`,
    }
  }, [form])

  const deepLink = isEmail
    ? `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(composed.subject)}&body=${encodeURIComponent(
        composed.emailBody,
      )}`
    : `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composed.whatsappText)}`

  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${encodeURIComponent(
    composed.subject,
  )}&body=${encodeURIComponent(composed.emailBody)}`

  const isValid = form.message.trim().length >= 10
  const preview = isEmail ? composed.emailBody : composed.whatsappText

  const handleSend = (event) => {
    setTouched(true)
    if (!isValid) {
      event.preventDefault()
      return
    }
    setActiveTopic(null)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(isEmail ? EMAIL_ADDRESS : `+${WHATSAPP_NUMBER}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Clipboard unavailable:", error)
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Have a project in mind or want to collaborate? I'd love to hear from you. Let's create something amazing
            together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left column - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Let's start a conversation</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                I'm always interested in new opportunities, whether it's a full-time position, freelance project, or
                just a chat about technology and innovation.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <a href={info.href} className="text-foreground font-medium hover:text-primary transition-colors">
                      {info.value}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Response time */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h4 className="font-semibold text-foreground mb-2">Quick Response</h4>
              <p className="text-sm text-muted-foreground">
                I typically respond to messages within 24 hours. For urgent inquiries, feel free to call directly.
              </p>
            </div>
          </motion.div>

          {/* Right column - Channel switcher */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-xl font-semibold text-foreground mb-1">Pick how you want to reach me</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Write your message below and it opens pre-filled in your app. Nothing is stored on this site.
            </p>

            {/* Channel switcher */}
            <div
              role="tablist"
              aria-label="Contact channel"
              className="relative grid grid-cols-2 gap-1 p-1 bg-secondary rounded-xl mb-6"
            >
              {channels.map((item) => {
                const isActive = channel === item.id
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setChannel(item.id)}
                    className={`relative flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="contact-channel-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-primary"
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Channel panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={channel}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="space-y-5"
              >
                {/* Channel note */}
                <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/60 border border-border">
                  <span
                    className="p-2 rounded-lg shrink-0"
                    style={{ backgroundColor: `color-mix(in oklab, ${activeChannel.accent} 15%, transparent)` }}
                  >
                    <activeChannel.icon className="w-5 h-5" style={{ color: activeChannel.accent }} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{activeChannel.headline}</p>
                    <p className="text-sm text-muted-foreground mt-0.5">{activeChannel.note}</p>
                  </div>
                </div>

                {/* Topic shortcuts */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">What is it about?</p>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <button
                        key={topic.label}
                        type="button"
                        onClick={() => applyTopic(topic)}
                        aria-pressed={activeTopic === topic.label}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          activeTopic === topic.label
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-secondary text-secondary-foreground border-border hover:border-primary/50"
                        }`}
                      >
                        {topic.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fields */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Your name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="Jane Perera"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="Project inquiry"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    onBlur={() => setTouched(true)}
                    className={`w-full px-4 py-3 bg-background border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none ${
                      touched && !isValid ? "border-destructive" : "border-border"
                    }`}
                    placeholder="Tell me about your project or idea..."
                  />
                  {touched && !isValid && (
                    <p className="mt-1 text-sm text-destructive">Please write at least 10 characters.</p>
                  )}
                </div>

                {/* Live preview of what gets pre-filled */}
                <AnimatePresence initial={false}>
                  {form.message.trim() && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-xl border border-dashed border-border bg-secondary/40 p-4">
                        <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">
                          Preview
                        </p>
                        {isEmail && (
                          <p className="text-xs text-muted-foreground mb-2">
                            To: {EMAIL_ADDRESS} &middot; Subject: {composed.subject}
                          </p>
                        )}
                        <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{preview}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions */}
                <div className="space-y-3">
                  <a
                    href={isValid ? deepLink : undefined}
                    onClick={handleSend}
                    target={isEmail ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    aria-disabled={!isValid}
                    className={`w-full px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                      isValid
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-primary/50 text-primary-foreground/70 cursor-not-allowed"
                    }`}
                  >
                    <HiPaperAirplane className="w-4 h-4" />
                    {activeChannel.action}
                  </a>

                  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {copied ? <HiCheck className="w-4 h-4 text-green-500" /> : <HiClipboardCopy className="w-4 h-4" />}
                      {copied ? "Copied" : isEmail ? "Copy address" : "Copy number"}
                    </button>

                    {isEmail && (
                      <a
                        href={isValid ? gmailLink : undefined}
                        onClick={handleSend}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 text-sm transition-colors ${
                          isValid
                            ? "text-muted-foreground hover:text-foreground"
                            : "text-muted-foreground/50 cursor-not-allowed"
                        }`}
                      >
                        <HiExternalLink className="w-4 h-4" />
                        Open in Gmail instead
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
