import { allowedOrigins } from "./allowedOrigins.js";

/**
 * CORS (Cross-Origin Resource Sharing) configuration for the Express server.
 *
 * This configuration controls which origins can access the API endpoints.
 *
 * The origin function checks if the requesting origin is in the allowedOrigins array
 * or if it's a same-origin request (no origin header). This prevents unauthorized
 * cross-origin requests while allowing legitimate frontend applications to access
 * the API.
 */

const corsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void,
  ) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      const error = new Error("Not allowed by CORS");
      error.name = "NotAllowedCorsError";
      callback(error, false);
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true, // Allow credentials (cookies, authorization headers, etc.)
  optionsSuccessStatus: 200, // For legacy browser support
};

export default corsOptions;
