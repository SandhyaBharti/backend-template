import { Router } from "express";

import { login } from "../controllers/authController.js";
import { validtae } from "../middlewares/validate.js";

export const authRouter = Router();

authRouter.post("/login", validate() login);