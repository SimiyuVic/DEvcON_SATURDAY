import express from "express";
import { checkCookie, loginUser, logoutUser, signUpUser } from "../controllers/user.controller.js";

const router = express.Router();

//sign up route
router.post("/sign-up", signUpUser);

//login route
router.post("/login", loginUser);

//check cookie
router.get("/check-cookie", checkCookie)

//logout
router.post("/logout", logoutUser);

export default router;  