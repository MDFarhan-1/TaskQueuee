import express from "express";
import { authMiddleware } from "../middleware/auth.js";

import {
    createTask,
    getTasks,
    getTaskById,
    getTaskStatus,
    updateTaskStatus
} from "../controllers/taskControllers.js";

const router = express.Router();

router.post("/tasks",authMiddleware, createTask);
router.get("/tasks", getTasks);
router.get("/tasks/:id", getTaskById);
router.get("/tasks/:id/status",getTaskStatus);
router.patch("/tasks/:id/status",authMiddleware,updateTaskStatus);
export default router;