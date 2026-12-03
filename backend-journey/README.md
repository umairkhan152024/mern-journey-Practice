# Backend Journey: Node.js core

First steps into server-side JavaScript, from the event loop to a CRUD API.

| File | Topic |
|------|-------|
| `lesson1.js` | Sync vs async code and the event loop |
| `lesson2.js` + `math.js` | CommonJS modules: `module.exports` and `require()` |
| `lesson4.js` | `fs` module: read, write and append files |
| `lesson5.js` | `http` module: raw server, routing, JSON response (port 3000) |
| `lesson6.js` | Express: first server and routes (`/`, `/jobs`, `/about`) |
| `lesson7.js` | Express CRUD on `/jobs`: GET, GET by id, POST, PUT, DELETE (in-memory array) |

## Run

```bash
npm install        # installs express and nodemon
node lesson7.js    # or any lesson file
```

Test the routes with Postman or a browser at `http://localhost:3000`.
