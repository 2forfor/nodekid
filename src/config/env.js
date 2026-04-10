const dotenv = require("dotenv");

dotenv.config({ path: ".env.local" });
dotenv.config();

const env = {
  appName: process.env.APP_NAME || "nodekid",
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  apiPrefix: process.env.API_PREFIX || "/api/v1",
  mongoUri: process.env.MONGODB_URI || "",
  mongoDb: process.env.MONGODB_DB || "",
  jwtSecret: process.env.JWT_SECRET || "",
};

module.exports = env;
