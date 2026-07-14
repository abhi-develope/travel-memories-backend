/**
 * Standardized application error. Anything thrown as ApiError
 * carries an HTTP status code so the central error handler
 * can respond correctly instead of guessing.
 */
class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong", errors = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.success = false;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
