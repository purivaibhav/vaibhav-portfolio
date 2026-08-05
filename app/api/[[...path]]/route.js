import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'portfolio'

let client
let clientPromise

if (!global._mongoClientPromise) {
  client = new MongoClient(uri)
  global._mongoClientPromise = client.connect()
}
clientPromise = global._mongoClientPromise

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

    return json({ error: 'Not found' }, 404)
  } catch (err) {
    console.error('API error:', err)
    return json({ error: 'Internal server error' }, 500)
  }
}
