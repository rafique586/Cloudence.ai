# Cloudence.ai

Cloudence.ai is a marketing site and interactive demo portal for an AI-powered DevOps/SRE/FinOps platform. It's built with Next.js (App Router) and pairs a public landing page — hero, solutions, multi-cloud, about, and contact sections — with an `/portal` demo dashboard covering DevOps, SRE, FinOps, and AI Solutions views. The DevOps and SRE tabs include a live AI agent chat backed by the Anthropic API (Claude), using tool calling to simulate pipeline analysis, SLO checks, alert correlation, and Infrastructure-as-Code generation. The FinOps and AI Solutions panels currently render illustrative/mocked data (no live cloud integrations yet), and the tool-execution layer behind the agent chat also returns simulated responses rather than talking to real infrastructure — this is a product demo/pitch surface, not yet a connected backend.

## Tech stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS 4
- **AI:** `@anthropic-ai/sdk` (Claude, streaming responses with tool use)
- **UI:** `framer-motion`, `lucide-react`
- **Testing:** Jest + Testing Library (jsdom), unit + smoke tests
- **Tooling:** ESLint 9, TypeScript strict mode
- **Containerization:** Multi-stage Docker build (standalone Next.js output), Docker Compose for local dev
- **CI/CD:** GitHub Actions — lint/type-check/test/build/docker-build/npm audit on every push and PR (`ci.yml`), build-and-push to GHCR plus staged deploy-to-staging → smoke test → deploy-to-production on `main`/releases (`cd.yml`)

## Getting started

Requires Node.js >= 20.

```bash
npm install
cp .env.example .env.local   # fill in ANTHROPIC_API_KEY
npm run dev                  # start dev server at http://localhost:3000
```

Other scripts (from `package.json`):

```bash
npm run build        # production build
npm run start        # run the production build
npm run lint          # ESLint
npm run lint:fix      # ESLint with autofix
npm run type-check    # tsc --noEmit
npm run test          # Jest in watch mode
npm run test:run      # Jest, single run
npm run test:ci       # Jest with coverage, CI mode
```

### Docker

```bash
docker compose up               # dev container on port 3000 (needs ANTHROPIC_API_KEY in env)
docker build -t cloudence-ai .  # production image (multi-stage, standalone output)
```

## Project structure

```
app/
  page.tsx                 # Landing page (marketing site)
  layout.tsx                # Root layout, fonts, metadata
  portal/page.tsx           # Interactive demo portal (DevOps/SRE/FinOps/AI tabs)
  api/agent/route.ts        # Streaming Claude agent endpoint with tool use
  api/health/route.ts       # Health check endpoint
  components/                # Navbar, Hero, Solutions, MultiCloud, About,
                              # Contact, Footer, AgentChat
__tests__/                  # Jest unit + smoke tests
.github/workflows/           # ci.yml, cd.yml, security.yml, dependabot-auto-merge.yml
Dockerfile                   # 3-stage build: deps -> builder -> runner
docker-compose.yml            # Local dev service definition
```

See `ARCHITECTURE.md` for a deeper look at how the pieces fit together.
