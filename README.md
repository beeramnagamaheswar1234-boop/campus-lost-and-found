## 🌐 Live Application

**CampusFind – Campus Lost & Found Portal**

Visit our deployed application:

🔗 **Live Website:** https://campus-lost-and-found-4yhg.onrender.com/

CampusFind is a web-based platform that helps students report lost and found items, search for belongings, submit claims, and track recovery requests.

**Technologies Used:** HTML, CSS, JavaScript, Node.js, Express.js, MongoDB.

Developed as a Sai University project.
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
=======
<<<<<<< HEAD
# CampusFind — Campus Lost and Found Portal

A full-stack student project built with HTML5, CSS3, JavaScript, Node.js, Express, MongoDB and Mongoose.

## Features
- Responsive home page with recent item reports and search/filter controls
- Registration, login, JWT authentication and logout
- Lost/found reports with optional image upload
- Search by keyword, category, location and listing type
- Claim submission, owner/admin review, approve/reject and claim tracking
- Student dashboard for listings and claims
- Admin dashboard with counts, item management and status updates
- Duplicate/similar report alert when a new item is submitted
- 10 sample listings via seed script
- Protected routes, password hashing, validation, Helmet and API rate limiting

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup (Windows PowerShell)
1. Extract the project ZIP and open the folder in VS Code.
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Create `.env` from `.env.example` and set a strong `JWT_SECRET` and your MongoDB URI.
   ```powershell
   Copy-Item .env.example .env
   ```
4. Make sure MongoDB is running.
5. Insert the admin, demo student and 10 sample item records:
   ```powershell
   npm run seed
   ```
6. Start the application:
   ```powershell
   npm run dev
   ```
7. Open **http://localhost:3000**.

## Demo accounts
After running `npm run seed`:
- Admin: `admin@campus.edu` / `Admin@12345`
- Student: `student@campus.edu` / `Student@123`

Change the admin password and JWT secret before deployment. Do not commit `.env`.

## API reference
Base URL: `http://localhost:3000/api`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | Health check |
| POST | `/auth/register` | Public | Register student |
| POST | `/auth/login` | Public | Login |
| GET | `/auth/me` | Auth | Current user |
| GET | `/items` | Public | List/search/filter items |
| GET | `/items/:id` | Public | Get item |
| POST | `/items` | Auth | Create report (multipart form-data) |
| GET | `/items/mine` | Auth | Current user's listings |
| PUT | `/items/:id` | Owner/Admin | Update listing |
| DELETE | `/items/:id` | Owner/Admin | Delete listing |
| POST | `/claims` | Auth | Submit claim |
| GET | `/claims/mine` | Auth | My claims |
| GET | `/claims/received` | Auth | Claims on my items |
| PATCH | `/claims/:id/review` | Owner/Admin | Approve/reject claim |
| GET | `/admin/stats` | Admin | Dashboard statistics |
| GET | `/admin/items` | Admin | All listings |
| GET | `/admin/claims` | Admin | All claims |
| PATCH | `/admin/items/:id/status` | Admin | Update item status |
| DELETE | `/admin/items/:id` | Admin | Delete item |

### Search examples
- `/api/items?search=wallet`
- `/api/items?category=Electronics`
- `/api/items?location=Library`
- `/api/items?type=found&status=open`
- `/api/items?sort=oldest`

For protected APIs add header:
`Authorization: Bearer YOUR_JWT_TOKEN`

For `POST /api/items`, use Postman **Body → form-data** with keys `name`, `category`, `description`, `location`, `date`, `type`, and optional file key `image`.

## Postman test checklist (at least 8)
1. `POST /auth/register` with valid details → **201**
2. `POST /auth/login` with correct details → **200**, copy token
3. `GET /items` → **200**, item array (10 seed records)
4. `GET /items?type=found&category=Electronics` → **200**, filtered array
5. `GET /items/:id` using a real ID → **200**
6. `POST /items` without token → **401**
7. `POST /items` with token and valid form-data → **201**
8. `POST /items` with missing required fields → **400**
9. `POST /claims` with valid token and item ID owned by another user → **201**
10. `PUT /items/:id` with owner token → **200**
11. `PATCH /claims/:id/review` with owner/admin token and `{"status":"approved"}` → **200**
12. `GET /admin/stats` with student token → **403**, with admin token → **200**

Use separate student accounts for testing a claim against another student's item. Record actual Postman screenshots and responses in your report.

## Suggested GitHub workflow
```bash
git init
git add .
git commit -m "Initial CampusFind project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/campus-lost-and-found.git
git push -u origin main
```

## Deployment notes
Deploy the Node app on an instructor-approved host and use MongoDB Atlas for persistent storage. Configure `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` as environment variables in the host dashboard. Ensure the host provides persistent storage for `/uploads`; otherwise use cloud object storage for images. Run the seed script once against the production database only if your instructor permits demo records. Use HTTPS and a unique strong admin password.

## Important project notes
- This is a functional educational starter, not a production-verified campus identity system.
- The current app stores JWT in localStorage for simple coursework demonstration; production apps should consider secure, httpOnly cookies and CSRF protections.
- The UI does not include email notifications. The extra feature implemented here is duplicate/similar-item alerts.
- Adapt names, colors, screenshots, deployment provider and report layout to your actual Sai University submission requirements.
- Understand the code, run every test yourself, and disclose AI assistance according to your university's rules.
=======
# campus-lost-and-found
>>>>>>> d29057e863d4880f0fe0050d73b07dd71b137740
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
