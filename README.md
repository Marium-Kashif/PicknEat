# PICKnEAT Backend API

Node.js + Express + Prisma backend for PICKnEAT mobile app.

## Stack
- Node.js (v18+)
- Express (TypeScript)
- Prisma ORM (MySQL)
- bcrypt (hash, password)
- JWT (auth)
- nodemailer (emails, stub)
- dotenv

---

## Directory Structure

- `/prisma` - Prisma schema & seed
- `/src/controllers` - API logic
- `/src/services` - Core business logic
- `/src/routes` - Express routers
- `/src/middleware` - Middleware logic
- `/src/utils` - Helpers (JWT, email, pickup)
- `app.ts` - Express app
- `server.ts` - Server entry

---

## Setup & Run
1. Copy `.env.example` -> `.env` and edit `DATABASE_URL` and secrets
2. `npm install`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init`
5. `npm run prisma:seed` # Inserts admin, student, faculty, menu items
6. `npm run dev`

## Dev Tips
- Use Postman/Insomnia for API
- For JWT routes, send `Authorization: Bearer <token>`
- Use `/orders` as student/faculty, payment_method=online to test wallet deduction/discounts
- Update wallet via `/wallet/topup` (stub)
- Use `/admin/reports/*` for sales/analytics

---

## Prisma DB
- Edit `prisma/schema.prisma` and run `npx prisma migrate dev`
- Use `prisma studio` (`npx prisma studio`)

---

## Main Scripts
- `dev` - run in dev hot-reload mode
- `start` - run production
- `prisma:migrate` - DB migration
- `prisma:seed` - Seed initial data

---

## Security Notes
- Passwords: bcrypt, min saltRounds=10
- JWT refresh tokens: (in-memory or DB; update as needed)
- HTTPS in production
- Validate/sanitize all request data

---

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register/student` - Register student (wallet: 1000 PKR)
- `POST /register/faculty` - Register faculty (wallet: 1000 PKR, 30% discount)
- `POST /login` - Login (returns accessToken, refreshToken)
- `POST /logout` - Logout
- `POST /forgot-password` - Request password reset
- `POST /reset-password` - Reset password with token
- `POST /favorites` - Add favorite item (auth required)
- `DELETE /favorites/:id` - Remove favorite (auth required)
- `GET /favorites/user/:userId` - Get user favorites (auth required)

### Menu (`/api/menu`)
- `GET /` - List all available menu items (auth required, faculty see discounted price)
- `GET /:id` - Get menu item details (auth required)
- `POST /` - Add menu item (admin only)
- `PATCH /:id` - Update menu item (admin only)
- `DELETE /:id` - Soft delete menu item (admin only)

### Orders (`/api/orders`)
- `POST /` - Place order (auth required, items: [{itemId, quantity}], payment_method: cash|online)
- `GET /:id` - Get order details (auth required)
- `GET /user/:userId` - Get user orders (auth required)
- `PATCH /:id/status` - Update order status (admin only: pending|preparing|ready|completed|cancelled)

### Payments (`/api/payments`)
- `POST /initiate` - Initiate external payment (JazzCash/Easypaisa stub)
- `POST /verify` - Verify external payment
- `POST /wallet/topup` - Top up wallet (auth required)

### Feedback (`/api/feedback`)
- `POST /` - Add feedback for order (auth required, rating: 1-5)
- `GET /user/:userId` - Get feedback by user (auth required)
- `GET /order/:orderId` - Get feedback for order (auth required)

### Notifications (`/api/notifications`)
- `POST /send` - Send notification (admin only)
- `GET /user/:userId` - Get user notifications (auth required)
- `PATCH /:id/read` - Mark notification as read (auth required)

### Admin (`/api/admin`)
- `GET /orders` - List all orders (admin only)
- `GET /reports/daily-sales?date=YYYY-MM-DD` - Daily sales report (admin only)
- `GET /reports/most-ordered` - Top 5 most ordered items (admin only)

---

## Sample API Usage

### Register & Login
```bash
# Register student
curl -X POST http://localhost:4000/api/auth/register/student \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@test.com","password":"Alice@123","department":"CS"}'

# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student1@pickneat.local","password":"Student@123"}'
# Returns: { accessToken, refreshToken, user: {...} }
```

### Place Order (with wallet deduction & faculty discount)
```bash
curl -X POST http://localhost:4000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"items":[{"itemId":1,"quantity":2}],"payment_method":"online"}'
```

### Get Menu (faculty sees discounted price)
```bash
curl -X GET http://localhost:4000/api/menu \
  -H "Authorization: Bearer FACULTY_TOKEN"
```

### Admin: Update Order Status
```bash
curl -X PATCH http://localhost:4000/api/orders/1/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{"status":"ready"}'
```

---

## Testing

Use Postman or curl with the sample commands above. All protected routes require `Authorization: Bearer <accessToken>` header.

**Default seeded users:**
- Admin: `admin@pickneat.local` / `Admin@123`
- Student: `student1@pickneat.local` / `Student@123`
- Faculty: `faculty1@pickneat.local` / `Faculty@123`
