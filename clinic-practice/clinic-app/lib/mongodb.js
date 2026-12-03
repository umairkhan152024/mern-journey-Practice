// ============================================
// FILE: lib/mongodb.js
// PURPOSE: One shared MongoDB connection for the whole app.
//
// Next.js API routes can run many times (and reload in dev),
// so the connection is cached on `global` and reused instead
// of opening a new connection on every request.
// MONGODB_URI comes from .env.local (never commit it).
// ============================================

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

// Reuse the cache from a previous call if it exists
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

// Returns the open connection, connecting only the first time
async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      return mongoose;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;
