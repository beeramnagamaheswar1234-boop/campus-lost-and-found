# CampusFind — Campus Lost & Found Portal

A responsive full-stack Lost and Found portal built with HTML5, CSS3, JavaScript ES6+, Node.js, Express and MongoDB. Includes JWT authentication, item listings, search/filter/date sorting, claims, user dashboard, admin statistics and a Postman collection.

## Requirements
- Node.js 18+ and npm
- MongoDB Atlas free cluster or local MongoDB
- Postman (for API testing)

## Run locally (Windows PowerShell)
1. Extract this ZIP and open the project folder in VS Code.
2. Install packages:
   ```powershell
   npm install
   ```
3. Copy environment template:
   ```powershell
   Copy-Item .env.example .env
   ```
4. Open `.env` and replace `MONGODB_URI` with your real MongoDB connection string. Replace `JWT_SECRET` with a long random secret. Do not share or commit `.env`.
5. Start the app:
   ```powershell
   npm start
   ```
6. Open http://localhost:5000
7. (Optional) Add 10 sample items:
   ```powershell
   npm run seed
   ```

## MongoDB Atlas connection
Create a free shared cluster in MongoDB Atlas, create a database user, allow your development IP address in Network Access, then choose Connect → Drivers → Node.js. Copy the URI and replace the username, password and cluster host in `.env`. URL-encode special characters in the database password. Never use the placeholder URI as-is.

## Demo account
After running `npm run seed`:
- Email: `demo@campusfind.test`
- Password: `Demo123!`

The seed script creates a normal student account. To create an admin, register an account, then change that user's `role` to `admin` in MongoDB Atlas (users collection). Do not expose admin privileges through public registration.

## Main API endpoints
| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/api/health` | Health check | No |
| POST | `/api/auth/register` | Register | No |
| POST | `/api/auth/login` | Login and receive JWT | No |
| GET | `/api/auth/me` | Current user | Yes |
| GET | `/api/items` | List/search/filter/sort items | No |
| GET | `/api/items/:id` | Item details | No |
| POST | `/api/items` | Create listing | Yes |
| GET | `/api/items/mine` | My listings | Yes |
| PATCH | `/api/items/:id` | Update listing | Owner/Admin |
| DELETE | `/api/items/:id` | Delete listing | Owner/Admin |
| POST | `/api/claims` | Submit claim | Yes |
| GET | `/api/claims/mine` | My claims | Yes |
| GET | `/api/claims/received` | Claims on my listings | Yes |
| PATCH | `/api/claims/:id/review` | Approve/reject claim | Owner/Admin |
| GET | `/api/admin/stats` | Dashboard statistics | Admin |
| GET | `/api/admin/items` | Manage all listings | Admin |
| GET | `/api/admin/claims` | View all claims | Admin |

For protected requests add `Authorization: Bearer YOUR_TOKEN`.

## Postman
Import `postman/CampusFind.postman_collection.json`. Set `baseUrl`, log in and paste the returned token into `token`. Create a listing and paste its ID into `itemId` before running item update/detail and claim tests. The collection contains more than eight examples, including invalid input and unauthorized access.

## Custom feature
Date sorting is available using `GET /api/items?sort=newest` or `GET /api/items?sort=oldest`. The admin dashboard also shows basic counts for users, listings, lost/found items and claim statuses.

## Security notes
Passwords are hashed with bcrypt. JWTs protect private routes. Admin routes check the user's database role. Express Helmet, rate limiting, request validation and ownership checks are included. For production, configure strict CORS, HTTPS, secure hosting secrets, image upload validation/storage, email verification and stronger audit logging.

## Deployment
Deploy the repository to an approved Node.js host (for example Render). Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN` and `CLIENT_URL` in the host's environment settings. Build command: `npm install`; start command: `npm start`. Use your deployed domain as `CLIENT_URL`. Ensure Atlas Network Access permits the host's outbound connection according to your provider's guidance.

## AI-use disclosure
If required by your course, disclose that AI assistance was used to scaffold and explain parts of the project. Review, test, customize and understand every file before submission. This project is a starter implementation and should be adapted to your instructor's approved requirements and report format.
