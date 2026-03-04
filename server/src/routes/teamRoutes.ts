import { Router } from "express";
import { getTeams } from "../controllers/teamController";

const router = Router();

router.route("/").get(getTeams);

export default router;
