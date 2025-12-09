async function fetchCount() {
  const r = await fetch('/api/counter')
  const j = await r.json()
  document.getElementById('value').textContent = j.count
}

async function act(action, params = {}) {
  const qs = new URLSearchParams()
  if (params.step != null) qs.set('step', String(params.step))
  const r = await fetch(`/api/counter/${action}?${qs.toString()}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params.body ?? {})
  })
  const j = await r.json()
  document.getElementById('value').textContent = j.count
}

document.getElementById('inc').addEventListener('click', () => act('increment'))
document.getElementById('dec').addEventListener('click', () => act('decrement'))
document.getElementById('reset').addEventListener('click', () => act('reset'))
document.getElementById('incStep').addEventListener('click', () => {
  const step = parseInt(document.getElementById('step').value || '1', 10)
  act('increment', { step })
})

fetchCount()

