import storage from '../lib/storage.js'

export async function getCount(req, res) {
  const count = await storage.getCount()
  res.json({ count })
}

export async function doAction(req, res) {
  const { action } = req.params
  const stepFromQuery = req.query.step
  const amountFromBody = req.body?.amount
  const parsedStep = parseInt(stepFromQuery ?? amountFromBody ?? '1', 10)
  const step = Number.isFinite(parsedStep) ? parsedStep : 1

  let newCount
  if (action === 'increment') {
    newCount = await storage.updateCount(step)
  } else if (action === 'decrement') {
    newCount = await storage.updateCount(-step)
  } else if (action === 'reset') {
    newCount = await storage.setCount(0)
  } else if (action === 'set') {
    newCount = await storage.setCount(step)
  } else {
    return res.status(400).json({ error: 'unknown action' })
  }

  res.json({ count: newCount })
}

