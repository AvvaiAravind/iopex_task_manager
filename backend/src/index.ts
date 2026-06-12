import corsOptions from "config/corsOptions";
import cors from "cors";
import express from "express";
import { logger } from "middleware/logger.middleware";
import { globalErrorHandler } from "./middleware/globalErrorHandler.middleware";
import tasksRouter from "./routes/tasks";

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins
app.use(cors(corsOptions));

// Middleware to parse JSON
//req logger
app.use(logger);
// Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount the tasks API router
app.use("/api/tasks", tasksRouter);


// Global error handler should be mounted after all routes
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
