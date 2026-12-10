# Backend Journey: Node.js core

First steps into server-side JavaScript, from the event loop to a CRUD API.

| File | Topic |
|------|-------|
| `stage1-node-core/lesson1.js` | Sync vs async code and the event loop |
| `stage1-node-core/lesson2.js` + `math.js` | CommonJS modules: `module.exports` and `require()` |
| `stage1-node-core/lesson4.js` | `fs` module: read, write and append files |
| `stage1-node-core/lesson5.js` | `http` module: raw server, routing, JSON response (port 3000) |
| `stage2-express/lesson6.js` | Express: first server and routes (`/`, `/jobs`, `/about`) |
| `stage2-express/lesson7.js` | Express CRUD on `/jobs`: GET, GET by id, POST, PUT, DELETE (in-memory array) |

## Run

```bash
npm install        # installs express and nodemon
node stage2-express/lesson7.js    # or any lesson file
```

Test the routes with Postman or a browser at `http://localhost:3000`.
