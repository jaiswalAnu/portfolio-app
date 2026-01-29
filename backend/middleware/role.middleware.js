module.exports = (...allowed) => {
  return (req, res, next) => {
    if (!allowed.includes(req.user.role)) {
      return res.status(403).send("Access denied");
    }
    next();
  };
};
