// This creates an error with a status code.
// Example: 400 means the user sent bad input.
function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = { createHttpError };
