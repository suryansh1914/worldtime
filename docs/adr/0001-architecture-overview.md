# 1. Architecture Overview

Date: 2026-07-30

## Status
Accepted

## Context
We need to build a multi-agent framework capable of autonomous newsroom workflows. The framework must be provider-agnostic, secure, and extensible, allowing developers to bring their own keys (BYOK) without vendor lock-in.

## Decision
We will adopt a layered architecture:
1. **Core Runtime**: A multi-agent orchestrator utilizing a Shared Blackboard pattern.
2. **Engines**: Decoupled engines for Planning, Reflection, Recovery, and Quality.
3. **Providers & Connectors**: Abstract interfaces allowing OpenAI, Anthropic, Gemini, and Local (Ollama) execution, paired with standard RSS/MCP connectors.
4. **Security**: Mandatory JWT authentication, Role-Based Access Control (RBAC), and AES-256-GCM encryption for all secrets at rest.
5. **Dashboard**: A Next.js Mission Control for full observability.

## Consequences
- **Positive**: High extensibility, no vendor lock-in, extreme observability.
- **Negative**: Increased complexity compared to simple single-prompt scripts. Requires PostgreSQL for proper relationship management (Agents, Workflows, Audit Logs).
