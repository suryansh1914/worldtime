/**
 * JWT Service
 * 
 * Handles Access and Refresh token generation and verification.
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_dev_secret';
const ACCESS_TOKEN_EXPIRY = '15m'; // Short-lived access token
const REFRESH_TOKEN_EXPIRY = '7d'; // Long-lived refresh token

class JwtService {
  
  static generateTokens(payload) {
    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_TOKEN_EXPIRY });
    // Refresh token typically has a jti (JWT ID) to track/revoke it
    const jti = Math.random().toString(36).substring(7);
    const refreshToken = jwt.sign({ ...payload, jti }, JWT_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRY });
    
    return { accessToken, refreshToken, jti };
  }

  static verifyAccessToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (e) {
      return null;
    }
  }

  static verifyRefreshToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (e) {
      return null;
    }
  }
}

module.exports = JwtService;
