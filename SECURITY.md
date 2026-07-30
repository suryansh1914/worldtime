# Security Policy

## Supported Versions
Only the latest major version is currently supported for security updates.
- `v0.1.x` - Supported

## Reporting a Vulnerability
We take security very seriously. If you discover a security vulnerability within WorldTime, please send an e-mail to security@example.com rather than opening a public issue.

All security vulnerabilities will be promptly addressed.

## Architecture Security Notes
- **Bring Your Own Keys (BYOK)**: We do not store your keys on our servers. You run this framework locally or on your own infrastructure.
- **Database Encryption**: All Provider API Keys are encrypted in the database using `aes-256-gcm`.
- **Authentication**: JWT access/refresh tokens are utilized. Ensure your `JWT_SECRET` in `.env` is a strong, random 256-bit string.
