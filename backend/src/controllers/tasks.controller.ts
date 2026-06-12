import { Request, Response } from "express";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { catchAsync } from "../utils/catchAsyncError.utils";
import { generateResponse } from "../utils/generateResponse.utils";
import { errorSender } from "../utils/errorSender.utils";

const TASKS_FILE_PATH = path.join(process.cwd(), "tasks.json");

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

export const getTasks = catchAsync(async (req: Request, res: Response) => {
  const data = await fs.readFile(TASKS_FILE_PATH, "utf-8");
  const tasks: Task[] = JSON.parse(data);

  return generateResponse({
    res,
    statusCode: 200,
    message: "Tasks fetched successfully",
    data: tasks,
  });
});

export const createTask = catchAsync(async (req: Request, res: Response) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    throw errorSender({
      statusCode: 400,
      message: "Task title is required and must be a valid string.",
    });
  }

  const data = await fs.readFile(TASKS_FILE_PATH, "utf-8");
  const tasks: Task[] = JSON.parse(data);

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    isCompleted: false,
  };

  tasks.push(newTask);

  await fs.writeFile(TASKS_FILE_PATH, JSON.stringify(tasks, null, 2), "utf-8");

  return generateResponse({
    res,
    statusCode: 201,
    message: "Task created successfully",
    data: newTask,
  });
});
