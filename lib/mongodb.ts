import mongoose from "mongoose";
import dns from "dns";

console.log("DNS servers BEFORE override:", dns.getServers());
dns.setServers(["8.8.8.8", "1.1.1.1"]);
console.log("DNS servers AFTER override:", dns.getServers());

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

let cached = (global as any).mongoose;
if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((m) => {
      console.log("Connected to MongoDB");
      return m;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null; // reset so next request can retry
    console.error("Error connecting to MongoDB:", err);
    throw err;
  }

  return cached.conn;
}