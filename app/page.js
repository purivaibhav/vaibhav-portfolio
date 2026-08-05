'use client'

import { useState, useEffect } from 'react'
import Script from 'next/script'
import { motion } from 'framer-motion'
import {
  ArrowRight, Github, Linkedin, Mail, ExternalLink, Code2, Layout, Rocket,
  Palette, Plug, Gauge, Check, Loader2, Sparkles, Sun, Moon, Star, Quote, Calendar
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion'
import FloatingAssistant from '@/components/floating-assistant'
import Estimator from '@/components/estimator'

const CONTACT_EMAIL = 'purivaibhav785@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/vaibhav-puri-182b51375/'
const GITHUB_URL = 'https://github.com/'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

const services = [
  { icon: Layout, title: 'Business Website Development', desc: 'Fast, elegant websites tailored to your brand and business goals.' },
  { icon: Rocket, title: 'Landing Page Development', desc: 'High-converting landing pages built to drive leads and sales.' },
  { icon: Code2, title: 'Full Stack Web Applications', desc: 'Scalable applications using React, Next.js, Node.js and MongoDB.' },
  { icon: Palette, title: 'Website Redesign', desc: 'Modernize your existing website with a premium refreshed design.' },
  { icon: Plug, title: 'API Integration', desc: 'Seamless integration with third-party APIs, payments, and services.' },
  { icon: Gauge, title: 'Performance Optimization', desc: 'Lighthouse scores that fly. Faster loads, better SEO, happier users.' },
]

const projects = [
  {
    title: 'Modern Dental Clinic Website',
    tag: 'Business Website',
    tech: ['Next.js', 'Tailwind', 'Framer Motion'],
    img: 'https://images.unsplash.com/photo-1519222970733-f546218fa6d7?w=1200&q=80',
    live: 'https://www.chiseldental.co.in/',
  },
  {
    title: 'Gym Landing Page',
    tag: 'Landing Page',
    tech: ['React', 'Tailwind', 'Node.js'],
    img: 'https://images.unsplash.com/photo-1487338875411-8880f74114a2?w=1200&q=80',
    live: 'https://starkfitnesskochi.com/',
  },
  {
    title: 'Restaurant Website',
    tag: 'Business Website',
    tech: ['Next.js', 'MongoDB', 'REST API'],
    img: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=1200&q=80',
    live: 'https://www.pizzaexpress.com/',
  },
  {
    title: 'Personal Brand Portfolio',
    tag: 'Portfolio',
    tech: ['Next.js', 'Framer Motion', 'Tailwind'],
    img: 'https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?w=1200&q=80',
    live: '/',
  },
]

const CALENDLY_URL = 'https://calendly.com/purivaibhav785/30min'

function openCalendly(e) {
  if (e) e.preventDefault()
  if (typeof window !== 'undefined' && window.Calendly) {
    window.Calendly.initPopupWidget({ url: CALENDLY_URL })
    return false
  }
  // Fallback: open in new tab if the widget hasn't loaded yet
  if (typeof window !== 'undefined') window.open(CALENDLY_URL, '_blank')
  return false
}

const skills = {
  Frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  Database: ['MongoDB', 'MySQL'],
  Tools: ['Git', 'GitHub', 'Vercel', 'Postman'],
}

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Founder, NimbusDental',
    initials: 'AM',
    quote: 'Vaibhav delivered our clinic website ahead of schedule and it looks incredibly premium. Bookings from the site have doubled in a month.',
  },
  {
    name: 'Sarah Klein',
    role: 'Marketing Lead, PulseFit',
    initials: 'SK',
    quote: 'Clean code, blazing fast landing page, and thoughtful UX. Our lead form conversion went from 2.1% to 6.4% after launch.',
  },
  {
    name: 'Rohan Verma',
    role: 'Owner, Tandoor House',
    initials: 'RV',
    quote: 'He translated our vibe into a beautiful, responsive website. Loading is instant and the reservation flow just works. Highly recommend.',
  },
]

const faqs = [
  {
    q: 'How long does a project take?',
    a: 'Landing pages typically take 5\u201310 days, business websites 2\u20134 weeks, and full stack applications 4\u20138 weeks depending on scope. You get a clear timeline before we start.',
  },
  {
    q: 'What technologies do you use?',
    a: 'I build with React, Next.js, TypeScript, and Tailwind CSS on the frontend, and Node.js, Express.js, and MongoDB on the backend. Everything is deployed on modern platforms like Vercel.',
  },
  {
    q: 'Do you provide maintenance?',
    a: 'Yes \u2014 I offer monthly maintenance packages that cover bug fixes, small feature updates, dependency upgrades, and performance monitoring so your site stays fast and secure.',
  },
  {
    q: 'Can you redesign existing websites?',
    a: 'Absolutely. I regularly modernize outdated websites with premium UI, performance optimization, and SEO improvements while preserving the content and SEO equity you already have.',
  },
  {
    q: 'How do we communicate?',
    a: 'Email for async updates, plus Zoom or Google Meet calls at project milestones. You always get direct access to me \u2014 no account managers or middlemen.',
  },
]

function useDarkMode() {
  const [isDark, setIsDark] = useState(false)
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])
  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch (e) {}
    setIsDark(next)
  }
  return { isDark, toggle }
}

function ThemeToggle({ isDark, toggle }) {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-colors text-slate-700 dark:text-slate-200"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}

function Nav() {
  const { isDark, toggle } = useDarkMode()
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-6 mt-4">
        <div className="glass rounded-full px-5 py-3 flex items-center justify-between shadow-sm">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm">VP</span>
            <span className="hidden sm:inline">Vaibhav Puri</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-600 dark:text-slate-300">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition">About</a>
            <a href="#services" className="hover:text-slate-900 dark:hover:text-white transition">Services</a>
            <a href="#work" className="hover:text-slate-900 dark:hover:text-white transition">Work</a>
            <a href="#testimonials" className="hover:text-slate-900 dark:hover:text-white transition">Reviews</a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition">FAQ</a>
            <a href="#book" className="hover:text-slate-900 dark:hover:text-white transition">Book</a>
            <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle isDark={isDark} toggle={toggle} />
            <Button asChild size="sm" className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
              <a href={CALENDLY_URL} onClick={openCalendly}>Book a Call <ArrowRight className="ml-1 h-4 w-4" /></a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade" />
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-400/20 dark:bg-blue-500/15 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-400/20 dark:bg-cyan-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div {...fadeUp}>
          <Badge variant="outline" className="rounded-full border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur px-4 py-1.5 text-slate-700 dark:text-slate-200">
            <Sparkles className="mr-1.5 h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            Available for Freelance Projects
          </Badge>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
          className="mt-6 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.05]"
        >
          Building <span className="gradient-text">Fast, Modern</span><br />
          & High-Converting Websites
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
        >
          I help startups, personal brands, and local businesses build modern web experiences using
          <span className="text-slate-900 dark:text-white font-medium"> React, Next.js, and Node.js</span>.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button asChild size="lg" className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 h-12 px-7">
            <a href="#work">View My Work <ArrowRight className="ml-1.5 h-4 w-4" /></a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur dark:text-slate-100 dark:hover:bg-white/10">
            <a href={CALENDLY_URL} onClick={openCalendly}>Book a Call</a>
          </Button>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { k: '4+', v: 'Years Experience' },
            { k: 'Full Stack', v: 'Developer' },
            { k: 'React \u00b7 Next.js', v: 'Node.js' },
            { k: 'Freelance', v: 'Available Now' },
          ].map((s, i) => (
            <div key={i} className="glass rounded-2xl p-4 text-left">
              <div className="text-lg font-semibold text-slate-900 dark:text-white">{s.k}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Section({ id, eyebrow, title, subtitle, children, center }) {
  return (
    <section id={id} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...fadeUp} className={center ? 'max-w-2xl mx-auto text-center' : 'max-w-2xl'}>
          {eyebrow && <div className="text-sm font-medium text-blue-600 dark:text-cyan-400 mb-3">{eyebrow}</div>}
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{subtitle}</p>}
        </motion.div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Software Engineer building for the modern web."
      subtitle="I'm Vaibhav Puri — a Software Engineer with 4+ years of freelance experience, specializing in building modern, scalable, and high-performance web applications. I help startups, personal brands, and businesses create fast, responsive, and user-friendly digital products using React, Next.js, Node.js, and modern web technologies."
    >
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Code2, title: 'Clean Code', desc: 'Readable, maintainable code that scales with your business.' },
          { icon: Gauge, title: 'Performance First', desc: 'Optimized for speed, SEO, and conversion from day one.' },
          { icon: Sparkles, title: 'Great UX', desc: 'Interfaces that feel effortless and premium to use.' },
        ].map((f, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
            <Card className="h-full border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl hover:shadow-md dark:hover:shadow-blue-500/5 transition-shadow">
              <CardContent className="p-6">
                <div className="h-11 w-11 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="What I Do"
      title="Services designed to grow your business."
      subtitle="From landing pages to full stack applications — everything built to convert, scale, and last."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.04 }}>
            <Card className="group h-full border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl hover:border-slate-900/20 dark:hover:border-white/30 hover:shadow-lg dark:hover:shadow-blue-500/5 hover:-translate-y-0.5 transition-all">
              <CardContent className="p-6">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-semibold text-slate-900 dark:text-white text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Portfolio() {
  return (
    <Section
      id="work"
      eyebrow="Selected Work"
      title="Recent projects."
      subtitle="A selection of projects showcasing modern web experiences built for real businesses."
    >
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
            <Card className="group overflow-hidden border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-3xl hover:shadow-xl dark:hover:shadow-blue-500/10 transition-all">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 dark:bg-slate-900/80 text-slate-900 dark:text-white hover:bg-white backdrop-blur border-0">{p.tag}</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full font-normal bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10">{t}</Badge>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <Button size="sm" asChild className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                    <a href={p.live} target={p.live.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      Live Demo <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild className="rounded-full border-slate-300 dark:border-white/15 dark:bg-transparent dark:text-slate-100 dark:hover:bg-white/10">
                    <a href="https://github.com/" target="_blank" rel="noreferrer">
                      <Github className="mr-1.5 h-3.5 w-3.5" /> GitHub
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title="Tools I build with."
      subtitle="A modern stack chosen for speed, reliability, and developer experience."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(skills).map(([cat, list], i) => (
          <motion.div key={cat} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
            <Card className="h-full border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl">
              <CardContent className="p-6">
                <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium">{cat}</div>
                <ul className="mt-4 space-y-2.5">
                  {list.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-slate-800 dark:text-slate-200">
                      <Check className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                      {s}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Kind Words"
      title="What clients say."
      subtitle="Sample testimonials shown below — real client reviews will appear here as projects wrap up."
      center
    >
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.06 }}>
            <Card className="h-full border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-3xl">
              <CardContent className="p-7 flex flex-col h-full">
                <Quote className="h-6 w-6 text-blue-600/40 dark:text-cyan-400/40" />
                <div className="mt-3 flex text-amber-500">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-slate-700 dark:text-slate-200 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3 pt-5 border-t border-slate-100 dark:border-white/10">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center text-sm font-semibold">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Badge variant="outline" className="rounded-full border-dashed border-slate-300 dark:border-white/15 text-xs text-slate-500 dark:text-slate-400">
          Sample placeholders — real reviews coming soon
        </Badge>
      </div>
    </Section>
  )
}

function FAQ() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions."
      subtitle="Quick answers to what clients usually ask before we start."
      center
    >
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-slate-200/70 dark:border-white/10 rounded-2xl bg-white dark:bg-slate-900/50 px-5 data-[state=open]:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left text-slate-900 dark:text-white hover:no-underline py-5 font-medium">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 dark:text-slate-300 leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setStatus('success')
      setForm({ name: '', email: '', company: '', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-500/5 dark:bg-blue-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
          <div className="text-sm font-medium text-blue-600 dark:text-cyan-400 mb-3">Get in touch</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Let&apos;s build something amazing.
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Have a project in mind? Send me the details and I&apos;ll get back within 24 hours.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mt-12">
          <Card className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/60 rounded-3xl shadow-lg shadow-slate-900/5 dark:shadow-black/20">
            <CardContent className="p-6 md:p-10">
              {status === 'success' ? (
                <div className="text-center py-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 mb-4">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">Message sent!</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">Thanks for reaching out. I&apos;ll be in touch shortly.</p>
                  <Button onClick={() => setStatus('idle')} variant="outline" className="mt-6 rounded-full dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/10">
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Name</label>
                      <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-11 rounded-xl dark:bg-slate-950/50 dark:border-white/10 dark:text-white" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Email</label>
                      <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 h-11 rounded-xl dark:bg-slate-950/50 dark:border-white/10 dark:text-white" placeholder="you@company.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Company (optional)</label>
                    <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1.5 h-11 rounded-xl dark:bg-slate-950/50 dark:border-white/10 dark:text-white" placeholder="Company or brand" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Project Details</label>
                    <Textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 rounded-xl min-h-[140px] dark:bg-slate-950/50 dark:border-white/10 dark:text-white" placeholder="Tell me about your project, timeline, and goals..." />
                  </div>

                  {status === 'error' && (
                    <div className="text-sm text-red-600 dark:text-red-400">{errorMsg}</div>
                  )}

                  <Button type="submit" disabled={status === 'loading'} size="lg" className="w-full rounded-full h-12 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                    {status === 'loading' ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>) : (<>Let&apos;s Build Something Amazing <ArrowRight className="ml-2 h-4 w-4" /></>)}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-white/5 transition text-sm text-slate-700 dark:text-slate-200">
              <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-white/5 transition text-sm text-slate-700 dark:text-slate-200">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-white/5 transition text-sm text-slate-700 dark:text-slate-200">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-white/10 py-10 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-white">Vaibhav Puri</span> · Full Stack Web Developer
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> Available for Freelance</span>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">LinkedIn</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white">GitHub</a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-slate-900 dark:hover:text-white">Email</a>
        </div>
      </div>
    </footer>
  )
}

function Booking() {
  return (
    <section id="book" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-slate-950" />
      <div className="absolute -top-20 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute -bottom-20 left-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
          <Badge variant="outline" className="rounded-full border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur px-4 py-1.5 text-slate-700 dark:text-slate-200">
            <Calendar className="mr-1.5 h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            Book a Discovery Call
          </Badge>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Pick a time that <span className="gradient-text">works for you</span>.
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Free 30-minute call. We&apos;ll talk through your project, timeline, and how I can help — no pressure.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mt-10">
          <Card className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/60 rounded-3xl overflow-hidden shadow-lg shadow-slate-900/5">
            <CardContent className="p-0">
              <div
                className="calendly-inline-widget"
                data-url={`${CALENDLY_URL}?hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=2563EB`}
                style={{ minWidth: '320px', height: '680px' }}
              />
            </CardContent>
          </Card>
          <div className="mt-6 text-center">
            <Button asChild variant="outline" className="rounded-full border-slate-300 dark:border-white/15 dark:bg-transparent dark:text-slate-100 dark:hover:bg-white/10">
              <a href={CALENDLY_URL} target="_blank" rel="noreferrer">
                Open in Calendly <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
      <main className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <Nav />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Estimator />
        <Skills />
        <Testimonials />
        <FAQ />
        <Booking />
        <Contact />
        <Footer />
        <FloatingAssistant />
      </main>
    </>
  )
}

export default App
