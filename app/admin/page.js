'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Lock, Loader2, Mail, User, Building2, Calendar, Sparkles, Clock, Layers,
  CheckCircle2, XCircle, AlertCircle, LogOut, Inbox, Bot, ChevronDown, ChevronUp, Copy, Trash2, Download
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const TOKEN_KEY = 'vp_admin_token'

function StatusBadge({ status }) {
  if (!status) return null
  const map = {
    sent: { icon: CheckCircle2, cls: 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400', label: 'Sent' },
    skipped: { icon: AlertCircle, cls: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400', label: 'Skipped' },
    failed: { icon: XCircle, cls: 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400', label: 'Failed' },
    'pending-domain': { icon: AlertCircle, cls: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400', label: 'Pending domain' },
  }
  const info = map[status] || { icon: AlertCircle, cls: 'bg-slate-100 text-slate-700', label: status }
  const Icon = info.icon
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${info.cls}`}>
      <Icon className="h-3 w-3" /> {info.label}
    </span>
  )
}

function formatDate(iso) {
  if (!iso) return ''
  try {
    const d = new Date(iso)
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  } catch { return iso }
}

function ContactCard({ c, onDelete }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const copyDraft = () => {
    if (!c.aiDraft?.body) return
    navigator.clipboard.writeText(c.aiDraft.body)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDelete = async () => {
    if (!confirm(`Delete lead from ${c.name}? This can't be undone.`)) return
    setDeleting(true)
    try { await onDelete(c.id) } finally { setDeleting(false) }
  }

  return (
    <Card className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
              {c.name?.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <div className="font-semibold text-slate-900 dark:text-white">{c.name}</div>
                {c.company && <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1"><Building2 className="h-3 w-3" />{c.company}</span>}
              </div>
              <a href={`mailto:${c.email}`} className="text-sm text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" /> {c.email}
              </a>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{c.message}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 text-xs text-slate-500 dark:text-slate-400 flex-shrink-0">
            <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(c.createdAt)}</span>
            <div className="flex flex-col gap-1 items-end">
              <div className="inline-flex items-center gap-1"><span className="text-[10px] text-slate-400">Owner:</span><StatusBadge status={c.emailStatus} /></div>
              <div className="inline-flex items-center gap-1"><span className="text-[10px] text-slate-400">Visitor:</span><StatusBadge status={c.visitorEmailStatus} /></div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setOpen(!open)} className="rounded-full dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/10">
            {open ? <><ChevronUp className="mr-1 h-3.5 w-3.5" /> Hide AI draft</> : <><ChevronDown className="mr-1 h-3.5 w-3.5" /> View AI-drafted reply</>}
          </Button>
          <Button size="sm" asChild className="rounded-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
            <a href={`mailto:${c.email}?subject=${encodeURIComponent(c.aiDraft?.subject || 'Re: your inquiry')}&body=${encodeURIComponent(c.aiDraft?.body || '')}`}>
              <Mail className="mr-1 h-3.5 w-3.5" /> Reply in Gmail
            </a>
          </Button>
          <Button size="sm" variant="ghost" onClick={handleDelete} disabled={deleting} className="rounded-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-500/10 ml-auto">
            {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
          </Button>
        </div>

        {open && c.aiDraft && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 rounded-xl border border-blue-100 dark:border-cyan-500/20 bg-gradient-to-br from-blue-50/60 to-cyan-50/60 dark:from-blue-500/5 dark:to-cyan-500/5 p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-medium text-blue-700 dark:text-cyan-300 inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> AI-drafted reply
              </div>
              <Button size="sm" variant="ghost" onClick={copyDraft} className="h-7 rounded-full text-xs">
                <Copy className="mr-1 h-3 w-3" /> {copied ? 'Copied!' : 'Copy body'}
              </Button>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-2"><b>Subject:</b> {c.aiDraft.subject}</div>
            <div className="text-sm text-slate-800 dark:text-slate-100 whitespace-pre-wrap leading-relaxed">{c.aiDraft.body}</div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

function EstimateCard({ e, onDelete }) {
  const est = e.estimate || {}
  const captured = !!e.leadEmail
  const [deleting, setDeleting] = useState(false)
  const handleDelete = async () => {
    if (!confirm('Delete this estimate? This can\'t be undone.')) return
    setDeleting(true)
    try { await onDelete(e.id) } finally { setDeleting(false) }
  }
  return (
    <Card className={`border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl overflow-hidden ${captured ? 'ring-1 ring-blue-200 dark:ring-cyan-500/20' : ''}`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-0">{est.projectType || 'Project'}</Badge>
            <Badge className="rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-0 font-normal">{est.complexity || '—'}</Badge>
            <Badge className="rounded-full bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 border-0 font-normal inline-flex items-center gap-1">
              <Clock className="h-3 w-3" /> {est.timelineWeeks?.min || '?'}–{est.timelineWeeks?.max || '?'} weeks
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(e.createdAt)}</span>
            <button onClick={handleDelete} disabled={deleting} className="h-7 w-7 rounded-full text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 inline-flex items-center justify-center transition">
              {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {captured ? (
          <div className="mt-3 rounded-xl border border-blue-200/60 dark:border-cyan-400/20 bg-blue-50/50 dark:bg-blue-500/5 p-3 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center text-xs font-semibold flex-shrink-0">
              {(e.leadName || 'A').split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-slate-900 dark:text-white">{e.leadName || 'Anonymous lead'}</div>
              <a href={`mailto:${e.leadEmail}`} className="text-xs text-blue-600 dark:text-cyan-400 hover:underline">{e.leadEmail}</a>
            </div>
            <Badge className="rounded-full bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border-0 text-[10px]">Warm lead</Badge>
          </div>
        ) : (
          <div className="mt-3 text-xs text-slate-400 dark:text-slate-500">No contact captured (anonymous estimate)</div>
        )}

        <div className="mt-3">
          <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium mb-1">Their idea</div>
          <p className="text-sm text-slate-700 dark:text-slate-200 line-clamp-3">{e.idea}</p>
        </div>

        {est.summary && (
          <div className="mt-3">
            <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium mb-1 inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> AI summary
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{est.summary}</p>
          </div>
        )}

        {est.recommendedStack?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {est.recommendedStack.map((s) => (
              <span key={s} className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-cyan-300">{s}</span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function Login({ onLogin }) {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Login failed')
      localStorage.setItem(TOKEN_KEY, data.token)
      onLogin(data.token)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white mb-4 shadow-lg shadow-blue-600/30">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Admin Dashboard</h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">Enter your password to view leads</p>
        </div>
        <Card className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl">
          <CardContent className="p-6">
            <form onSubmit={submit} className="space-y-4">
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="h-11 rounded-xl dark:bg-slate-950/50 dark:border-white/10 dark:text-white"
                autoFocus
              />
              {error && <div className="text-sm text-red-600 dark:text-red-400">{error}</div>}
              <Button type="submit" disabled={loading || !password} className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Signing in...</> : 'Sign in'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Dashboard({ token, onLogout }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('contacts')
  const [exporting, setExporting] = useState(false)

  const loadData = async () => {
    try {
      const res = await fetch('/api/admin/data', { method: 'POST', headers: { 'x-admin-token': token, 'Content-Type': 'application/json' }, body: '{}' })
      if (res.status === 401) { onLogout(); return }
      const d = await res.json()
      setData(d)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [token])

  const handleDelete = async (collection, id) => {
    const res = await fetch('/api/admin/delete', {
      method: 'POST',
      headers: { 'x-admin-token': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ collection, id }),
    })
    if (res.ok) {
      setData((prev) => ({
        ...prev,
        [collection]: prev[collection].filter((x) => x.id !== id),
        stats: {
          ...prev.stats,
          totalContacts: collection === 'contacts' ? prev.stats.totalContacts - 1 : prev.stats.totalContacts,
          totalEstimates: collection === 'estimates' ? prev.stats.totalEstimates - 1 : prev.stats.totalEstimates,
          capturedLeads: collection === 'estimates' ? prev.estimates.filter((e) => e.id !== id && e.leadEmail).length : prev.stats.capturedLeads,
        },
      }))
    }
  }

  const handleExport = async (kind) => {
    setExporting(true)
    try {
      const res = await fetch('/api/admin/export', {
        method: 'POST',
        headers: { 'x-admin-token': token, 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind }),
      })
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${kind}-${new Date().toISOString().slice(0, 10)}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      alert(err.message)
    } finally {
      setExporting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
      </div>
    )
  }

  const stats = data?.stats || { totalContacts: 0, totalEstimates: 0, capturedLeads: 0 }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur border-b border-slate-200/70 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-semibold text-sm">VP</div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Admin Dashboard</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Leads & estimates</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">← Back to site</a>
            <Button variant="outline" size="sm" onClick={onLogout} className="rounded-full dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/10">
              <LogOut className="mr-1 h-3.5 w-3.5" /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: 'Contacts', value: stats.totalContacts, icon: Inbox, color: 'from-blue-600 to-cyan-500' },
            { label: 'Estimates', value: stats.totalEstimates, icon: Bot, color: 'from-purple-600 to-pink-500' },
            { label: 'Warm Leads', value: stats.capturedLeads, icon: User, color: 'from-emerald-600 to-teal-500' },
          ].map((s) => (
            <Card key={s.label} className="border-slate-200/70 dark:border-white/10 dark:bg-slate-900/50 rounded-2xl">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">{s.label}</div>
                    <div className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">{s.value}</div>
                  </div>
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${s.color} text-white flex items-center justify-center`}>
                    <s.icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          {[
            { key: 'contacts', label: `Contacts (${data?.contacts?.length || 0})` },
            { key: 'estimates', label: `Estimates (${data?.estimates?.length || 0})` },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                tab === t.key
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-white/20'
              }`}
            >
              {t.label}
            </button>
          ))}
          <div className="ml-auto">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleExport(tab)}
              disabled={exporting}
              className="rounded-full dark:border-white/15 dark:text-slate-100 dark:hover:bg-white/10"
            >
              {exporting ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Download className="mr-1.5 h-3.5 w-3.5" />}
              Export CSV
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-3">
          {tab === 'contacts' && (
            data?.contacts?.length > 0
              ? data.contacts.map((c) => <ContactCard key={c.id} c={c} onDelete={(id) => handleDelete('contacts', id)} />)
              : <div className="text-center py-16 text-slate-500 dark:text-slate-400">No contact submissions yet.</div>
          )}
          {tab === 'estimates' && (
            data?.estimates?.length > 0
              ? data.estimates.map((e) => <EstimateCard key={e.id} e={e} onDelete={(id) => handleDelete('estimates', id)} />)
              : <div className="text-center py-16 text-slate-500 dark:text-slate-400">No estimates yet.</div>
          )}
        </div>
      </main>
    </div>
  )
}

export default function AdminPage() {
  const [token, setToken] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY)
    if (saved) setToken(saved)
    setReady(true)
  }, [])

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
  }

  if (!ready) return <div className="min-h-screen bg-white dark:bg-slate-950" />
  if (!token) return <Login onLogin={setToken} />
  return <Dashboard token={token} onLogout={logout} />
}
