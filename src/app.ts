import express from "express";

import routes from "./routes";
import loggerMiddleware from "./middleware/logger.middleware";
import errorMiddleware from "./middleware/error.middleware";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger
app.use(loggerMiddleware);

// Routes
app.use("/", routes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// Error Handler
app.use(errorMiddleware);

export default app;