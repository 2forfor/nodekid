const mongoose = require("mongoose");
const env = require("./env");

async function connectDb() {
  if (!env.mongoUri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  await mongoose.connect(env.mongoUri, {
    dbName: env.mongoDb || undefined,
  });

  return mongoose.connection;
}

module.exports = connectDb;
