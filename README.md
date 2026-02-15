# Demo App

A 3-service Docker stack: **Traefik** (reverse proxy + SSL), **SvelteKit frontend**, and **Express backend**.

## Project Structure

```
demo-app/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       └── index.js          # Express API server
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── svelte.config.js
│   ├── vite.config.js
│   └── src/
│       ├── app.html
│       └── routes/
│           ├── +page.svelte   # Items list UI (Svelte 5)
│           └── +page.js       # Load function: fetch /api/items
├── compose.yml                # Local development
├── compose.prod.yml           # Production with Traefik + SSL
└── .gitignore
```

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/items` | Returns a JSON array of items |
| `GET /api/health` | Health check — `{"status": "ok"}` |

## Local Development

Runs frontend and backend only (no Traefik). Vite proxies `/api` requests to the backend.

```bash
docker compose up --build
```

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

Source files are bind-mounted, so changes are reflected immediately:
- Backend uses `node --watch` for auto-restart
- Frontend uses Vite's HMR

## Production

Runs all three services behind Traefik with automatic HTTPS via Let's Encrypt.

```bash
docker compose -f compose.prod.yml up -d --build
```

Only Traefik exposes ports (80 and 443). Backend and frontend are internal.

### Configuration

Before deploying, update `compose.prod.yml`:

1. Replace `qubit.com.ng` with your domain in all Traefik router rules and the `ORIGIN` env var
2. Set the ACME email to your address for Let's Encrypt notifications

## How API Routing Works

The frontend always fetches `/api/items` as a relative path. Routing is handled transparently per environment:

| Environment | Router | Target |
|---|---|---|
| Dev | Vite dev server proxy | `http://backend:3000` |
| Production | Traefik `PathPrefix(/api)` | Backend container (port 3000) |

No environment variables or conditional logic in frontend code.

## Environment Variables

### Backend

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server listen port |
| `CORS_ORIGIN` | `*` | Allowed CORS origin |

### Frontend (Production)

| Variable | Description |
|---|---|
| `ORIGIN` | Required by SvelteKit adapter-node for CSRF protection |
