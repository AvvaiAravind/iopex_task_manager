import { NextFunction, Request, Response } from "express";
import { customConsoleLog } from "../utils/customLog.utils";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const time = new Date().toLocaleDateString();
  const method = req.method;
  const url = req.url;
  const path = req.path;

  customConsoleLog(
    `\n📝 Request Log:\n\t- Time: ${time}\n\t- Method: ${method}\n\t- URL: ${url}\n\t- Path: ${path} \n`,
    "Request Log",
  );

  next();
};

export { logger };
