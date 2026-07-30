/**
 * Session Manager
 * 
 * Tracks active sessions, handles device fingerprinting, and allows for remote revocation.
 * Uses Redis if available, else local fallback.
 */

const cacheManager = require('../storage/redisClient');

class SessionManager {
  
  /**
   * Registers a new session
   */
  static async createSession(userId, jti, deviceInfo) {
    const sessionData = {
      userId,
      jti,
      deviceInfo,
      createdAt: Date.now(),
      lastActive: Date.now()
    };
    
    // Store in cache (Set to expire matching the 7d refresh token)
    await cacheManager.set(`session:${jti}`, sessionData, 7 * 24 * 60 * 60);
    
    // Track user's active sessions
    const userSessions = await cacheManager.get(`user_sessions:${userId}`) || [];
    userSessions.push(jti);
    await cacheManager.set(`user_sessions:${userId}`, userSessions);
    
    return sessionData;
  }

  /**
   * Validates if a session is still active (not revoked)
   */
  static async validateSession(jti) {
    const session = await cacheManager.get(`session:${jti}`);
    if (!session) return false;
    
    // Update last active
    session.lastActive = Date.now();
    await cacheManager.set(`session:${jti}`, session, 7 * 24 * 60 * 60);
    return true;
  }

  /**
   * Revoke a specific session
   */
  static async revokeSession(jti) {
    await cacheManager.set(`session:${jti}`, null, -1); // Delete
  }

  /**
   * Revoke ALL sessions for a user (e.g. password change)
   */
  static async revokeAllUserSessions(userId) {
    const userSessions = await cacheManager.get(`user_sessions:${userId}`) || [];
    for (const jti of userSessions) {
      await this.revokeSession(jti);
    }
    await cacheManager.set(`user_sessions:${userId}`, null, -1);
  }
}

module.exports = SessionManager;
