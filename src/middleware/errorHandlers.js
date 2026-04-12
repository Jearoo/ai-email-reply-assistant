// This runs when the user visits a route that does not exist.
function notFoundHandler(req, res) {
  res.status(404).json({
    error: "Route not found."
  });
}

// This runs when something goes wrong in the backend.
function errorHandler(error, req, res, next) {
  // Use the error's status code, or 500 for a server error.
  const statusCode = error.statusCode || 500;

  // Log serious backend errors so developers can see them.
  if (statusCode >= 500) {
    console.error(error);
  }

  // Send a simple error message back to the frontend.
  res.status(statusCode).json({
    error: error.message || "Something went wrong."
  });
}

module.exports = { notFoundHandler, errorHandler };
