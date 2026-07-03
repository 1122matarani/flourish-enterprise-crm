# Flourish Enterprise Suite — Production PostgreSQL + JWT Ready Build

## What has been upgraded

- Node.js + Express production backend
- PostgreSQL-ready storage using `DATABASE_URL`
- JSON-file fallback when PostgreSQL is not configured
- JWT login API
- Secure password hashing support
- Daily automatic backup with `node-cron`
- Upload endpoint for documents/images
- Docker + PostgreSQL compose setup
- PM2/VPS hosting ready
- Existing frontend remains included in `/public`

## Default Super Admin

Email: `admin@flourishdigital.in`  
Password: `123456`

## Run locally without PostgreSQL

```bash
npm install
npm start
```

Open:

```text
http://localhost:3000
```

Data will save in:

```text
server/data/db.json
```

## Run with PostgreSQL using Docker

```bash
docker compose up -d --build
```

Open:

```text
http://YOUR_SERVER_IP:3000
```

## VPS setup with PostgreSQL

```bash
apt update && apt upgrade -y
apt install nodejs npm postgresql postgresql-contrib nginx -y
npm install
```

Create database:

```bash
sudo -u postgres psql
CREATE DATABASE flourish_erp;
CREATE USER flourish_user WITH PASSWORD 'StrongPasswordHere';
GRANT ALL PRIVILEGES ON DATABASE flourish_erp TO flourish_user;
\q
```

Create `.env`:

```env
PORT=3000
NODE_ENV=production
DATABASE_URL=postgres://flourish_user:StrongPasswordHere@localhost:5432/flourish_erp
JWT_SECRET=replace_with_long_random_secret
JWT_EXPIRES_IN=7d
BACKUP_CRON=0 2 * * *
```

Run migration:

```bash
npm run migrate
```

Start with PM2:

```bash
npm install -g pm2
pm2 start server/server.js --name flourish-suite
pm2 save
pm2 startup
```

## Nginx reverse proxy

```nginx
server {
    server_name erp.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

SSL:

```bash
apt install certbot python3-certbot-nginx -y
certbot --nginx
```

## Backup

Manual backup:

```bash
npm run backup
```

Automatic backups are saved in:

```text
server/backups/
```

## Important production note

The current frontend is kept compatible with the original dashboard and syncs the shared app database through `/api/db`. JWT APIs are included and ready for the next security-hardening phase, where each CRUD module should call role-protected APIs instead of syncing the full app state.
