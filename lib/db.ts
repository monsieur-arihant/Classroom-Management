// src/lib/db.ts
// Simple, reliable MongoDB connection helper for Next.js (TypeScript + Mongoose).
// Use this wherever you need a DB connection (APIs, server-side functions).
// Requires environment variable: MONGODB_URI

import mongoose from "mongoose";

declare global {
  // allow global caching in development to avoid multiple connections
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  var _mongoose: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

let cached = global._mongoose; // use global var so HMR doesn't create new connections in dev

if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

async function connectToDatabase(): Promise<typeof mongoose> {
  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    const opts = {
      // recommended options
      // keep these minimal — Mongoose has good defaults in v6+
      bufferCommands: false,
      // you can add more options here if needed
    };
    cached!.promise = mongoose.connect(MONGODB_URI!, opts).then((m) => m);
  }

  cached!.conn = await cached!.promise;
  return cached!.conn;
}

export default connectToDatabase;
