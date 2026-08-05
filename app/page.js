'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, Github, Linkedin, Mail, ExternalLink, Code2, Layout, Rocket,
  Palette, Plug, Gauge, Check, Loader2, MapPin, Calendar, Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'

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
  },
  {
    title: 'Gym Landing Page',
    tag: 'Landing Page',
    tech: ['React', 'Tailwind', 'Node.js'],
    img: 'https://images.unsplash.com/photo-1487338875411-8880f74114a2?w=1200&q=80',
  },
  {
    title: 'Restaurant Website',
    tag: 'Business Website',
    tech: ['Next.js', 'MongoDB', 'REST API'],
    img: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=1200&q=80',
  },
  {
    title: 'Personal Brand Portfolio',
    tag: 'Portfolio',
    tech: ['Next.js', 'Framer Motion', 'Tailwind'],
    img: 'https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?w=1200&q=80',
  },
]

const skills = {
  Frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'REST APIs'],
  Database: ['MongoDB', 'MySQL'],
  Tools: ['Git', 'GitHub', 'Vercel', 'Postman'],
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-6 mt-4">
        <div className="glass rounded-full px-5 py-3 flex items-center justify-between shadow-sm">
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white text-sm">VP</span>
            <span className="hidden sm:inline">Vaibhav Puri</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-600">
            <a href="#about" className="hover:text-slate-900 transition">About</a>
            <a href="#services" className="hover:text-slate-900 transition">Services</a>
            <a href="#work" className="hover:text-slate-900 transition">Work</a>
            <a href="#skills" className="hover:text-slate-900 transition">Skills</a>
            <a href="#contact" className="hover:text-slate-900 transition">Contact</a>
          </nav>
          <Button asChild size="sm" className="rounded-full bg-slate-900 hover:bg-slate-800">
            <a href="#contact">Book a Call <ArrowRight className="ml-1 h-4 w-4" /></a>
          </Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 grid-bg radial-fade" />
      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-400/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div {...fadeUp}>
          <Badge variant="outline" className="rounded-full border-slate-200 bg-white/70 backdrop-blur px-4 py-1.5 text-slate-700">
            <Sparkles className="mr-1.5 h-3.5 w-3.5 text-blue-600" />
            Available for Freelance Projects
          </Badge>
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
          className="mt-6 text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-slate-900 leading-[1.05]"
        >
          Building <span className="gradient-text">Fast, Modern</span><br />
          & High-Converting Websites
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="mt-6 max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed"
        >
          I help startups, personal brands, and local businesses build modern web experiences using
          <span className="text-slate-900 font-medium"> React, Next.js, and Node.js</span>.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.15 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button asChild size="lg" className="rounded-full bg-slate-900 hover:bg-slate-800 h-12 px-7">
            <a href="#work">View My Work <ArrowRight className="ml-1.5 h-4 w-4" /></a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 border-slate-300 bg-white/70 backdrop-blur">
            <a href="#contact">Book a Call</a>
          </Button>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { k: '1+', v: 'Years Experience' },
            { k: 'Full Stack', v: 'Developer' },
            { k: 'React · Next.js', v: 'Node.js' },
            { k: 'Freelance', v: 'Available Now' },
          ].map((s, i) => (
            <div key={i} className="glass rounded-2xl p-4 text-left">
              <div className="text-lg font-semibold text-slate-900">{s.k}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div {...fadeUp} className="max-w-2xl">
          {eyebrow && <div className="text-sm font-medium text-blue-600 mb-3">{eyebrow}</div>}
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-slate-600 leading-relaxed">{subtitle}</p>}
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
      title="Full Stack Developer building for the modern web."
      subtitle="I'm Vaibhav Puri — passionate about crafting scalable web applications with a focus on clean code, performance, and delightful user experiences."
    >
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Code2, title: 'Clean Code', desc: 'Readable, maintainable code that scales with your business.' },
          { icon: Gauge, title: 'Performance First', desc: 'Optimized for speed, SEO, and conversion from day one.' },
          { icon: Sparkles, title: 'Great UX', desc: 'Interfaces that feel effortless and premium to use.' },
        ].map((f, i) => (
          <motion.div key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
            <Card className="h-full border-slate-200/70 rounded-2xl hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="h-11 w-11 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{f.desc}</p>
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
            <Card className="group h-full border-slate-200/70 rounded-2xl hover:border-slate-900/20 hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <CardContent className="p-6">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-semibold text-slate-900 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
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
            <Card className="group overflow-hidden border-slate-200/70 rounded-3xl hover:shadow-xl transition-all">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white/90 text-slate-900 hover:bg-white backdrop-blur border-0">{p.tag}</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900">{p.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="rounded-full font-normal bg-slate-100 text-slate-700 hover:bg-slate-100">{t}</Badge>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <Button size="sm" className="rounded-full bg-slate-900 hover:bg-slate-800">
                    Live Demo <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                  <Button size="sm" variant="outline" className="rounded-full border-slate-300">
                    <Github className="mr-1.5 h-3.5 w-3.5" /> GitHub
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
            <Card className="h-full border-slate-200/70 rounded-2xl">
              <CardContent className="p-6">
                <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">{cat}</div>
                <ul className="mt-4 space-y-2.5">
                  {list.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-slate-800">
                      <Check className="h-4 w-4 text-blue-600" />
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

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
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
      <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-500/5 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
          <div className="text-sm font-medium text-blue-600 mb-3">Get in touch</div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
            Let&apos;s build something amazing.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Have a project in mind? Send me the details and I&apos;ll get back within 24 hours.
          </p>
        </motion.div>

        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mt-12">
          <Card className="border-slate-200/70 rounded-3xl shadow-lg shadow-slate-900/5">
            <CardContent className="p-6 md:p-10">
              {status === 'success' ? (
                <div className="text-center py-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 mb-4">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-semibold text-slate-900">Message sent!</h3>
                  <p className="mt-2 text-slate-600">Thanks for reaching out. I&apos;ll be in touch shortly.</p>
                  <Button onClick={() => setStatus('idle')} variant="outline" className="mt-6 rounded-full">
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700">Name</label>
                      <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-11 rounded-xl" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700">Email</label>
                      <Input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1.5 h-11 rounded-xl" placeholder="you@company.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Company (optional)</label>
                    <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1.5 h-11 rounded-xl" placeholder="Company or brand" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">Project Details</label>
                    <Textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1.5 rounded-xl min-h-[140px]" placeholder="Tell me about your project, timeline, and goals..." />
                  </div>

                  {status === 'error' && (
                    <div className="text-sm text-red-600">{errorMsg}</div>
                  )}

                  <Button type="submit" disabled={status === 'loading'} size="lg" className="w-full rounded-full h-12 bg-slate-900 hover:bg-slate-800">
                    {status === 'loading' ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</>) : (<>Let&apos;s Build Something Amazing <ArrowRight className="ml-2 h-4 w-4" /></>)}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@vaibhavpuri.dev" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition text-sm text-slate-700">
              <Mail className="h-4 w-4" /> Email
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition text-sm text-slate-700">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 transition text-sm text-slate-700">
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
    <footer className="border-t border-slate-200/70 py-10">
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          <span className="font-semibold text-slate-900">Vaibhav Puri</span> · Full Stack Web Developer
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> Available for Freelance</span>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-slate-900">LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-900">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Skills />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
