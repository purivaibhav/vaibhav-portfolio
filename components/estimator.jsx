'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Loader2, Clock, Layers, ListChecks, AlertTriangle, ArrowRight, Bot, Mail, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const PROJECT_TYPES = ['Landing Page', 'Business Website', 'Full Stack Web App', 'Redesign', 'Other']

const EXAMPLES = [
  'A modern website for my dental clinic with online appointment booking and patient reviews.',
  'A SaaS dashboard where users can track their fitness goals with charts and social sharing.',
  'Redesign my e-commerce store to be faster and mobile-friendly with a new checkout flow.',
]

export default function Estimator() {
  const [idea, setIdea] = useState('')
  const [projectType, setProjectType] = useState('Business Website')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [estimateId, setEstimateId] = useState(null)
  const [lead, setLead] = useState({ name: '', email: '' })
  const [leadStatus, setLeadStatus] = useState('idle') // idle | loading | success | error
  const [leadError, setLeadError] = useState('')

  async function submit(e) {
    e.preventDefault()
    if (idea.trim().length < 10) { setError('Please describe your idea a bit more.'); return }
    setError(''); setLoading(true); setResult(null); setLeadStatus('idle'); setEstimateId(null)
    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, projectType }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      setResult(data.estimate)
      setEstimateId(data.estimateId)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  async function submitLead(e) {
    e.preventDefault()
    if (!lead.email || !estimateId) return
    setLeadStatus('loading'); setLeadError('')
    try {
      const res = await fetch('/api/estimate/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estimateId, name: lead.name, email: lead.email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed')
      setLeadStatus('success')
    } catch (err) {
      setLeadStatus('error')
      setLeadError(err.message || 'Something went wrong')
    }
  }

  return (
    <section id="estimator" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900" />
      <div className="absolute top-20 -left-20 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-20 -right-20 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <Badge variant="outline" className="rounded-full border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur px-4 py-1.5 text-slate-700 dark:text-slate-200">
            <Bot className="mr-1.5 h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
            AI-Powered
          </Badge>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Get an instant <span className="gradient-text">project scope</span>.
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Describe your idea below and get a rough timeline, recommended stack, and key features in seconds — no strings attached.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12"
        >
          <Card className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/60 rounded-3xl shadow-lg shadow-slate-900/5 dark:shadow-black/20">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Project type</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setProjectType(t)}
                        className={`px-3.5 py-1.5 rounded-full text-sm border transition ${
                          projectType === t
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                            : 'border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/20'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Describe your project</label>
                  <Textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="e.g. A landing page for my new coaching business with a booking form and testimonials..."
                    className="mt-1.5 rounded-xl min-h-[130px] dark:bg-slate-950/50 dark:border-white/10 dark:text-white"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {EXAMPLES.map((ex, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setIdea(ex)}
                        className="text-xs px-2.5 py-1 rounded-full border border-dashed border-slate-300 dark:border-white/15 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 hover:border-blue-500 transition"
                      >
                        Try: {ex.slice(0, 40)}…
                      </button>
                    ))}
                  </div>
                </div>

                {error && <div className="text-sm text-red-600 dark:text-red-400">{error}</div>}

                <Button type="submit" disabled={loading} size="lg" className="w-full rounded-full h-12 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                  {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing your idea...</>
                  ) : (
                    <><Sparkles className="mr-2 h-4 w-4" /> Generate Estimate</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-6"
              >
                <Card className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/60 rounded-3xl overflow-hidden">
                  <div className="px-6 md:px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4" />
                    <div className="text-sm font-medium">Your AI-generated project scope</div>
                  </div>
                  <CardContent className="p-6 md:p-8 space-y-6">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium">Summary</div>
                      <p className="mt-2 text-slate-800 dark:text-slate-100 leading-relaxed">{result.summary}</p>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
                        <Clock className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">Timeline</div>
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {result.timelineWeeks?.min}–{result.timelineWeeks?.max} weeks
                        </div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
                        <Layers className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">Complexity</div>
                        <div className="font-semibold text-slate-900 dark:text-white">{result.complexity}</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
                        <ListChecks className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">Type</div>
                        <div className="font-semibold text-slate-900 dark:text-white">{result.projectType}</div>
                      </div>
                    </div>

                    {result.recommendedStack?.length > 0 && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium">Recommended stack</div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {result.recommendedStack.map((s) => (
                            <Badge key={s} className="rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-cyan-300 border-0 font-normal">{s}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {result.keyFeatures?.length > 0 && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium">Key features</div>
                        <ul className="mt-2 grid sm:grid-cols-2 gap-1.5">
                          {result.keyFeatures.map((f, i) => (
                            <li key={i} className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {result.risks?.length > 0 && (
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5" /> Things to watch
                        </div>
                        <ul className="mt-2 space-y-1">
                          {result.risks.map((r, i) => (
                            <li key={i} className="text-sm text-slate-600 dark:text-slate-300">• {r}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="rounded-2xl border border-blue-200/60 dark:border-cyan-400/20 bg-gradient-to-br from-blue-50/70 to-cyan-50/70 dark:from-blue-500/5 dark:to-cyan-500/5 p-5">
                      {leadStatus === 'success' ? (
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 flex items-center justify-center flex-shrink-0">
                            <Check className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">Saved! Vaibhav will reach out shortly.</div>
                            <div className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">Your scope has been sent to Vaibhav along with your contact details.</div>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start gap-2 mb-3">
                            <Mail className="h-4 w-4 text-blue-600 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-semibold text-slate-900 dark:text-white text-sm">{result.nextSteps || 'Want Vaibhav to reach out?'}</div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Drop your email — I&apos;ll send your scope and follow up personally within 24 hours.</div>
                            </div>
                          </div>
                          <form onSubmit={submitLead} className="grid sm:grid-cols-[1fr_1fr_auto] gap-2">
                            <Input
                              type="text"
                              value={lead.name}
                              onChange={(e) => setLead({ ...lead, name: e.target.value })}
                              placeholder="Your name (optional)"
                              className="h-10 rounded-full dark:bg-slate-950/50 dark:border-white/10 dark:text-white"
                              disabled={leadStatus === 'loading'}
                            />
                            <Input
                              type="email"
                              required
                              value={lead.email}
                              onChange={(e) => setLead({ ...lead, email: e.target.value })}
                              placeholder="you@company.com"
                              className="h-10 rounded-full dark:bg-slate-950/50 dark:border-white/10 dark:text-white"
                              disabled={leadStatus === 'loading'}
                            />
                            <Button type="submit" size="sm" disabled={leadStatus === 'loading' || !lead.email} className="rounded-full h-10 px-5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                              {leadStatus === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Send Scope <ArrowRight className="ml-1 h-3.5 w-3.5" /></>}
                            </Button>
                          </form>
                          {leadStatus === 'error' && <div className="mt-2 text-xs text-red-600 dark:text-red-400">{leadError}</div>}
                        </>
                      )}
                    </div>

                    <div className="text-[11px] text-slate-400 dark:text-slate-500 text-center pt-2">
                      Estimates are AI-generated and approximate. Final scope confirmed after a discovery call.
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
