import { Router } from "express";
import {
  createTask,
  getTasks,
  getUserTasks,
  updateTaskStatus,
} from "../controllers/taskController";

const router = Router();

router.route("/").get(getTasks).post(createTask);
router.route("/:taskId/status").patch(updateTaskStatus);
router.route("/user/:userId").get(getUserTasks);

export default router;
