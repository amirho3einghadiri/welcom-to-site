# Docker Setup Instructions

## Quick Start

```bash
docker compose up --build
```

This will:
1. Start MySQL 8 database
2. Build the Next.js application
3. Run Prisma migrations
4. Start the server with Socket.io

## Services

### Database (MySQL 8)
- **Container**: `harbor-db`
- **Port**: `3306`
- **Database**: `harbor`
- **User**: `harbor`
- **Password**: `harborpass`
- **Root Password**: `rootpass`
- **Volume**: `mysql_data` (persistent)

### Application
- **Container**: `harbor-app`
- **Port**: `3000`
- **URL**: http://localhost:3000
- **Socket.io**: http://localhost:3000/api/socket

## Environment Variables

Create a `.env` file (optional, defaults are set in docker-compose.yml):

```env
JWT_SECRET=your-secret-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Commands

### Start services
```bash
docker compose up
```

### Start in background
```bash
docker compose up -d
```

### Rebuild and start
```bash
docker compose up --build
```

### Stop services
```bash
docker compose down
```

### Stop and remove volumes (⚠️ deletes database)
```bash
docker compose down -v
```

### View logs
```bash
docker compose logs -f app
docker compose logs -f db
```

### Access database
```bash
docker compose exec db mysql -u harbor -pharborpass harbor
```

### Run Prisma Studio
```bash
docker compose exec app npx prisma studio
```

### Run database seed
```bash
docker compose exec app npm run db:seed
```

## Troubleshooting

### Port already in use
If port 3000 or 3306 is already in use, modify ports in `docker-compose.yml`:
```yaml
ports:
  - "3001:3000"  # Use 3001 instead of 3000
```

### Database connection errors
Wait for database health check to pass (about 10-30 seconds on first start).

### Prisma errors
If schema changes, rebuild:
```bash
docker compose down
docker compose up --build
```

### Windows-specific issues
- Ensure Docker Desktop is running
- Use WSL2 backend if available
- Check file permissions if build fails

## Production Notes

1. **Change JWT_SECRET**: Set a strong secret in `.env` or docker-compose.yml
2. **Database backups**: Regularly backup `mysql_data` volume
3. **Security**: Don't expose database port (3306) in production
4. **Environment**: Set `NODE_ENV=production` (already set in docker-compose.yml)

