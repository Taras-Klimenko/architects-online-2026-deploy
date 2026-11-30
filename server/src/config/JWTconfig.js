module.exports = {
  accessToken: { expiresIn: 60 * 5 }, // 5 минут - время жизни accessToken
  refreshToken: { expiresIn: 60 * 60 * 24 * 7 }, // 7 дней - время жизни refreshToken
};
