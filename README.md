# MERN Journey

A structured, hands-on learning path through the MERN stack (MongoDB, Express, React, Node.js), plus Next.js and TypeScript, by **Umair Khan**.
Each folder is a small, self-contained project or lesson set. Code is commented so every file explains what it does and why.

> These are learning and practice projects, not production apps. Production work lives in separate repositories (for example `zenova-demo-clinic`).

## Learning order

| # | Folder | What it covers | Stack | Run |
|---|--------|----------------|-------|-----|
| 1 | [practice](practice) | HTML/CSS basics: profile card, CSS variables | HTML, CSS | open `test.html` |
| 2 | [portfolio](portfolio) | Static personal portfolio page | HTML, CSS | open `index.html` |
| 3 | [javascript](javascript) | ES modules: named and default exports | JavaScript | serve the folder, open `index.html` |
| 4 | [github-explorer](github-explorer) | Fetch API with the public GitHub REST API | HTML, CSS, JavaScript | open `index.html` |
| 5 | [doctor-booking](doctor-booking) | React components, state, Redux Toolkit, React Query | React, Vite | `npm install` then `npm run dev` |
| 6 | [movie-app](movie-app) | React Router, custom hooks, OMDb API, Tailwind | React, Vite, Tailwind | `npm install` then `npm run dev` |
| 7 | [backend-journey](backend-journey) | Node.js core: event loop, modules, `fs`, `http`, first Express server, CRUD routes | Node.js, Express | `node lesson7.js` |
| 8 | [node-basics](node-basics) | Express in depth: middleware, validation, error handling, MongoDB/Mongoose CRUD, relationships, MVC structure | Node.js, Express, MongoDB, Mongoose | `node lesson20.js` |
| 9 | [clinic-practice](clinic-practice) | Next.js App Router: pages, dynamic routes, API routes, MongoDB | Next.js, React, Tailwind, Mongoose | `npm install` then `npm run dev` |
| 10 | [ts-practice](ts-practice) | TypeScript fundamentals, 9 lessons | TypeScript | `npx tsx lessons/01-basic-types.ts` |

Reference notes are in [docs](docs) (PDF).

## Tech used across the repo

JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, React, Redux Toolkit, TanStack React Query, React Router, Vite, Next.js, Node.js, Express, express-validator, MongoDB, Mongoose, REST APIs, Postman (for API testing).

## Getting started

```bash
git clone https://github.com/umairkhan152024/mern-journey-Practice.git
cd mern-journey-Practice
```

Then open the folder you want and follow its own README. Folders with a `package.json` need `npm install` first.

### Environment variables

Secrets are never committed (`.env` and `.env.local` are git-ignored). Create them locally when a project needs one:

| Project | File | Variable |
|---------|------|----------|
| node-basics (lessons 14-20) | `.env` | `MONGODB_URI=mongodb://localhost:27017/<db-name>` |
| clinic-practice/clinic-app | `.env.local` | `MONGODB_URI=...` |
| movie-app | `.env` | `VITE_API_KEY=<your OMDb key>` |

## Author

Umair Khan, Full Stack MERN Developer, founder of ZENOVA Digital Solutions.
- GitHub: [umairkhan152024](https://github.com/umairkhan152024)
- LinkedIn: [umair-k-943b333b4](https://www.linkedin.com/in/umair-k-943b333b4)
- Email: umairkhan152024@gmail.com
