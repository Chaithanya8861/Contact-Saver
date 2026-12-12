# Contact Saver

A full-stack contact management application built with **Angular**, **Express.js**, **PostgreSQL** and **Prisma ORM**. Users can create, view, edit and delete contacts (Name, Email, Phone Number), and all data is stored permanently in a PostgreSQL database.

## 1. Technologies Used

| Layer | Technology | Version |
|---|---|---|
| Frontend | Angular | 22.3 |
| Backend | Node.js + Express.js | Node 24.19 |
| Database | PostgreSQL | 17 |
| ORM | Prisma | 7.10 |
| API testing | Postman | - |

## 2. Project Structure

```
Contact-Saver/
├── frontend/                     Angular application
│   └── src/
│       ├── index.html            Page shell (contains <app-root>)
│       └── app/
│           ├── app.ts / app.html Root component, shows <app-contacts />
│           ├── app.config.ts     App providers (HttpClient enabled here)
│           ├── contacts/         Contacts component (form + table)
│           └── services/
│               └── contact.ts    ContactService, makes HTTP calls to the API
│
├── backend/                      Express API
│   ├── server.js                 Starts Express, mounts /api/contacts
│   ├── prisma.config.ts          Prisma configuration (loads .env)
│   ├── .env                      DATABASE_URL (not committed to Git)
│   ├── prisma/
│   │   ├── schema.prisma         Contact model
│   │   └── migrations/           SQL migration history
│   ├── generated/prisma/         Generated Prisma Client
│   └── src/
│       ├── prisma.js             Prisma Client instance (PostgreSQL adapter)
│       └── routes/
│           └── contactRoutes.js  The five CRUD endpoints
│
├── screenshots/                  Images used in this README
└── README.md
```

## 3. Prerequisites and Setup

1. **Node.js** (v22.12+ or v24 recommended). Check with `node -v` and `npm -v`.
2. **Angular CLI**: `npm install -g @angular/cli`, then check with `ng version`.
3. **PostgreSQL 17** with pgAdmin 4, from https://www.postgresql.org/download/windows/. Keep port `5432` and remember the password you set for the `postgres` user.
4. **Postman** to test the API.

## 4. Database Setup

1. Open **pgAdmin 4** and connect to the PostgreSQL server.
2. Right-click **Databases → Create → Database**.
3. Name it `contact_saver` and click **Save**.

![Database and table in pgAdmin](screenshots/pgadmin-table.png)

## 5. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/contact_saver?schema=public"
```

Replace `YOUR_PASSWORD` with your PostgreSQL password. If it contains `@`, `#` or `/`, URL-encode those characters.

The backend uses ES modules (`"type": "module"` in `package.json`).

## 6. Prisma Setup

Packages used: `prisma`, `@prisma/client`, `@prisma/adapter-pg`, `pg`, `dotenv`.

### Schema (`backend/prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model Contact {
  id        Int      @id @default(autoincrement())
  name      String
  email     String
  phone     String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Contact model

| Field | Type | Description |
|---|---|---|
| id | Int | Primary key, auto-incremented |
| name | String | Contact name |
| email | String | Contact email |
| phone | String | Contact phone number |
| createdAt | DateTime | Set automatically when created |
| updatedAt | DateTime | Updated automatically on every edit |

### Run the migration and generate the client

```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

The first command creates the `Contact` table in PostgreSQL. The second generates the Prisma Client used by the API.

![schema.prisma](screenshots/schema.png)

## 7. Running the Application

Use two terminals.

**Terminal 1: Backend** (http://localhost:3000)

```bash
cd backend
npm run dev
```

Expected output: `Server running on port 3000`

![Backend running](screenshots/backend-running.png)

**Terminal 2: Frontend** (http://localhost:4200)

```bash
cd frontend
npm install
ng serve
```

Open http://localhost:4200 in the browser. The backend must be running first.

## 8. API Documentation

Base URL: `http://localhost:3000/api/contacts`

| Method | Endpoint | Purpose | Request body | Success response |
|---|---|---|---|---|
| POST | `/api/contacts` | Create a contact | `{ "name", "email", "phone" }` | `201` + created contact |
| GET | `/api/contacts` | Get all contacts | none | `200` + array of contacts |
| GET | `/api/contacts/:id` | Get one contact | none | `200` + contact |
| PUT | `/api/contacts/:id` | Update a contact | `{ "name", "email", "phone" }` | `200` + updated contact |
| DELETE | `/api/contacts/:id` | Delete a contact | none | `200` + `{ "message": "Contact deleted successfully" }` |

### Example request (POST)

```json
{
  "name": "Chaithanya",
  "email": "chaithanya@gmail.com",
  "phone": "9876543210"
}
```

### Example response (201 Created)

```json
{
  "id": 1,
  "name": "Chaithanya",
  "email": "chaithanya@gmail.com",
  "phone": "9876543210",
  "createdAt": "2026-12-03T07:06:48.630Z",
  "updatedAt": "2026-12-03T07:06:48.630Z"
}
```

### Error responses

| Status | When | Body |
|---|---|---|
| 400 | A field is missing or empty, or the ID is invalid | `{ "message": "All fields are required" }` or `{ "message": "Invalid ID" }` |
| 404 | No contact with that ID | `{ "message": "Contact not found" }` |
| 500 | Unexpected server error | `{ "message": "..." }` |

### Postman screenshots

![POST](screenshots/postman-post.png)
![GET all](screenshots/postman-get-all.png)
![GET one](screenshots/postman-get-one.png)
![PUT](screenshots/postman-put.png)
![DELETE](screenshots/postman-delete.png)

## 9. CRUD Functionality

The Angular `ContactService` calls the Express API with `HttpClient`. The Express routes use Prisma to read and write PostgreSQL.

**Create:** The user fills in Name, Email and Phone and clicks *Add Contact*. Angular sends `POST /api/contacts`. Express validates the fields and calls `prisma.contact.create()`. The table then refreshes.

**Read:** When the page loads, Angular sends `GET /api/contacts`. Express calls `prisma.contact.findMany()`, newest first, and the contacts are displayed in a table. `GET /api/contacts/:id` returns a single contact.

**Update:** Clicking *Edit* copies the contact into the form. After changing values and clicking *Update Contact*, Angular sends `PUT /api/contacts/:id`. Express calls `prisma.contact.update()`.

**Delete:** Clicking *Delete* and confirming sends `DELETE /api/contacts/:id`. Express calls `prisma.contact.delete()` and the row disappears.

Data stays after a page refresh, which confirms it is stored in PostgreSQL and not just in Angular.

## 10. Application Screenshots

| Feature | Screenshot |
|---|---|
| Empty form | ![Empty form](screenshots/app-empty1.png) |
| Contact added | ![Added](screenshots/ap-added1.png) |
| Contacts list | ![List](screenshots/app-list1.png) |
| Edit mode | ![Edit](screenshots/app-updated1.png) |
| After update | ![Updated](screenshots/app-updated1.png) |
| After delete | ![Deleted](screenshots/app-deleted1.png) |

## 11. Setup Notes and Assumptions

- The backend runs on port `3000` and the frontend on port `4200`.
- CORS is enabled in Express so the Angular app can call the API.
- The Prisma Client is imported with `.ts` (`../generated/prisma/client.ts`), which works because Node 24 can run TypeScript files directly.
- `.env` holds the database password and must never be committed to Git.
- The `mydb` database may exist in pgAdmin from an early migration attempt. It is unused and can be deleted.

## 12. Troubleshooting

| Problem | Cause and fix |
|---|---|
| `ng serve` says "outside a workspace" | Run it from inside the `frontend` folder. |
| Prisma created a database named `mydb` | `.env` still had the placeholder URL. Set the database name to `contact_saver` and save the file. |
| "Already in sync, no schema change" | `schema.prisma` did not yet contain the Contact model. Add it, save, and migrate again. |
| npm warns about install scripts | Run `npm approve-scripts prisma @prisma/engines`. |
| Config file named `prisma7.config.ts` | Rename it to `prisma.config.ts` so Prisma finds it. |
| `Cannot destructure property 'name' of 'req.body'` | In Postman, set the body type to **raw → JSON**, not Text. |
| `Invalid self-closing element in index HTML` | `<app-contacts />` was placed in `src/index.html`. It belongs only in `src/app/app.html`. |
| `NG8113: Contacts is not used within the template` | `app.html` must contain `<app-contacts />`. |
| `password authentication failed` | The password in `DATABASE_URL` is wrong. |
| `Can't reach database server` | The PostgreSQL service is not running, or the port is not 5432. |
| CORS error in the browser console | Make sure `app.use(cors())` comes before the routes in `server.js`. |
| `EADDRINUSE` on port 3000 or 4200 | Another process is using the port. Stop it or change the port. |
