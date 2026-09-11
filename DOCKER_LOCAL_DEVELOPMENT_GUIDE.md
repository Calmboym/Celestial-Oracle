# Celestial Oracle — Local Docker Development & Testing Guide

This guide provides step-by-step instructions for running the complete full-stack **Celestial Oracle** platform locally using Docker Compose, including production-grade PostgreSQL, automated database migrations, Stripe test webhooks, and administrative tooling.

---

## 1. Prerequisites

1. **Docker Desktop** (v24.0+ recommended with Docker Compose v2)
   - [Install Docker Desktop for Windows / Mac / Linux](https://www.docker.com/products/docker-desktop/)
   - Ensure Docker service is running (`docker info` should return server details).
2. **Git** (optional, for version control operations).
3. **Stripe CLI** (optional, only needed for forwarding live test-mode webhooks locally).

---

## 2. Environment Configuration

Copy `.env.example` to `.env` in the project root:

### Windows Command Prompt (cmd.exe):
```cmd
copy .env.example .env
```

### Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

### macOS / Linux (Bash / Zsh):
```bash
cp .env.example .env
```

Review `.env` and verify the settings:
```env
PORT=3000
NODE_ENV=production
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=celestial_oracle
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/celestial_oracle
ADMIN_SECRET_KEY=celestial_admin_secret_2026
SESSION_SECRET=celestial_secure_session_secret_default_2026

# Optional External Keys:
GEMINI_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
VITE_STRIPE_PUBLISHABLE_KEY=
```

---

## 3. Starting the Platform

Build and start the container services in detached mode:

```bash
docker compose up --build -d
```

### Verify Service Status:
```bash
docker compose ps
```

Expected output:
```text
NAME                         IMAGE               COMMAND                  SERVICE             STATUS              PORTS
celestial_oracle_app        celestial-app       "npm run start"          app                 running (healthy)   0.0.0.0:3000->3000/tcp
celestial_oracle_postgres   postgres:16-alpine  "docker-entrypoint.s…"   postgres            running (healthy)   0.0.0.0:5432->5432/tcp
```

### Follow Logs:
```bash
# View all logs
docker compose logs -f

# View application logs only
docker compose logs -f app

# View database logs only
docker compose logs -f postgres
```

---

## 4. Accessing the Application

- **Web Application & Interactive Oracles:** [http://localhost:3000](http://localhost:3000)
- **English View:** [http://localhost:3000/en](http://localhost:3000/en)
- **Admin & Telemetry Dashboard:** [http://localhost:3000/admin](http://localhost:3000/admin) or [http://localhost:3000/en/admin](http://localhost:3000/en/admin)
- **API Health Check:** [http://localhost:3000/api/health](http://localhost:3000/api/health)

---

## 5. Database Migrations & Seeding

### Automated Migrations
On startup, the application container automatically checks `server/db/migrations` and applies any unapplied SQL migrations transactionally into PostgreSQL, tracking them in the `schema_migrations` table.

To inspect applied migrations:
```bash
docker compose exec postgres psql -U postgres -d celestial_oracle -c "SELECT * FROM schema_migrations;"
```

### Seed Development Admin User
To provision or reset a local administrator account in PostgreSQL:

```bash
docker compose exec app npm run seed:admin
```

This creates an account with ID `admin_user`, gives them the `admin` role and `celestial_unlimited` subscription tier, and prints immediate browser instructions and signed session tokens.

---

## 6. Inspecting PostgreSQL Directly

You can open an interactive `psql` session inside the database container:

```bash
docker compose exec -it postgres psql -U postgres -d celestial_oracle
```

### Common Useful Queries:
```sql
-- List all tables
\dt

-- View registered users and their roles
SELECT id, email, role, credits, subscription_tier FROM users;

-- View recent synthesized readings
SELECT id, user_id, reading_type, resonance_feedback, created_at FROM readings ORDER BY created_at DESC LIMIT 5;

-- View financial ledger transactions
SELECT id, user_id, amount, balance_after, type, created_at FROM credit_transactions ORDER BY created_at DESC LIMIT 10;

-- Exit psql
\q
```

---

## 7. Running Test Suites in Docker

All automated integration suites can be run directly inside the container against the live PostgreSQL database:

```bash
# 1. Full Database Integration Suite (12 tests)
docker compose exec app npm run test:db

# 2. Stripe Test-Mode Integration Suite (31 tests)
docker compose exec app npm run test:stripe

# 3. End-to-End Monetization & Idempotency Suite (34 tests)
docker compose exec app npm run test:e2e

# 4. Admin RBAC & Security Audit Suite (24 tests)
docker compose exec app npm run test:admin

# 5. Run ALL Suites in Sequence (101 automated tests)
docker compose exec app npm run test
```

---

## 8. Verifying Data Persistence

The Docker configuration uses a named volume `celestial_oracle_pgdata` to guarantee persistent storage across container lifecycles.

### Persistence Test Procedure:
1. Generate a reading or create an admin user on [http://localhost:3000](http://localhost:3000).
2. Stop and remove the containers:
   ```bash
   docker compose down
   ```
3. Restart the containers:
   ```bash
   docker compose up -d
   ```
4. Verify your user and reading data are still present:
   ```bash
   docker compose exec postgres psql -U postgres -d celestial_oracle -c "SELECT count(*) FROM users;"
   ```
   The count will match the pre-shutdown state.

---

## 9. Local Stripe Webhook Forwarding

To test live checkout flows and webhooks from your local machine:

1. Log in to Stripe CLI:
   ```bash
   stripe login
   ```
2. Forward events to the container's webhook route:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
3. Copy the printed webhook signing secret (`whsec_...`) and update `STRIPE_WEBHOOK_SECRET` in `.env`.
4. Trigger a simulated test payment:
   ```bash
   stripe trigger checkout.session.completed
   ```
5. Check the application logs to confirm instant, idempotent crediting:
   ```bash
   docker compose logs app | grep "Stripe Webhook"
   ```

---

## 10. Stopping and Resetting

### Normal Stop:
```bash
docker compose down
```

### Complete Reset (Wipes Database Volume):
```bash
docker compose down -v
```
*(Warning: This removes `celestial_oracle_pgdata` and starts the database fresh on the next run).*
