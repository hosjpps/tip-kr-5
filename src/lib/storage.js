import fs from 'fs'
import fsp from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataDir = path.join(__dirname, '../../data')
const dataFile = path.join(dataDir, 'counter.json')

async function ensureFile() {
  await fsp.mkdir(dataDir, { recursive: true })
  try {
    await fsp.access(dataFile, fs.constants.F_OK)
  } catch {
    await fsp.writeFile(dataFile, JSON.stringify({ count: 0 }), 'utf8')
  }
}

async function read() {
  await ensureFile()
  const raw = await fsp.readFile(dataFile, 'utf8')
  const json = JSON.parse(raw || '{}')
  const n = parseInt(json.count ?? '0', 10)
  return Number.isFinite(n) ? n : 0
}

async function write(n) {
  await ensureFile()
  await fsp.writeFile(dataFile, JSON.stringify({ count: n }), 'utf8')
  return n
}

export default {
  async getCount() {
    return read()
  },
  async setCount(n) {
    return write(n)
  },
  async updateCount(delta) {
    const current = await read()
    return write(current + delta)
  }
}

