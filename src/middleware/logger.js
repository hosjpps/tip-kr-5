export default function logger(req, _res, next) {
  const ts = new Date().toISOString()
  console.log(`${ts} ${req.method} ${req.originalUrl}`)
  next()
}

