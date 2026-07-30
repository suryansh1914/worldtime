# WorldTime 🌍

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)]()
[![Release](https://img.shields.io/badge/release-v0.1.0--alpha-blue.svg)]()
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)]()

**Open Source Agentic Newsroom Framework**
Build autonomous AI news workflows with pluggable agents, providers, tools, and connectors.

---

## 🌍 Overview
WorldTime is a modular, provider-agnostic Agentic Framework for building autonomous AI-powered newsrooms.

It combines:
- Autonomous AI Agents
- Workflow Orchestration
- Multi-Agent Collaboration
- Provider Routing
- Reflection Engine
- Quality Engine
- Mission Control Dashboard
- Plugin SDK
- MCP Runtime
- Bring Your Own Keys (BYOK)

## ✨ Features
### 🤖 Agent Runtime
- Autonomous multi-agent workflows
- Shared Blackboard
- Planning Engine
- Reflection Engine
- Recovery Engine
- Quality Engine

### 🧠 AI Providers
- OpenAI
- Anthropic
- Google Gemini
- Ollama
- Groq
- OpenRouter

### 📰 Connectors
- RSS
- NewsAPI
- MCP
- Custom Connectors

### 📊 Mission Control
- Live Workflows
- Agent Inspector
- Blackboard Viewer
- Provider Health
- Security Dashboard
- Prompt Studio
- Memory Explorer
- Runtime Inspector

### 🔐 Security
- JWT & Session Management
- RBAC & Policy Engine
- Secret Encryption (AES-256-GCM)
- Provider Validation
- Audit Logs
- Rate Limiting

### ⚙ Infrastructure
- PostgreSQL / Prisma ORM
- Redis (Optional with Memory Fallback)
- Vector Storage
- Docker Support
- Unified Storage Layer

## 🏗 Architecture
```text
                   Mission Control Dashboard
                              │
──────────────────────────────┼─────────────────────────────
                              │
                      Workflow Engine
                              │
            ┌─────────────────┼─────────────────┐
            │                 │                 │
      Planning Engine   Reflection Engine  Quality Engine
            │                 │                 │
──────────────────────────────┼─────────────────────────────
                              │
                     Agent Runtime
                              │
──────────────────────────────┼─────────────────────────────
                              │
     Providers     Connectors     Tools     Publishers
```

## 🚀 Quick Start
```bash
git clone https://github.com/YOUR_USERNAME/worldtime.git
cd worldtime

cp .env.example .env
# Configure your .env file with API Keys

npm install
docker compose up -d
npm run dev
```

## 🔄 Example Workflow
`RSS Feed` ➔ `Planning Agent` ➔ `Research Agent` ➔ `Fact Check Agent` ➔ `Writing Agent` ➔ `Reflection` ➔ `Quality Review` ➔ `Markdown Publisher` ➔ `Mission Control Replay`

## 🔌 Plugin System
WorldTime supports plugins for Agents, Providers, Tools, Connectors, and Publishers. Check out the `plugins/` directory for examples.

## 🤝 Contributing
We welcome contributions from the community! See `CONTRIBUTING.md` for guidelines.

## 📄 License
MIT License. See `LICENSE` for more information.

---
⭐ **Why WorldTime?**
Unlike traditional AI frameworks, WorldTime is designed around autonomous workflows rather than single prompts. It provides a production-ready foundation for building AI-powered newsrooms with Pluggable Providers, Multi-Agent Collaboration, Workflow Replay, Governance & Quality Gates, and a beautiful Mission Control Dashboard.
