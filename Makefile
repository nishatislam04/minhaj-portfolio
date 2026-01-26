.PHONY: help dev build start lint lint-fix type-check db-seed db-push db-migrate db-studio docker-up docker-down docker-clean

# Development
dev: docker-up
	bun run dev

dev-simple:
	bun run dev:simple

# Production
build:
	bun run build

start:
	bun run start

# Code quality
lint:
	bun run lint

lint-fix:
	bun run lint:fix

type-check:
	bun run type-check

# Database operations
generate:
	bunx --bun prisma generate

seed:
	bun run db:seed

push:
	bunx --bun prisma db push --force-reset

migrate:
	bunx --bun prisma migrate dev

reset:
	bunx --bun prisma migrate reset

studio:
	bunx --bun prisma studio

up:
	@echo "Starting Docker services..."
	docker-compose up -d

# Docker operations
docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-clean:
	docker-compose down -v
	docker system prune -f

next-upgrade:
	bun i next@canary
