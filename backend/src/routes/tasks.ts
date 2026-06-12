import { Router } from "express";
import { getTasks, createTask } from "../controllers/tasks.controller";

const router = Router();

// GET /api/tasks: Read tasks from tasks.json
router.get("/", getTasks);

// POST /api/tasks: Create a new task
router.post("/", createTask);

export default router;
