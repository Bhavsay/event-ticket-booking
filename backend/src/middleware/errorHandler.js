module.exports = (err, req, res, next) => {
    if (['ValidationError', 'CastError'].includes(err.name)) {
        return res.status(400).json({ error: err.message });
    }
  if (err.code === 11000) {
    return res.status(409).json({ error: `${Object.keys(err.keyValue)[0]} already exists` });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? 'Something went wrong' : err.message });
};