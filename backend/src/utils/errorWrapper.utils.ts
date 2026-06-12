import { errorSender } from "./errorSender.utils";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public devMessage?: string,
    public userMessage?: string,
    public data?: unknown,
    public metaData?: unknown,
  ) {
    super(devMessage);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export function errorWrapper(error: AppError, statusCode: number = 500) {
  // type guard for validation

  console.log(error, "Error Object from error wrapper");

  return errorSender({
    statusCode,
    message: error.message,
    devMessage: error.devMessage,
    stackTrace: null,
    data: error.data,
  });
}
