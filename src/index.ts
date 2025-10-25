import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Serverless Express with TypeScript is running!',
  })
})

app.get('/api/data', (req, res) => {
  res.json({
    message: 'sample API data',
    items: ['apple', 'banana', 'cherry'],
  })
})

// Health check
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() })
})

export default app
