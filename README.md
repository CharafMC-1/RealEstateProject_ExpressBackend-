# Real estate customer API

Express API for customer registration, authentication, and full customer CRUD operations.
Customer passwords are hashed with Argon2; neither the password nor its hash is returned by the API.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`, then set the PostgreSQL credentials and a long random `JWT_SECRET`.
3. Start PostgreSQL with `docker compose up -d`.
4. Start the API with `npm run dev` (port 3000 by default). Run `npm run build` to type-check.

The database initialization script applies to a new database. For an existing database, run
`database/migrate_customer_auth.sql`. Customers created before the migration need a password set
before they can log in.

Promote a registered customer to admin in PostgreSQL:

```sql
UPDATE customer SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

## Endpoints

All API responses are JSON. Protected endpoints use the HttpOnly `session` cookie set by login.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a customer |
| POST | `/api/auth/login` | Public | Verify credentials and set the session cookie |
| POST | `/api/auth/logout` | Authenticated | Clear the session cookie |
| GET | `/api/auth/me` | Authenticated | Get the current customer |
| POST | `/api/customers` | Admin | Create a customer |
| GET | `/api/customers?page=1&limit=10` | Admin | List customers |
| GET | `/api/customers/:id` | Admin or record owner | Read a customer |
| PUT | `/api/customers/:id` | Admin or record owner | Update customer details and optionally the password |
| DELETE | `/api/customers/:id` | Admin | Delete a customer |

Customer request fields are `name`, `email`, `phoneNumber` (7-8 digit number), `gender`
(`Male` or `Female`), and `password` (8-64 characters). Updates require all fields except
`password`; an omitted password remains unchanged.

The Postman collection in `postman/customer-api.postman_collection.json` includes the customer
CRUD and authentication endpoints. Other business entities and their endpoints are outside this
customer-only implementation.
