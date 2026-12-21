# Nest web

React + Vite frontend for the Nest budgeting app.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173, proxies /v1 to localhost:8080
npm run lint
npm run build    # outputs to dist/
```

## Environment variables

Put these in `.env` (not committed). Vite bakes them in at build time.

| Name            | Purpose          |
| --------------- | ---------------- |
| `VITE_API_URL`  | Backend base URL |
| `VITE_APP_NAME` | App name         |

## Deployment

Hosted on Cloudflare Workers (static assets). The backend runs on Render.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Settings: `wrangler.jsonc`
- Set the variables above as **build** variables in Cloudflare.
- The backend must allow the frontend's `workers.dev` origin in CORS.
