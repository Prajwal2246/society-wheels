# Server — SocietyWheels API

## Purpose
Express.js REST API that serves all data operations for the SocietyWheels app.
Runs on **port 5001** and is consumed by the React client on port 5173.

## Structure

```
server/
├── server.js              # Express entry point — mounts routes, sets up middleware
├── package.json           # Dependencies: express, cors, nodemon
└── src/
    ├── data/
    │   └── seed.js        # In-memory store (users, vehicles, bookings arrays)
    ├── middleware/
    │   └── authMiddleware.js  # x-user-id header check → attaches req.user
    └── routes/
        ├── auth.js        # POST /api/auth/login, POST /api/auth/register
        ├── vehicles.js    # GET /api/vehicles, POST, PATCH /:id/availability
        └── bookings.js    # GET /api/bookings, POST, PATCH /:id/status
```

## API Reference

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login with email + password |
| POST | `/api/auth/register` | No | Register new user |

### Vehicles
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/vehicles` | No | Get all vehicles |
| POST | `/api/vehicles` | Yes (owner) | Add a new vehicle |
| PATCH | `/api/vehicles/:id/availability` | Yes (owner) | Toggle available flag |

### Bookings
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/bookings` | Yes | Get bookings for current user |
| POST | `/api/bookings` | Yes (renter) | Create a booking request |
| PATCH | `/api/bookings/:id/status` | Yes (owner) | Confirm or decline booking |

## Authentication
All protected routes require an `x-user-id` header:
```
x-user-id: u1
```
This is set by the client after a successful login. No JWT is used in this phase — designed to be upgraded.

## Running

```bash
# Install dependencies
npm install

# Development (auto-restart)
npm run dev

# Production
npm start
```

## Key Decisions
- **In-memory store**: Data lives in `seed.js` arrays. Resets on server restart. Ready to be replaced with MongoDB/PostgreSQL.
- **No JWT**: Simple header-based auth for dev speed. Replace `authMiddleware.js` to upgrade.
- **CORS**: Only allows requests from `http://localhost:5173` (Vite dev server).

## Last Updated
2026-05-20 — Initial scaffold (Phase 1 of frontend/backend split)
