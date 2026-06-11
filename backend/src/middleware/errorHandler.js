export const errorHandler = (err, req, res, next) => {
  console.error('ERROR 💥', err);

  // Mongoose duplicate key
  if (err.code === 11000) {
    return res.status(400).json({
      status: 'fail',
      message: 'An account with this email already exists'
    });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ status: 'fail', message: messages.join(', ') });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: err.status || 'error',
    message: err.message || 'Something went wrong'
  });
};
