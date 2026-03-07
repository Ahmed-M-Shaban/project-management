import { Router } from "express";
import {
  createUser,
  getAuthUser,
  getUsers,
} from "../controllers/userController";

const router = Router();

router.route("/").get(getUsers);
router.route("/auth").get(getAuthUser);

export default router;
