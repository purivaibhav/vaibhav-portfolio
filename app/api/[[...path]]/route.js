import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { getOpenAI, MODEL, PORTFOLIO_CONTEXT } from '@/lib/openai'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'portfolio'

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

export async function GET(request, { params }) {
  const path = (params?.path || []).join('/')
  if (path === '' || path === 'health') {
    return json({ status: 'ok', service: 'portfolio-api' })
  }
  return json({ error: 'Not found' }, 404)
}

export async function POST(request, { params }) {
  const path = (params?.path || []).join('/')

  try {
    // --- Contact form ---
    if (path === 'contact') {
      const body = await request.json()
      const { name, email, company, message } = body || {}
      if (!name || !email || !message) {
        return json({ error: 'Name, email and message are required' }, 400)
      }
      const db = await getDb()
      const doc = {
        id: uuidv4(),
        name: String(name).trim(),
        email: String(email).trim(),
        company: company ? String(company).trim() : '',
        message: String(message).trim(),
        createdAt: new Date().toISOString(),
      }
      await db.collection('contacts').insertOne(doc)
      return json({ ok: true, id: doc.id })
    }

    // --- AI Chatbot (streaming plain text) ---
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
        messages: [
          { role: 'system', content: PORTFOLIO_CONTEXT },
          ...trimmed,
        ],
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
              `You are Vaibhav Puri, a Full Stack Web Developer estimating a client's project. Be honest and conservative.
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
          {
            role: 'user',
            content: `Project type hint: ${projectType}\n\nIdea:\n${idea}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 700,
        response_format: { type: 'json_object' },
      })

      const text = completion.choices?.[0]?.message?.content || '{}'
      let estimate
      try { estimate = JSON.parse(text) } catch { return json({ error: 'Model returned invalid JSON' }, 502) }

      try {
        const db = await getDb()
        await db.collection('estimates').insertOne({
          id: uuidv4(),
          idea,
          projectType,
          estimate,
          createdAt: new Date().toISOString(),
        })
      } catch (e) { console.error('estimate log failed', e.message) }

      return json({ ok: true, estimate })
    }

    return json({ error: 'Not found' }, 404)
  } catch (err) {
    console.error('API error:', err)
    return json({ error: err?.message || 'Internal server error' }, 500)
  }
}
