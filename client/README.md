# Client — SocietyWheels Frontend

## Purpose
React + Vite single-page application. All UI, routing, and user interaction lives here.
Communicates with the Express backend via `/api` proxy (no CORS issues in dev).

## Structure

```
client/
├── index.html                # HTML entry point with SEO meta tags
├── vite.config.js            # Vite config — proxies /api → localhost:5001
├── package.json              # React, Vite, lucide-react dependencies
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── main.jsx              # React DOM mount point
    ├── App.jsx               # Root orchestrator — routing, state, API calls
    ├── styles/
    │   └── index.css         # All global CSS (extracted from old App.jsx)
    ├── components/           # Reusable UI atoms
    │   ├── Navbar.jsx        # Top navigation bar
    │   ├── Notification.jsx  # Toast notification
    │   └── VehicleCard.jsx   # Vehicle listing card
    ├── pages/                # Full-page views
    │   ├── LandingPage.jsx   # Public homepage
    │   ├── AuthPage.jsx      # Login + Register
    │   ├── RenterDashboard.jsx  # Browse vehicles, view bookings
    │   ├── VehicleDetail.jsx    # Vehicle info + booking form
    │   ├── OwnerDashboard.jsx   # Manage vehicles, requests, history
    │   └── AddVehiclePage.jsx   # List a new vehicle form
    ├── services/
    │   └── api.js            # All fetch() calls to backend
    └── utils/
        └── helpers.js        # Pure functions (formatCurrency, etc.)
```

## Key Architecture Decisions

- **No client-side routing library** (yet) — uses simple `page` state string. React Router can be added when needed.
- **API service layer** — Components never call `fetch()` directly. All backend calls go through `services/api.js`.
- **Auth via localStorage** — After login, `sw_user_id` is stored in localStorage and sent as `x-user-id` header on protected requests.
- **CSS in a file** — All styles live in `styles/index.css` instead of a JS string. Imported once in `main.jsx`.

## Running

```bash
cd client
npm install
npm run dev    # starts on http://localhost:5173
```

## How to Add a New Page

1. Create `src/pages/MyNewPage.jsx`
2. Import it in `src/App.jsx`
3. Add a condition in `renderPage()` for the new page name
4. Add navigation from other components via `setPage("my-new-page")`

## How to Add a New API Call

1. Add the function in `src/services/api.js`
2. Call it from `App.jsx` or the relevant page component
3. Update `server/src/routes/` with the matching endpoint

## Last Updated
2026-05-20 — Initial scaffold (Phase 2 of frontend/backend split)
