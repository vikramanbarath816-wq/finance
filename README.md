# Dubai Real Estate Investment Analyzer

Model mortgage cashflow, cap rate, and 10-year ROI across 25 curated Dubai
listings, then generate an AI investment memo (Claude) for each deal.

## Stack

- **Client**: React + Vite + Tailwind + Framer Motion + Recharts + Leaflet
- **Server**: Express + Prisma + SQLite + Anthropic SDK

## Local development

```bash
# Server
cd server
cp .env.example .env   # add your ANTHROPIC_API_KEY
npm install
npx prisma generate && npx prisma db push
npm run seed
npm run dev             # http://localhost:3001

# Client (separate terminal)
cd client
echo "VITE_API_URL=http://localhost:3001/api" > .env
npm install
npm run dev              # http://localhost:5173
```

## Deployment

- **Client → Vercel**: import this repo, set the project root to `client/`,
  add env var `VITE_API_URL=https://<your-render-server>.onrender.com/api`.
- **Server → Render**: this repo includes `render.yaml` — create a new Blueprint
  on Render pointing at this repo, then set the `ANTHROPIC_API_KEY` secret in
  the Render dashboard (SQLite persists on the attached disk).
