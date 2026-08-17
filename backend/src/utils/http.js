export function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
}

export function badRequest(message = 'Solicitud inválida') {
  const error = new Error(message)
  error.status = 400
  return error
}

export function notFound(message = 'Recurso no encontrado') {
  const error = new Error(message)
  error.status = 404
  return error
}
