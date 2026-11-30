const jwt = require('jsonwebtoken');
const JWTConfig = require('../config/JWTconfig');

function generateTokens(payload) {
  return {
    accessToken: jwt.sign(
      payload,
      process.env.ACCESS_TOKEN_SECRET,
      JWTConfig.accessToken,
    ),
    refreshToken: jwt.sign(
      payload,
      process.env.REFRESH_TOKEN_SECRET,
      JWTConfig.refreshToken,
    ),
  };
}

module.exports = generateTokens;
