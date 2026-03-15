const authvalidate = (req, res, next) => {
  if (!req.body) {
    return res.status(400).json({
      message: "Request body is required",
    });
  }
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password required",
    });
  }
  next();
};

export default authvalidate;
