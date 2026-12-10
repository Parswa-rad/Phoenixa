exports.errorHandler = (req, res, err, next) => {
  const statusCode = error.statusCode || 500;

  const message = err.isOperational ? err.message : "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    status: err.status || "error",
    message,
  });
};
