# Flashcards

A production-ready spaced-repetition flashcard app.

**Stack:** NestJS · Next.js 14 · PostgreSQL · TypeORM · JWT · Tailwind CSS

---

## Quick Start (local)

### 1. Prerequisites

- Node.js ≥ 18
- PostgreSQL 14+ running locally **or** Docker

### 2. Clone & install

```bash
git clone <repo-url>
cd flashcards

# Install all dependencies in one command
make install
# or: npm run install:all
```

### 3. Configure environment

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.local.example frontend/.env.local
```

Edit `backend/.env` — at minimum set a strong `JWT_SECRET` and your DB credentials.

### 4. Start the database

**Option A — Docker (recommended):**
```bash
make db-up
```

**Option B — local PostgreSQL:**
Create a database named `flashcards` and update `backend/.env` accordingly.

### 5. Start dev servers

```bash
make dev
# or: npm run dev
```

| Service  | URL                        |
|----------|----------------------------|
| Frontend | http://localhost:3000       |
| Backend  | http://localhost:3001/api  |

TypeORM `synchronize: true` is enabled in development — tables are created automatically on first run.

---

## Docker Compose (full stack)

```bash
cp .env.example .env
# Edit .env — set JWT_SECRET at minimum

make compose-up
# or: docker compose up --build
```

All three services (db, backend, frontend) start together.

---

## Project Structure

```
flashcards/
├── backend/                  NestJS API
│   └── src/
│       ├── entities/         TypeORM entities (User, Flashcard)
│       ├── auth/             Register · Login · Logout · Me
│       ├── cards/            CRUD · Random · Status
│       ├── common/
│       │   ├── decorators/   @CurrentUser()
│       │   ├── guards/       JwtAuthGuard
│       │   └── filters/      GlobalExceptionFilter
│       ├── database.config.ts
│       ├── app.module.ts
│       └── main.ts
│
└── frontend/                 Next.js 14 App Router
    └── src/
        ├── app/
        │   ├── login/
        │   ├── register/
        │   ├── dashboard/
        │   ├── cards/
        │   └── study/
        ├── components/
        │   ├── layout/       Navbar · AuthProvider
        │   └── ui/           Button · Input · Textarea
        ├── services/         auth.service · cards.service
        ├── store/            Zustand auth store
        ├── lib/              api-client (typed fetch)
        └── middleware.ts     Cookie-based route protection
```

---

## API Reference

### Auth — `/api/auth`

| Method | Path        | Auth | Description               |
|--------|-------------|------|---------------------------|
| POST   | `/register` | —    | Create account, set cookie |
| POST   | `/login`    | —    | Login, set cookie          |
| POST   | `/logout`   | —    | Clear cookie               |
| GET    | `/me`       | ✓    | Current user + card count  |

### Cards — `/api/cards`

| Method | Path          | Auth | Description            |
|--------|---------------|------|------------------------|
| POST   | `/`           | ✓    | Create flashcard        |
| GET    | `/`           | ✓    | List all + stats        |
| GET    | `/random`     | ✓    | Get one random card     |
| PATCH  | `/:id/status` | ✓    | Mark known / unknown    |
| DELETE | `/:id`        | ✓    | Delete card             |

---

## Environment Variables

### `backend/.env`

| Variable            | Default       | Notes                              |
|---------------------|---------------|------------------------------------|
| `DATABASE_HOST`     | `localhost`   |                                    |
| `DATABASE_PORT`     | `5432`        |                                    |
| `DATABASE_USER`     | `postgres`    |                                    |
| `DATABASE_PASSWORD` | `postgres`    |                                    |
| `DATABASE_NAME`     | `flashcards`  |                                    |
| `JWT_SECRET`        | —             | **Required.** Min 32 random chars  |
| `JWT_EXPIRES_IN`    | `7d`          |                                    |
| `PORT`              | `3001`        |                                    |
| `NODE_ENV`          | `development` | Set `production` to disable sync   |
| `FRONTEND_URL`      | `http://localhost:3000` | CORS origin             |

### `frontend/.env.local`

| Variable               | Default                        |
|------------------------|--------------------------------|
| `NEXT_PUBLIC_API_URL`  | `http://localhost:3001/api`    |

---

## Security Notes

- Passwords hashed with bcrypt (12 rounds)
- JWT stored in HTTP-only, SameSite=Lax cookie — not accessible from JavaScript
- `secure` cookie flag enabled when `NODE_ENV=production`
- Timing-safe login prevents user enumeration
- All routes are ownership-checked (users can only touch their own cards)
- `ValidationPipe` with `whitelist: true` strips unknown fields globally
- TypeORM `synchronize` disabled in production — use migrations

---

## Available Commands

```bash
make help          # Show all commands
make install       # Install all deps
make dev           # Start dev servers
make build         # Build for production
make db-up         # Start PostgreSQL via Docker
make compose-up    # Full stack via Docker Compose
make clean         # Remove build artifacts
```
