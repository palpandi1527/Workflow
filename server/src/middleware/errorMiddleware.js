export function notFoundMiddleware(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
}

export function errorMiddleware(error, req, res, next) {
  const statusCode = error.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  res.status(statusCode).json({
    message: error.message || "Internal server error",
    code: error.code || "INTERNAL_ERROR"
  });
}
