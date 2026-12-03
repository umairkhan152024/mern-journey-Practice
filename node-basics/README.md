# Node Basics: Express and MongoDB

Express.js and MongoDB in depth, built around a doctor / patient / appointment example.

| File | Topic |
|------|-------|
| `lesson6.js` | Raw `http` server, step by step |
| `lesson7.js` | First Express server |
| `lesson8.js` | HTTP methods: GET, POST, PUT, DELETE on `/doctors` |
| `lesson9.js` | Middleware and `next()` |
| `lesson10.js` | Route params, query strings and request body |
| `server.js`, `routes/`, `controllers/` | Lesson 11: MVC structure (routes call controller functions) |
| `lesson12.js` | Validation with `express-validator` |
| `lesson13.js` | Central error-handling middleware |
| `lesson14.js` | Connecting to MongoDB with Mongoose |
| `lesson15.js` + `models/Doctor.js` | Schemas and models |
| `lesson16.js` | Create: save documents |
| `lesson17.js` | Read: `find`, `findById`, filters |
| `lesson18.js` | Update: PUT (full) vs PATCH (partial) |
| `lesson19.js` | Delete: hard vs soft delete |
| `lesson20.js` + `models/Patient.js`, `models/Appointment.js` | Relationships with references and `populate()` |

## Run

```bash
npm install
node lesson20.js   # or any lesson / server.js
```

Lessons 14-20 need a running MongoDB and a `.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/<db-name>
PORT=3000
```

Note: `npm start` in `package.json` points to `lesson1.js`, which is not in this folder; run a lesson file directly with `node` as shown above.
