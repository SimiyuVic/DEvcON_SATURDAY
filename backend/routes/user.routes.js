import express from "express";
import { loginUser, signUpUser } from "../controllers/user.controller.js";

const router = express.Router();

//sign up route
router.post("/sign-up", signUpUser);

//login route
router.post("/login", loginUser);

export default router;  