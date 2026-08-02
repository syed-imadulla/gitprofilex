# GitProfileX 🚀

[![CI](https://github.com/yourname/gitprofilex/actions/workflows/ci.yml/badge.svg)](https://github.com/yourname/gitprofilex/actions/workflows/ci.yml)
[![Docker](https://github.com/yourname/gitprofilex/actions/workflows/docker.yml/badge.svg)](https://github.com/yourname/gitprofilex/actions/workflows/docker.yml)
[![Vercel Deploy](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyourname%2Fgitprofilex)

GitProfileX is an enterprise-grade, high-performance, open-source API for generating beautiful GitHub Profile SVG cards. 

It is built from the ground up using **Clean Architecture**, a custom ultra-fast **SVG rendering engine (AST-based)**, and a highly scalable **monorepo plugin system**.

## Documentation Guides

- [Architecture Guide](docs/ARCHITECTURE.md)
- [API Reference](docs/API_REFERENCE.md)
- [Plugin Development](docs/PLUGIN_DEVELOPMENT.md)
- [Theme Development](docs/THEME_DEVELOPMENT.md)
- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md)
- [Playground Guide](docs/PLAYGROUND_GUIDE.md)

## Architecture Overview

```mermaid
graph TD
    User([User]) --> HTTP[HTTP API / Vercel Edge]
    User --> Play[GitProfileX Playground]
    Play -.-> HTTP
    HTTP --> App[Application Use Cases]
    App --> Plugins[Plugins e.g. GitHub, WakaTime]
    Plugins --> Cards[Card Layouts]
    Cards --> SVGEngine[SVG Rendering Engine]
    SVGEngine --> SVGOut[Raw SVG Image Response]
```

## Packages

```mermaid
graph LR
    A(@gitprofilex/api) --> B(@gitprofilex/application)
    B --> C(@gitprofilex/plugin-github)
    C --> D(@gitprofilex/card-stats)
    D --> E(@gitprofilex/svg-engine)
    D --> F(@gitprofilex/theme-engine)
    D --> G(@gitprofilex/design-system)
    H(apps/playground) --> A
```

## Quick Start (Self-Hosted)

```bash
# Clone the repository
git clone https://github.com/yourname/gitprofilex.git
cd gitprofilex

# Install dependencies (requires pnpm)
pnpm install

# Build everything
pnpm build

# Start the API and Playground
pnpm dev
```

## Docker Usage

GitProfileX provides production-ready Dockerfiles. You can deploy it instantly using Docker Compose:

```bash
# Build and run containers (API on port 3000, Playground on port 8080)
docker-compose up --build -d
```

## Deployment Guide (Vercel)

GitProfileX is configured to deploy instantly on Vercel as a Monorepo.

1. Import your repository into Vercel.
2. The `vercel.json` automatically maps the `/api/*` endpoints to the Node API functions, and `/` endpoints to the Playground static site.
3. Add the following Environment Variables in Vercel:
   - `GITHUB_TOKENS`: (Optional but recommended) Your GitHub PAT.

## The GitProfileX Playground

Don't want to mess with URLs manually? GitProfileX comes with a fully-featured Web Playground (`apps/playground`) that lets you configure your card visually and generates the Markdown/URL for you. 

Run `pnpm --filter playground run dev` to test it locally.

## Examples

Embed this in your `README.md`:

```md
![My GitHub Stats](https://your-deployment.vercel.app/api/v1/stats?username=torvalds&theme=dracula&show_icons=true)
```

## FAQ

**Q: Why not just use existing solutions?**
A: GitProfileX separates the rendering engine from the data sources, meaning we don't rely on heavy templating languages. Our custom AST-based SVG engine is ridiculously fast and easy to extend.

**Q: Can I add new cards?**
A: Yes! Because of the modular design, you can easily create new plugins and card packages in the `packages/` directory.

## Features (v0.1.0)
- ✅ Ultra-fast Native Node.js Fetch (No Axios)
- ✅ Abstract Syntax Tree SVG Engine (0 string concatenation)
- ✅ Round-Robin GitHub Token Pool
- ✅ Rate-limiting, Pino Logging, and Zod Validation
- ✅ Modular Plugin Architecture
- ✅ Live UI Playground

See [ROADMAP.md](./ROADMAP.md) for future plans.
