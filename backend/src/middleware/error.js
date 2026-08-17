export function notFoundRoute(req, res) {
  res.status(404).json({ ok: false, error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` })
}

export function errorHandler(err, req, res, next) {
  console.error(err)
  if (res.headersSent) return next(err)
  const status = err.status || (err.code === 'ER_DUP_ENTRY' ? 409 : 500)
  const message = err.code === 'ER_DUP_ENTRY' ? 'Ya existe un registro con esos datos.' : (err.message || 'Error interno del servidor')
  res.status(status).json({ ok: false, error: message })
}
