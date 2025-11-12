// middleware/errorHandler.js
class AppError extends Error {
  constructor(status, message, details = undefined) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const notFound = (req, res, next) => next(new AppError(404, 'Recurso no encontrado'));

const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const body = { error: err.message || 'Error interno' };
  if (err.details) body.details = err.details;
  res.status(status).json(body);
};

module.exports = { AppError, notFound, errorHandler };