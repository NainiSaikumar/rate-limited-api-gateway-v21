import dotenv from "dotenv";
import app from "./app";
import { connectRedis } from "./config/redis";

dotenv.config();

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {
    await connectRedis();

    app.listen(PORT, () => {
      console.log("==================================");
      console.log("Server started successfully");
      console.log(`Running on: http://localhost:${PORT}`);
      console.log("==================================");
    });
  } catch (error) {
    console.error("Failed to start server");
    console.error(error);
  }
};

startServer();