import { Router } from "express";
import { createProject, getProjects } from "../controllers/projectController";

const router = Router();

router.route("/").get(getProjects).post(createProject);

export default router;
