/**
 * Password Hashing Interface
 * 
 * Attempts to use Argon2id (most secure). 
 * Falls back to bcrypt if argon2 bindings fail in the environment.
 */

let argon2;
try {
  argon2 = require('argon2');
} catch (e) {
  console.warn('[Security] argon2 not available. Falling back to bcrypt.');
}
const bcrypt = require('bcrypt');

class PasswordHasher {
  
  static async hash(plainTextPassword) {
    if (argon2) {
      const hash = await argon2.hash(plainTextPassword, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16,
        timeCost: 3,
        parallelism: 1
      });
      return { hash, algorithm: 'argon2id' };
    } else {
      const hash = await bcrypt.hash(plainTextPassword, 12);
      return { hash, algorithm: 'bcrypt' };
    }
  }

  static async verify(plainTextPassword, hash, algorithm) {
    if (algorithm === 'argon2id') {
      if (!argon2) throw new Error("Argon2 hash found but argon2 is not installed.");
      return await argon2.verify(hash, plainTextPassword);
    } else if (algorithm === 'bcrypt') {
      return await bcrypt.compare(plainTextPassword, hash);
    } else {
      throw new Error("Unknown hash algorithm: " + algorithm);
    }
  }
}

module.exports = PasswordHasher;
