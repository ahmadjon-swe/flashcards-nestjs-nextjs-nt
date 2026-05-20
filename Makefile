.PHONY: install dev build db-up db-down compose-up compose-down clean help

# ── Default ──────────────────────────────────────────────────────────────────
help:
	@echo ""
	@echo "  Flashcards — available commands"
	@echo ""
	@echo "  make install      Install all dependencies"
	@echo "  make dev          Start backend + frontend in dev mode"
	@echo "  make build        Build both apps for production"
	@echo ""
	@echo "  make db-up        Start only PostgreSQL via Docker"
	@echo "  make db-down      Stop PostgreSQL container"
	@echo ""
	@echo "  make compose-up   Start full stack via Docker Compose"
	@echo "  make compose-down Stop Docker Compose stack"
	@echo ""
	@echo "  make clean        Remove build artifacts"
	@echo ""

# ── Install ───────────────────────────────────────────────────────────────────
install:
	npm install
	npm install --prefix backend
	npm install --prefix frontend

# ── Dev ──────────────────────────────────────────────────────────────────────
dev:
	npm run dev

# ── Build ────────────────────────────────────────────────────────────────────
build:
	npm run build

# ── Database (local Docker) ──────────────────────────────────────────────────
db-up:
	docker compose up db -d
	@echo "PostgreSQL is up on port 5432"

db-down:
	docker compose stop db

# ── Docker Compose (full stack) ──────────────────────────────────────────────
compose-up:
	docker compose up --build

compose-down:
	docker compose down

# ── Clean ────────────────────────────────────────────────────────────────────
clean:
	rm -rf backend/dist
	rm -rf frontend/.next
	@echo "Build artifacts removed"
