# SocietyWheels 🚗🛵

Rent bikes and cars from your neighbours within your housing society. Safe, verified, and insured.

---

## Architecture

This is a **monorepo** with two independent modules:

```
society-wheels/
├── client/      → React + Vite frontend (port 5173)
├── server/      → Express REST API backend (port 5001)
├── package.json → Root: runs both with `npm run dev`
└── CONTRIBUTING.md → Workflow rules (commits, plans, READMEs)
```

Each module has its own `README.md` with detailed documentation:
- [Client README](./client/README.md)
- [Server README](./server/README.md)

## Quick Start

```bash
# 1. Install all dependencies
npm run install:all

# 2. Install root devDependencies (concurrently)
npm install

# 3. Start both client and server
npm run dev
```

The client opens at [http://localhost:5173](http://localhost:5173) and the API runs at [http://localhost:5001](http://localhost:5001).

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts both client + server concurrently |
| `npm run client` | Starts only the frontend |
| `npm run server` | Starts only the backend |
| `npm run install:all` | Installs deps in both client/ and server/ |
| `npm run build` | Builds the client for production |

## Demo Credentials

| Email | Password | Role |
|-------|----------|------|
| priya@test.com | pass123 | Renter |
| rajesh@test.com | pass123 | Owner |
| amit@test.com | pass123 | Owner |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for workflow rules:
- Implementation plan before any code change
- Conventional commit format (`feat:`, `fix:`, `refactor:`, etc.)
- Module READMEs must be kept up to date

## Tech Stack

- **Frontend**: React 19, Vite 8, Lucide React icons
- **Backend**: Node.js, Express 4, CORS
- **Auth**: Header-based (`x-user-id`) — upgrade to JWT planned
- **Data**: In-memory arrays (seed data) — database integration planned
