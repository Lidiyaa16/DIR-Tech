import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL?.trim()
const sslCa = process.env.DATABASE_SSL_CA?.replace(/\\n/g, '\n').trim()

export const db = new Pool({
  connectionString: connectionString || undefined,
  ssl: connectionString?.includes('localhost')
    ? false
    : { rejectUnauthorized: true, ...(sslCa ? { ca: sslCa } : {}) },
  max: 5,
})
