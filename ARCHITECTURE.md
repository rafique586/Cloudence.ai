# Architecture

## Overview

Cloudence.ai is a single Next.js 16 application (App Router) that serves two distinct experiences from one codebase:

1. **Marketing site** (`/`) — a static-ish landing page composed of section components.
2. **Demo portal** (`/portal`) — a client-rendered, tabbed dashboard (DevOps / SRE / FinOps / AI Solutions) with an embedded AI agent chat.

There is no separate backend service or database; server-side logic lives entirely in Next.js Route Handlers under `app/api/`.

## Directory structure

```
app/
  layout.tsx            Root layout: fonts (Geist), global metadata, base HTML shell
  page.tsx               Landing page: composes Navbar/Hero/Solutions/MultiCloud/About/Contact/Footer
  globals.css             Tailwind entry + global styles
  components/              Presentational + a few stateful components (see below)
  portal/page.tsx          Demo dashboard: tab state, 4 panel components, agent chat
  api/health/route.ts       GET /api/health — liveness probe used by Docker HEALTHCHECK and CD smoke test
  api/agent/route.ts         POST /api/agent — streaming Claude agent with tool use
__tests__/                 Jest tests (Node env for API route, jsdom for component smoke test)
public/                     Static assets (SVG icons)
Dockerfile                   3-stage build (deps -> builder -> runner), standalone output
docker-compose.yml            Local dev container definition
.github/workflows/            CI (lint/type-check/test/build/docker/audit) and CD (build+push+deploy) pipelines
```

## Key components and data flow

### Landing page
`app/page.tsx` is a straightforward composition of section components (`Navbar`, `Hero`, `Solutions`, `MultiCloud`, `About`, `Contact`, `Footer`) — no data fetching, purely presentational, styled with Tailwind and `framer-motion` for animation.

### Demo portal (`app/portal/page.tsx`)
A client component (`"use client"`) that holds a `TabId` state (`devops | sre | finops | ai`, initialized from the `?tab=` query param via `useSearchParams`, wrapped in `Suspense`). Each tab renders its own panel component defined in the same file:

- **DevOpsPanel / SREPanel** — render mocked metric cards and tables (pipeline runs, SLO tracker) that are hardcoded arrays in the component, plus embed `<AgentChat tab="devops" | "sre" />`.
- **FinOpsPanel / AIPanel** — render mocked cloud-spend and model-fleet data with no agent chat attached; these are illustrative only, with no backend calls.

### Agent chat (`app/components/AgentChat.tsx` + `app/api/agent/route.ts`)
This is the one piece of real integration in the app:

- The client component maintains a message list and a running `apiMessages` ref, POSTs user text to `/api/agent`, and reads back a Server-Sent-Events-style stream (`text`, `tool_start`, `tool_input`, `tool_result`, `done`, `error` events) to render assistant text and tool-call activity incrementally.
- The route handler (`app/api/agent/route.ts`) selects a system prompt and a tool set based on the `tab` (`devops` vs `sre`), then drives a manual agent loop against `client.messages.create` (Anthropic SDK, model `claude-haiku-4-5-20251001`, streaming, prompt caching on the system block):
  1. Stream the model's response, accumulating text and any `tool_use` blocks.
  2. If the model requests a tool, execute it via `executeTool()` — a local function that returns **simulated** JSON (fake pipeline status, fake SLO numbers, fake Terraform snippets, etc.) rather than calling real infrastructure — and feed the result back as a `tool_result` message.
  3. Repeat until the model stops requesting tools, then emit a `done` event.
- This means the "AI operations" experience is real (actual Claude calls, real tool-use loop, real streaming) but the tools themselves are stubbed — there's no live connection to CI/CD systems, monitoring, or cloud providers yet.

### Health check (`app/api/health/route.ts`)
A trivial `force-dynamic` route returning `{status, timestamp, version}`, used by the Docker `HEALTHCHECK` instruction and the CD workflow's post-deploy smoke test.

## Notable tech choices

- **App Router + Route Handlers** instead of a separate API server keeps the whole product in one deployable unit.
- **Streaming via `ReadableStream`/SSE-style `data:` frames** rather than the Vercel AI SDK — the agent loop and event framing are hand-rolled directly against `@anthropic-ai/sdk`.
- **Prompt caching** (`cache_control: { type: "ephemeral" }` on the system prompt) is used to reduce token cost on repeated agent turns.
- **Standalone Next.js output** (`output: "standalone"` in `next.config.ts`) enables the minimal 3-stage Docker image (`deps` → `builder` → `runner`), copying only the standalone server and static assets into the final Alpine image.
- **Security headers** (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are set globally in `next.config.ts`.
- **CI/CD** is GitHub Actions end-to-end: PR/push pipeline validates lint, types, tests, build, a no-push Docker build, and an npm audit; the `main`-branch pipeline builds and pushes an image to GHCR, deploys to a staging environment, runs an HTTP smoke test against `/api/health`, then gates a production deploy on that passing.

## Current limitations (as reflected in the code)

- FinOps and AI Solutions panels, and all "tool" results in the agent chat, use hardcoded/simulated data — there are no real integrations with cloud providers, CI/CD systems, or monitoring backends yet.
- No database or persistent storage layer exists in this repo.
