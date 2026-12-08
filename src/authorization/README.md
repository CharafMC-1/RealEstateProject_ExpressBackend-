# Authorization (customer + employee)

Separate folder that decides **who may do what**. Two roles:

| Role | Can do |
|---|---|
| `employee` | Everything on `/api/customers` and `/api/employees` |
| `customer` | Read and update **only their own** customer record. Nothing else |

The full table is in `rules.ts` - that is the only file to edit if the permissions change.
(The `role` column in the employee table is just a job title. The authorization role comes from the login:
customer login = `customer`, employee login = `employee`.)

## How it works

1. Login puts a signed JWT in the HttpOnly `session` cookie (customer login already does this).
   The employee login (`employeeAuth.routes.ts`) does the same with `{ employeeId }`; customer tokens have `{ userId }`.
2. `requireLogin` reads the cookie and sets `req.user = { id, role }`. No cookie / bad or expired token = **401**.
3. `authorize('customers', 'read')` looks the action up in `rules.ts`. Role not allowed = **403**.

```ts
router.get('/:id', requireLogin, authorize('customers', 'read'), handler);
```

## Files

| File | Job |
|---|---|
| `rules.ts` | Who can do what (edit here) |
| `requireLogin.ts` | Checks the token, sets `req.user` |
| `authorize.ts` | `authorize(resource, action)` and `requireRole(...roles)` |
| `employeeAuth.routes.ts` | `POST /login` and `GET /me` for employees |
| `session.ts` | Cookie name, options, expiry |
| `types.ts` | `Role`, `AuthUser`, `req.user` type |

## Connect it (4 small steps)

Needs `cookie-parser`, `jsonwebtoken`, `argon2`, `zod` and `JWT_SECRET` / `JWT_EXPIRES_MINUTES` in `.env`
(the customer project already has them), plus the central `errorHandler`.

**1. Server** - add next to the other routes:
```ts
import employeeAuthRoutes from './authorization/employeeAuth.routes.js';
app.use('/api/auth/employee', employeeAuthRoutes);
```
The employee project also needs `app.use(cookieParser())` and `app.use(errorHandler)` (copy them from the customer server).

**2. Customer routes** - replace `authenticate` / `authorizeOwner` with:
```ts
import { requireLogin, authorize } from '../authorization/index.js';

router.post('/',      requireLogin, authorize('customers', 'create'), ...);
router.get('/',       requireLogin, authorize('customers', 'list'),   ...);
router.get('/:id',    requireLogin, authorize('customers', 'read'),   ...);
router.put('/:id',    requireLogin, authorize('customers', 'update'), ...);
router.delete('/:id', requireLogin, authorize('customers', 'delete'), ...); // when you add DELETE
```

**3. Employee routes** - same idea:
```ts
router.post('/',      requireLogin, authorize('employees', 'create'), validate(createEmployeeSchema), createEmployeeController);
router.get('/',       requireLogin, authorize('employees', 'list'),   getAllEmployeesController);
router.get('/:id',    requireLogin, authorize('employees', 'read'),   getEmployeeByIdController);
router.put('/:id',    requireLogin, authorize('employees', 'update'), validate(updateEmployeeSchema), updateEmployeeController);
router.delete('/:id', requireLogin, authorize('employees', 'delete'), deleteEmployeeController);
```

**4. First employee** (nobody can log in as an employee before this):
```
npx tsx scripts/createFirstEmployee.ts "Ali Hassan" ali@example.com MyPassword123 70123456 Male Manager
```

## Testing

Import `postman/RealEstate_Authorization.postman_collection.json`, set `employeeEmail` / `employeePassword`,
and run the folders in order. It checks 200 for allowed actions, 403 for a customer touching other records or
employee routes, and 401 when logged out.

## Status codes

`401` not logged in / bad or expired token / wrong credentials, `403` logged in but not allowed.
Error shape: `{ "error": "..." }`.

## Add a new entity later (e.g. property)

1. Add `'properties'` to `Resource` and a block in `rules.ts` (plus `selfRole` entry).
2. Put `requireLogin, authorize('properties', 'create')` on its routes.
