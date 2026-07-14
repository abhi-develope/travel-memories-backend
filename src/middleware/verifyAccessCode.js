const ApiError = require("../utils/ApiError");

/**
 * Very lightweight protection so random visitors can't upload or
 * delete memories — only whoever knows the shared access code
 * (sent as header "x-access-code") can. Good enough for a private,
 * two-person site; not meant as real auth.
 */
const verifyAccessCode = (req, res, next) => {
  const code = req.header("x-access-code");
  if (!process.env.UPLOAD_ACCESS_CODE) {
    return next(); // no code configured -> skip check (dev convenience)
  }
  if (!code || code !== process.env.UPLOAD_ACCESS_CODE) {
    return next(new ApiError(401, "Invalid or missing access code"));
  }
  next();
};

module.exports = verifyAccessCode;
