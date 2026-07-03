# Flourish Enterprise Suite — Final Modern Stack

Included technologies:
- Next.js + React + TypeScript frontend
- Tailwind CSS
- Node.js / Express API
- PostgreSQL + Prisma schema
- Redis-ready config
- JWT-ready authentication
- Docker Compose
- Nginx config
- Previous working build in `legacy-fullstack/`

## Run legacy working build
Use this for current functional ERP:
```bash
cd legacy-fullstack/flourish_enterprise_production_postgresql_jwt
npm install
npm start
```

## Run modern stack starter
```bash
npm install
docker compose up -d postgres redis
npm run dev:api
npm run dev:web
```

Web: http://localhost:3001
API: http://localhost:3000/api/health

Note: Full migration of every ERP module into React/Prisma is a large development phase. This ZIP provides the professional architecture and preserves the current working full-stack build for migration.
