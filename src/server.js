import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import counterRoutes from './routes/counterRoutes.js'
import logger from './middleware/logger.js'

const app = express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(logger)

app.use('/api/counter', counterRoutes)

app.use(express.static(path.join(__dirname, '../public')))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})

