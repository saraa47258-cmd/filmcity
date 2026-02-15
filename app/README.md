# FilmCity Movies System

A production-ready Movies Web System with a public catalog and a protected admin dashboard.

## Features
- Public home with hero, search, filters, and pagination
- Movie detail pages with “Watch” actions
- Admin dashboard with login, CRUD, search, filters, and delete confirmation
- Prisma ORM with PostgreSQL and seeded demo content
- NextAuth credentials auth for admin-only routes

## Local setup
1. Copy environment variables:
	```bash
	cp .env.example .env
	```
2. Update `DATABASE_URL` to your local Postgres instance.
3. Install dependencies:
	```bash
	npm install
	```
4. Run migrations and seed:
	```bash
	npm run db:migrate
	npm run db:seed
	```
5. Start the dev server:
	```bash
	npm run dev
	```

Open http://localhost:3000

## Docker setup
1. Copy environment variables:
	```bash
	cp .env.example .env
	```
2. Update `DATABASE_URL` to use the docker host:
	```
	DATABASE_URL=postgresql://filmcity:filmcity@db:5432/filmcity
	```
3. Run docker compose:
	```bash
	docker compose up --build
	```
4. In another terminal, run migrations and seed:
	```bash
	docker compose exec web npm run db:migrate
	docker compose exec web npm run db:seed
	```

## Admin credentials (demo)
- Email: `admin@filmcity.local`
- Password: `FilmCityAdmin!23`

For production, replace `ADMIN_PASSWORD_HASH` using:
```bash
npm run admin:hash -- "YourStrongPassword"
```

## Useful commands
- `npm run db:generate`
- `npm run db:migrate`
- `npm run db:seed`
- `npm run db:studio`

## Project structure
- `app/` App Router pages and API routes
- `components/` Shared UI components
- `lib/` Database, auth, and validation helpers
- `prisma/` Prisma schema and seed script
- `styles/` Global styles (Tailwind in app/globals.css)
