import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { Resend } from 'resend'
import { getOpenAI, MODEL, PORTFOLIO_CONTEXT } from '@/lib/openai'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'portfolio'
const RESEND_KEY = process.env.RESEND_API_KEY
const OWNER_EMAIL = 'purivaibhav785@gmail.com'
const OWNER_NAME = 'Vaibhav Puri'
const VERIFIED_DOMAIN = process.env.RESEND_VERIFIED_DOMAIN || ''
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || ''
// If a domain is verified in Resend, use it; otherwise fall back to sandbox sender.
const OWNER_FROM = VERIFIED_DOMAIN ? `Vaibhav Puri <hello@${VERIFIED_DOMAIN}>` : 'Vaibhav Portfolio <onboarding@resend.dev>'
const VISITOR_FROM = VERIFIED_DOMAIN ? `Vaibhav Puri <hello@${VERIFIED_DOMAIN}>` : 'Vaibhav Puri <onboarding@resend.dev>'

if (!global._mongoClientPromise) {
  const client = new MongoClient(uri)
  global._mongoClientPromise = client.connect()
}
const clientPromise = global._mongoClientPromise

async function getDb() {
  const c = await clientPromise
  return c.db(dbName)
}

function json(data, status = 200) {
  return NextResponse.json(data, { status })
}

function escapeHtml(s = '') {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

// --- AI: draft a personalized reply for a contact submission ---
async function draftReply({ name, email, company, message }) {
  const openai = getOpenAI()
  const completion = await openai.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: 'system',
        content: `You are Vaibhav Puri, a Full Stack Web Developer with 4+ years of freelance experience. Write a warm, professional, personal reply to a prospective client's inquiry.

Rules:
- 3 to 5 short paragraphs, plain conversational tone.
- Reference specifics from their message (goals, project type, timeline hints).
- Acknowledge their need, suggest 1-2 next steps (e.g. a 20-min discovery call, share more details).
- Do NOT quote a price. Do NOT invent achievements or client names.
- Sign off as "Vaibhav Puri".
- Return JSON: { "subject": string, "body": string }. The body must be plain text with \\n line breaks (no HTML).`,
      },
      {
        role: 'user',
        content: `Prospect details:
Name: ${name}
Email: ${email}
Company: ${company || 'N/A'}

Their message:
${message}`,
      },
    ],
    temperature: 0.6,
    max_tokens: 600,
    response_format: { type: 'json_object' },
  })
  const raw = completion.choices?.[0]?.message?.content || '{}'
  try {
    const parsed = JSON.parse(raw)
    return {
      subject: String(parsed.subject || `Thanks for reaching out, ${name}`).slice(0, 160),
      body: String(parsed.body || '').slice(0, 4000),
    }
  } catch {
    return { subject: `Thanks for reaching out, ${name}`, body: '' }
  }
}

// --- Send email via Resend (best-effort; failures don't break the API) ---
async function sendOwnerEmail({ name, email, company, message, draft }) {
  if (!RESEND_KEY) return { status: 'skipped', reason: 'RESEND_API_KEY not set' }
  try {
    const resend = new Resend(RESEND_KEY)
    const bodyHtml = escapeHtml(draft.body || '').replaceAll('\n', '<br />')
    const { data, error } = await resend.emails.send({
      from: OWNER_FROM,
      to: [OWNER_EMAIL],
      replyTo: email,
      subject: `[Lead] ${name}${company ? ` (${company})` : ''} — ${draft.subject}`,
      html: `
        <div style="font-family:Inter,system-ui,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#0f172a">
          <div style="border-left:4px solid #2563EB;padding:12px 16px;background:#f1f5f9;border-radius:6px;margin-bottom:20px">
            <div style="font-size:12px;color:#64748b;text-transform:uppercase;letter-spacing:0.05em;font-weight:600">New Portfolio Lead</div>
            <div style="margin-top:6px;font-size:16px"><b>${escapeHtml(name)}</b> &lt;<a href="mailto:${escapeHtml(email)}" style="color:#2563EB">${escapeHtml(email)}</a>&gt;</div>
            ${company ? `<div style="font-size:14px;color:#475569;margin-top:2px">Company: ${escapeHtml(company)}</div>` : ''}
          </div>

          <h3 style="margin:16px 0 8px;color:#0f172a">Their message</h3>
          <div style="padding:14px;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;white-space:pre-wrap">${escapeHtml(message)}</div>

          <h3 style="margin:24px 0 8px;color:#0f172a">✨ AI-drafted reply (copy, tweak, send)</h3>
          <div style="padding:16px;background:linear-gradient(135deg,#eff6ff,#ecfeff);border:1px solid #bfdbfe;border-radius:8px">
            <div style="font-size:12px;color:#0369a1;font-weight:600;margin-bottom:8px">Suggested subject: ${escapeHtml(draft.subject)}</div>
            <div style="line-height:1.6">${bodyHtml}</div>
          </div>

          <div style="margin-top:24px;font-size:12px;color:#94a3b8">Sent from your portfolio at buildwithvaibhav.com · Reply directly to reach ${escapeHtml(name)}</div>
        </div>
      `,
    })
    if (error) {
      console.error('Resend error:', error)
      return { status: 'failed', error: error.message || 'unknown' }
    }
    return { status: 'sent', id: data?.id }
  } catch (err) {
    console.error('Resend exception:', err)
    return { status: 'failed', error: err.message }
  }
}

// --- Send auto-confirmation email to the visitor ---
async function sendVisitorAutoReply({ name, email, message }) {
  if (!RESEND_KEY) return { status: 'skipped', reason: 'RESEND_API_KEY not set' }
  // Without a verified domain, Resend restricts recipients — mark as pending and skip.
  if (!VERIFIED_DOMAIN) return { status: 'pending-domain', reason: 'Verify a Resend domain to enable auto-reply to visitors' }
  try {
    const resend = new Resend(RESEND_KEY)
    const firstName = String(name).trim().split(' ')[0] || 'there'
    const preview = escapeHtml(String(message).slice(0, 240) + (message.length > 240 ? '…' : ''))
    const { data, error } = await resend.emails.send({
      from: VISITOR_FROM,
      to: [String(email).trim()],
      replyTo: OWNER_EMAIL,
      subject: `Thanks for reaching out, ${firstName} — I'll be in touch soon`,
      html: `
        <div style="font-family:Inter,system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;color:#0f172a;background:#ffffff">
          <div style="text-align:center;margin-bottom:24px">
            <div style="display:inline-block;height:56px;width:56px;border-radius:28px;background:linear-gradient(135deg,#2563EB,#06B6D4);color:white;font-weight:700;font-size:20px;line-height:56px;text-align:center">VP</div>
          </div>

          <h1 style="font-size:22px;font-weight:600;margin:0 0 12px;letter-spacing:-0.01em">Hey ${escapeHtml(firstName)}, thanks for the message!</h1>

          <p style="font-size:15px;line-height:1.65;color:#334155;margin:0 0 16px">
            I got your inquiry and I'll personally get back to you within <strong>24 hours</strong> (usually much sooner). In the meantime, feel free to reply to this email with any extra context — screenshots, references, deadlines, budget range — anything helps me give you a sharper reply.
          </p>

          <div style="margin:20px 0;padding:16px;background:#f8fafc;border-left:3px solid #2563EB;border-radius:6px">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#64748b;font-weight:600;margin-bottom:6px">Your message</div>
            <div style="font-size:14px;color:#475569;line-height:1.6;white-space:pre-wrap">${preview}</div>
          </div>

          <p style="font-size:15px;line-height:1.65;color:#334155;margin:0 0 20px">
            If your project is time-sensitive, feel free to book a quick 20-min discovery call and we can talk through it live.
          </p>

          <p style="font-size:15px;line-height:1.65;color:#334155;margin:0 0 8px">Talk soon,</p>
          <p style="font-size:15px;line-height:1.65;color:#0f172a;font-weight:600;margin:0">${OWNER_NAME}</p>
          <p style="font-size:13px;color:#64748b;margin:2px 0 0">Software Engineer · 4+ years freelance experience</p>

          <div style="margin-top:32px;padding-top:20px;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8;text-align:center">
            <a href="https://www.linkedin.com/in/vaibhav-puri-182b51375/" style="color:#2563EB;text-decoration:none;margin:0 8px">LinkedIn</a>
            ·
            <a href="mailto:${OWNER_EMAIL}" style="color:#2563EB;text-decoration:none;margin:0 8px">${OWNER_EMAIL}</a>
          </div>
        </div>
      `,
    })
    if (error) {
      console.error('Visitor auto-reply error:', error)
      return { status: 'failed', error: error.message || 'unknown' }
    }
    return { status: 'sent', id: data?.id }
  } catch (err) {
    console.error('Visitor auto-reply exception:', err)
    return { status: 'failed', error: err.message }
  }
}

export async function GET(request, { params }) {
  const p = await params
  const path = (p?.path || []).join('/')
  if (path === '' || path === 'health') {
    return json({ status: 'ok', service: 'portfolio-api' })
  }
  return json({ error: 'Not found' }, 404)
}

export async function POST(request, { params }) {
  const p = await params
  const path = (p?.path || []).join('/')

  try {
    // --- Contact form (draft AI reply + email + save) ---
    if (path === 'contact') {
      const body = await request.json()
      const { name, email, company, message } = body || {}
      if (!name || !email || !message) {
        return json({ error: 'Name, email and message are required' }, 400)
      }

      const contact = {
        id: uuidv4(),
        name: String(name).trim(),
        email: String(email).trim(),
        company: company ? String(company).trim() : '',
        message: String(message).trim(),
        createdAt: new Date().toISOString(),
      }

      // Draft the reply (best-effort). Don't block on failure.
      let draft = { subject: '', body: '' }
      try {
        draft = await draftReply(contact)
      } catch (e) {
        console.error('AI draft failed:', e.message)
      }

      const emailResult = await sendOwnerEmail({ ...contact, draft })
      const visitorEmailResult = await sendVisitorAutoReply(contact)

      const db = await getDb()
      await db.collection('contacts').insertOne({
        ...contact,
        aiDraft: draft,
        emailStatus: emailResult.status,
        emailId: emailResult.id || null,
        visitorEmailStatus: visitorEmailResult.status,
        visitorEmailId: visitorEmailResult.id || null,
      })

      return json({ ok: true, id: contact.id, emailStatus: emailResult.status, visitorEmailStatus: visitorEmailResult.status })
    }

    // --- AI Chatbot (streaming) ---
    if (path === 'chat') {
      const body = await request.json()
      const messages = Array.isArray(body?.messages) ? body.messages : []
      if (messages.length === 0) return json({ error: 'messages required' }, 400)

      const trimmed = messages.slice(-20).map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content || '').slice(0, 4000),
      }))

      const openai = getOpenAI()
      const stream = await openai.chat.completions.create({
        model: MODEL,
        messages: [{ role: 'system', content: PORTFOLIO_CONTEXT }, ...trimmed],
        temperature: 0.5,
        max_tokens: 400,
        stream: true,
      })

      const encoder = new TextEncoder()
      const readable = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of stream) {
              const token = chunk.choices?.[0]?.delta?.content || ''
              if (token) controller.enqueue(encoder.encode(token))
            }
            controller.close()
          } catch (err) {
            controller.error(err)
          }
        },
      })

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          'X-Accel-Buffering': 'no',
        },
      })
    }

    // --- Project Idea Estimator (JSON) ---
    if (path === 'estimate') {
      const body = await request.json()
      const idea = String(body?.idea || '').trim()
      const projectType = String(body?.projectType || 'Web app').trim()
      if (idea.length < 10) return json({ error: 'Please describe your idea in at least 10 characters.' }, 400)

      const openai = getOpenAI()
      const completion = await openai.chat.completions.create({
        model: MODEL,
        messages: [
          {
            role: 'system',
            content:
              `You are Vaibhav Puri, a Software Engineer with 4+ years freelance experience, estimating a client's project. Be honest and conservative.
Return STRICT JSON with these exact keys:
{
  "summary": string (2-3 sentences describing the project),
  "projectType": string (one of: Landing Page, Business Website, Full Stack Web App, Redesign, Other),
  "timelineWeeks": { "min": number, "max": number },
  "complexity": string (Low | Medium | High),
  "recommendedStack": string[] (3-6 items from: Next.js, React, Tailwind CSS, Node.js, Express.js, MongoDB, TypeScript, REST APIs, Framer Motion, Vercel),
  "keyFeatures": string[] (4-7 concrete features),
  "risks": string[] (2-3 items),
  "nextSteps": string (one friendly sentence inviting them to book a call)
}
Do NOT quote a price. Timeline reference: Landing 1-2 weeks, Business Website 2-4 weeks, Full Stack App 4-8 weeks.`,
          },
          { role: 'user', content: `Project type hint: ${projectType}\n\nIdea:\n${idea}` },
        ],
        temperature: 0.3,
        max_tokens: 700,
        response_format: { type: 'json_object' },
      })

      const text = completion.choices?.[0]?.message?.content || '{}'
      let estimate
      try { estimate = JSON.parse(text) } catch { return json({ error: 'Model returned invalid JSON' }, 502) }

      const estimateId = uuidv4()
      try {
        const db = await getDb()
        await db.collection('estimates').insertOne({
          id: estimateId,
          idea,
          projectType,
          estimate,
          leadEmail: null,
          leadName: null,
          createdAt: new Date().toISOString(),
        })
      } catch (e) { console.error('estimate log failed', e.message) }

      return json({ ok: true, estimateId, estimate })
    }

    // --- Estimator Lead Capture (attach email to a saved estimate + notify owner) ---
    if (path === 'estimate/lead') {
      const body = await request.json()
      const { estimateId, name, email } = body || {}
      if (!estimateId || !email) return json({ error: 'estimateId and email required' }, 400)

      const db = await getDb()
      const estimateDoc = await db.collection('estimates').findOne({ id: String(estimateId) })
      if (!estimateDoc) return json({ error: 'Estimate not found' }, 404)

      await db.collection('estimates').updateOne(
        { id: String(estimateId) },
        { $set: { leadEmail: String(email).trim(), leadName: name ? String(name).trim() : null, capturedAt: new Date().toISOString() } }
      )

      // Notify owner via Resend (best-effort)
      let emailStatus = 'skipped'
      if (RESEND_KEY) {
        try {
          const est = estimateDoc.estimate || {}
          const resend = new Resend(RESEND_KEY)
          const stack = (est.recommendedStack || []).map(escapeHtml).join(', ')
          const features = (est.keyFeatures || []).map((f) => `<li>${escapeHtml(f)}</li>`).join('')
          const { data, error } = await resend.emails.send({
            from: OWNER_FROM,
            to: [OWNER_EMAIL],
            replyTo: String(email).trim(),
            subject: `[Warm Lead] ${name || 'Anonymous'} — ${est.projectType || 'Project'} estimate`,
            html: `
              <div style="font-family:Inter,system-ui,sans-serif;max-width:640px;margin:0 auto;padding:24px;color:#0f172a">
                <div style="border-left:4px solid #06B6D4;padding:12px 16px;background:#ecfeff;border-radius:6px;margin-bottom:20px">
                  <div style="font-size:12px;color:#0369a1;text-transform:uppercase;letter-spacing:0.05em;font-weight:600">Warm Lead from Estimator</div>
                  <div style="margin-top:6px;font-size:16px"><b>${escapeHtml(name || 'Anonymous')}</b> &lt;<a href="mailto:${escapeHtml(email)}" style="color:#2563EB">${escapeHtml(email)}</a>&gt;</div>
                </div>
                <h3 style="margin:16px 0 8px">Their idea</h3>
                <div style="padding:14px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;white-space:pre-wrap">${escapeHtml(estimateDoc.idea)}</div>
                <h3 style="margin:24px 0 8px">AI scope</h3>
                <div style="padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;line-height:1.6">
                  <div><b>Type:</b> ${escapeHtml(est.projectType || '')}</div>
                  <div><b>Timeline:</b> ${est.timelineWeeks?.min || '?'}–${est.timelineWeeks?.max || '?'} weeks</div>
                  <div><b>Complexity:</b> ${escapeHtml(est.complexity || '')}</div>
                  <div style="margin-top:8px"><b>Stack:</b> ${stack}</div>
                  <div style="margin-top:8px"><b>Key features:</b><ul style="margin:6px 0 0 0;padding-left:20px">${features}</ul></div>
                  <div style="margin-top:12px;padding-top:12px;border-top:1px solid #e2e8f0;color:#475569">${escapeHtml(est.summary || '')}</div>
                </div>
                <div style="margin-top:24px;font-size:12px;color:#94a3b8">Reply directly to reach the lead.</div>
              </div>
            `,
          })
          emailStatus = error ? 'failed' : 'sent'
          if (error) console.error('Lead email error:', error)
        } catch (e) {
          console.error('Lead email exception:', e.message)
          emailStatus = 'failed'
        }
      }

      return json({ ok: true, emailStatus })
    }

    // --- Admin: login (returns ok if password matches) ---
    if (path === 'admin/login') {
      const body = await request.json()
      const pwd = String(body?.password || '')
      if (!ADMIN_PASSWORD) return json({ error: 'Admin not configured' }, 500)
      if (pwd !== ADMIN_PASSWORD) return json({ error: 'Invalid password' }, 401)
      return json({ ok: true, token: ADMIN_PASSWORD })
    }

    // --- Admin: fetch all leads/contacts/estimates ---
    if (path === 'admin/data') {
      const auth = request.headers.get('x-admin-token') || ''
      if (!ADMIN_PASSWORD || auth !== ADMIN_PASSWORD) return json({ error: 'Unauthorized' }, 401)

      const db = await getDb()
      const [contacts, estimates] = await Promise.all([
        db.collection('contacts').find({}).sort({ createdAt: -1 }).limit(200).toArray(),
        db.collection('estimates').find({}).sort({ createdAt: -1 }).limit(200).toArray(),
      ])
      const clean = (arr) => arr.map(({ _id, ...rest }) => rest)
      return json({
        ok: true,
        contacts: clean(contacts),
        estimates: clean(estimates),
        stats: {
          totalContacts: contacts.length,
          totalEstimates: estimates.length,
          capturedLeads: estimates.filter((e) => e.leadEmail).length,
        },
      })
    }

    // --- Admin: delete a contact or estimate ---
    if (path === 'admin/delete') {
      const auth = request.headers.get('x-admin-token') || ''
      if (!ADMIN_PASSWORD || auth !== ADMIN_PASSWORD) return json({ error: 'Unauthorized' }, 401)
      const body = await request.json()
      const { collection, id } = body || {}
      if (!collection || !id) return json({ error: 'collection and id required' }, 400)
      if (!['contacts', 'estimates'].includes(collection)) return json({ error: 'invalid collection' }, 400)
      const db = await getDb()
      const result = await db.collection(collection).deleteOne({ id: String(id) })
      return json({ ok: true, deleted: result.deletedCount })
    }

    // --- Admin: export CSV ---
    if (path === 'admin/export') {
      const auth = request.headers.get('x-admin-token') || ''
      if (!ADMIN_PASSWORD || auth !== ADMIN_PASSWORD) return json({ error: 'Unauthorized' }, 401)
      const body = await request.json()
      const kind = String(body?.kind || 'contacts')
      const db = await getDb()
      if (kind === 'contacts') {
        const rows = await db.collection('contacts').find({}).sort({ createdAt: -1 }).toArray()
        const header = ['createdAt', 'name', 'email', 'company', 'message', 'ownerEmailStatus', 'visitorEmailStatus', 'aiDraftSubject']
        const csv = [
          header.join(','),
          ...rows.map((r) => [
            r.createdAt, r.name, r.email, r.company || '', (r.message || '').replaceAll('"', '""'),
            r.emailStatus || '', r.visitorEmailStatus || '', (r.aiDraft?.subject || '').replaceAll('"', '""'),
          ].map((v) => `"${String(v ?? '').replaceAll('\n', ' ')}"`).join(',')),
        ].join('\n')
        return new Response(csv, {
          headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="contacts-${Date.now()}.csv"` },
        })
      } else {
        const rows = await db.collection('estimates').find({}).sort({ createdAt: -1 }).toArray()
        const header = ['createdAt', 'leadName', 'leadEmail', 'projectType', 'complexity', 'timelineMin', 'timelineMax', 'idea', 'summary', 'stack', 'features']
        const csv = [
          header.join(','),
          ...rows.map((r) => {
            const est = r.estimate || {}
            return [
              r.createdAt, r.leadName || '', r.leadEmail || '', est.projectType || '', est.complexity || '',
              est.timelineWeeks?.min || '', est.timelineWeeks?.max || '',
              (r.idea || '').replaceAll('"', '""'),
              (est.summary || '').replaceAll('"', '""'),
              (est.recommendedStack || []).join('; '),
              (est.keyFeatures || []).join('; '),
            ].map((v) => `"${String(v ?? '').replaceAll('\n', ' ')}"`).join(',')
          }),
        ].join('\n')
        return new Response(csv, {
          headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="estimates-${Date.now()}.csv"` },
        })
      }
    }

    return json({ error: 'Not found' }, 404)
  } catch (err) {
    console.error('API error:', err)
    return json({ error: err?.message || 'Internal server error' }, 500)
  }
}
