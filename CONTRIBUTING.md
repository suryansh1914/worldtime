# Contributing to WorldTime

First off, thank you for considering contributing to WorldTime! It's people like you that make WorldTime such a great tool for building AI-powered newsrooms.

## 1. Where do I go from here?

If you've noticed a bug or have a feature request, make sure to check our [Issues](../../issues) first. If it doesn't exist, feel free to open a new one.

## 2. Setting up your environment

1. Fork the repo.
2. Run `npm install` in the root, frontend, and backend directories.
3. Copy `.env.example` to `.env` and fill in your keys.
4. Run `docker-compose up -d` to spin up PostgreSQL and Redis.
5. Run `npm run dev` to start the dashboard and backend.

## 3. Pull Request Process

- Ensure your code follows the existing style (we use ESLint and Prettier).
- Update the documentation (`README.md`, `docs/`) with any new features.
- Make sure `npm test` passes.
- Your PR must be approved by at least one core maintainer before it can be merged.
