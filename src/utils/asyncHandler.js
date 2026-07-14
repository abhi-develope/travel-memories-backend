/**
 * Wraps an async route handler so any rejected promise / thrown error
 * is forwarded to Express's error-handling middleware via next(),
 * instead of crashing the server or needing try/catch everywhere.
 */
const asyncHandler = (requestHandler) => (req, res, next) => {
  Promise.resolve(requestHandler(req, res, next)).catch(next);
};

module.exports = asyncHandler;
