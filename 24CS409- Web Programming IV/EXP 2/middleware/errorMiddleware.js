/**
 * Middleware to handle requests to undefined routes (404 Not Found).
 */
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

/**
 * Centralized Express error-handling middleware.
 * Formats Mongoose, JSON syntax, validation, and server errors into clean JSON responses.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error.';
  let errors;

  // 1. Handle malformed JSON request bodies sent by the client
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON format in request body.';
  }

  // 2. Handle invalid MongoDB ObjectId (Mongoose CastError)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path || 'ID'} format: "${err.value}".`;
  }

  // 3. Handle Mongoose schema validation errors (missing required fields, invalid price, invalid enum)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    errors = Object.values(err.errors).map((val) => val.message);
    message = errors.join(' ');
  }

  // 4. Handle MongoDB connection or server-side database errors
  if (
    err.name === 'MongooseServerSelectionError' ||
    err.name === 'MongoNetworkError' ||
    err.name === 'MongoServerError'
  ) {
    statusCode = 500;
    message = `Database error: ${err.message}`;
  }

  const responsePayload = {
    success: false,
    message,
  };

  if (errors && errors.length > 0) {
    responsePayload.errors = errors;
  }

  res.status(statusCode).json(responsePayload);
};

module.exports = {
  notFound,
  errorHandler,
};
