# Clinic App (Next.js practice)

A practice clinic website used to learn the Next.js App Router.

## What it shows

| Route | File | Concept |
|-------|------|---------|
| `/` | `app/page.js` | Server Component homepage |
| `/about` | `app/about/page.js` | File-based routing |
| `/doctors` | `app/doctors/page.js` | List page with links |
| `/doctors/[id]` | `app/doctors/[id]/page.js` | Dynamic route |
| `/booking` | `app/booking/page.js` | Client Component form (`useState`) |
| `/admin` | `app/admin/page.js` | Client-side dashboard listing appointments |
| `/api/appointments` | `app/api/appointments/route.js` | API route: save and list appointments in MongoDB |

Supporting files: `lib/mongodb.js` (cached Mongoose connection), `models/Appointment.js` (schema).

## Run

```bash
npm install
# create .env.local with:
#   MONGODB_URI=<your MongoDB connection string>
#   ADMIN_PASSWORD=<choose a strong password>   (checked on the server only)
npm run dev
```

Open `http://localhost:3000`.

## Practice-only note

The admin page uses a hardcoded password checked in the browser. This is for local learning only. A real app should verify users on the server, store hashed passwords and keep secrets in environment variables.
