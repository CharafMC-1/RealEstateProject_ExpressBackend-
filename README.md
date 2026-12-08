# Real estate customer API

Express + TypeScript API for the **customer** entity: registration, login (JWT in an HttpOnly cookie) and
customer create / read / update. Customer passwords are hashed with Argon2; neither the password nor its hash is
ever returned by the API.

## Technologies

Node.js, Express 5, TypeScript, PostgreSQL (`pg`), JWT (`jsonwebtoken`), Argon2, Zod, cookie-parser,
Docker Compose (database), Postman (testing).

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`, then set the PostgreSQL credentials and a long random `JWT_SECRET`.
   **Never commit `.env`** - it is listed in `.gitignore`.
3. Start PostgreSQL with `docker compose up -d`.
4. Start the API with `npm run dev` (port 3000 by default). Run `npm run build` to type-check.

| Variable | Description |
|---|---|
| `PORT` | API port (default 3000) |
| `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | Database credentials |
| `POSTGRES_HOST` / `POSTGRES_PORT` | Database host and port |
| `JWT_SECRET` | Secret used to sign tokens |
| `JWT_EXPIRES_MINUTES` | Token and cookie lifetime in minutes (**10**) |

## Database setup

`docker compose up -d` creates the database and runs `database/init.sql` the first time only
(`docker compose down -v` resets it). For an existing database, run `database/migrate_customer_auth.sql`;
customers created before the migration need a password before they can log in.
The `customer` table has one extra column for authentication: `password_hash`.

## Endpoints

All responses are JSON. Protected endpoints use the HttpOnly `session` cookie set by login.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a customer |
| POST | `/api/auth/login` | Public | Verify credentials and set the session cookie |
| POST | `/api/auth/logout` | Public | Clear the session cookie |
| GET | `/api/auth/me` | Logged in | Current customer |
| POST | `/api/customers` | Logged in | Create a customer |
| GET | `/api/customers?page=1&limit=10` | Logged in | List customers (paginated) |
| GET | `/api/customers/:id` | Logged in, own record only | Read a customer |
| PUT | `/api/customers/:id` | Logged in, own record only | Update customer details and optionally the password |

There is deliberately no customer delete endpoint.

Customer fields: `name`, `email` (unique), `phoneNumber` (7-8 digit number, unique), `gender` (`Male` or `Female`),
and `password` (8-64 characters). Updates need all fields except `password`; an omitted password stays unchanged.
The list response has `customers`, `total`, `page`, `limit` and `totalPages`.
Errors look like `{ "error": "..." }` (validation errors add `details`). Status codes: 400 validation,
401 not logged in / bad credentials / expired token, 403 not your record, 404 not found, 409 duplicate email or phone.

## Authentication explanation

- Passwords are hashed with Argon2 before saving.
- Login checks the email and password and signs a JWT (HS256) with the customer id. The token **expires after
  10 minutes** (`JWT_EXPIRES_MINUTES`).
- The token is stored in an HttpOnly cookie named `session` (JavaScript cannot read it); it is `Secure` in production.
- The `authenticate` middleware checks the cookie on protected routes; missing, invalid or expired tokens return 401.
- `authorizeOwner` makes sure a customer can only read or update their own record.
- Logout clears the cookie.

## Testing with Postman

Import `postman/RealEstate_Customer_API.postman_collection.json`. Postman keeps cookies automatically. On a fresh
database run the folders in order: Auth, Customers, Error cases, Logout. If you get "Session expired", log in again.
