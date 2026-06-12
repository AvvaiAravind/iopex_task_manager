import { NextFunction, Request, Response } from "express";
import { AppError, errorWrapper } from "../utils/errorWrapper.utils";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof AppError) {
    const errorResponse = errorWrapper(err, err.statusCode);
    res.status(errorResponse.statusCode).json(errorResponse);
    return;
  }

  console.error("Unhandled Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    devMessage: err.message,
  });
};
